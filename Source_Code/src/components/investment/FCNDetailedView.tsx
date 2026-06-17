import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Switch } from '@/components/ui/switch';
import { Checkbox } from '@/components/ui/checkbox';
import { AlertTriangle, TrendingDown, TrendingUp, Save, Edit2, CheckCircle, Settings } from 'lucide-react';
import { StructuredInvestment, ModificationLog } from '@/types/investment';
import { format, addMonths } from 'date-fns';
import { toast } from 'sonner';
import { ReconciliationSettingsModal } from './ReconciliationSettingsModal';
import { formatAmount, formatCushion, getCushionColorClass } from '@/lib/formatters';

interface FCNDetailedViewProps {
  investment: StructuredInvestment;
  onUpdate?: (investment: StructuredInvestment) => void;
}

export const FCNDetailedView = ({ investment, onUpdate }: FCNDetailedViewProps) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedData, setEditedData] = useState(investment);
  const [cashflowStatus, setCashflowStatus] = useState<Record<number, boolean>>({});
  const [reconciliationModalOpen, setReconciliationModalOpen] = useState(false);
  const [reconciliationConfig, setReconciliationConfig] = useState<any>(null);
  // Track manually overridden cashflow dates (keyed by unique cashflow identifier)
  const [cashflowDateOverrides, setCashflowDateOverrides] = useState<Record<string, string>>({});

  useEffect(() => {
    // Initialize cashflow confirmation status
    const status: Record<number, boolean> = {};
    editedData.cashflowConfirmations?.forEach(cf => {
      if (cf.confirmedAt) {
        status[cf.period] = true;
      }
    });
    setCashflowStatus(status);
  }, [editedData]);

  // Calculate next important date
  const getNextImportantDate = () => {
    const today = new Date();
    
    // Check if dates are valid before processing
    const maturityDateStr = editedData.maturityDate;
    const effectiveDateStr = editedData.effectiveDate;
    
    if (!maturityDateStr || !effectiveDateStr) {
      return {
        type: 'unknown',
        date: '未設定',
        daysRemaining: 0,
        label: '日期未設定'
      };
    }
    
    const maturityDate = new Date(maturityDateStr);
    const effectiveDate = new Date(effectiveDateStr);
    
    // Check if dates are valid
    if (isNaN(maturityDate.getTime()) || isNaN(effectiveDate.getTime())) {
      return {
        type: 'unknown',
        date: '日期無效',
        daysRemaining: 0,
        label: '日期無效'
      };
    }
    
    const frequency = editedData.observationFrequency || 'Monthly';
    let paymentInterval = 1;
    if (frequency === 'Quarterly') paymentInterval = 3;
    else if (frequency === 'Semi-Annual') paymentInterval = 6;
    
    let nextCouponDate = new Date(effectiveDate);
    while (nextCouponDate <= today) {
      nextCouponDate = addMonths(nextCouponDate, paymentInterval);
    }
    
    const daysToNextCoupon = Math.ceil((nextCouponDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    const daysToMaturity = Math.ceil((maturityDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (daysToNextCoupon < daysToMaturity && daysToNextCoupon > 0) {
      return {
        type: 'coupon',
        date: format(nextCouponDate, 'yyyy-MM-dd'),
        daysRemaining: daysToNextCoupon,
        label: '下一次配息日'
      };
    } else {
      return {
        type: 'maturity',
        date: format(maturityDate, 'yyyy-MM-dd'),
        daysRemaining: daysToMaturity,
        label: '到期日'
      };
    }
  };

  // Auto-calculate Initial Fixing from Non-call period
  const calculateInitialFixing = (effectiveDate: string, nonCallPeriod: number) => {
    const effective = new Date(effectiveDate);
    const initialFix = addMonths(effective, nonCallPeriod);
    return format(initialFix, 'yyyy-MM-dd');
  };

  // Generate full cashflows with optional date overrides
  const generateFullCashflows = () => {
    const frequency = editedData.observationFrequency || 'Monthly';
    let paymentInterval = 1;
    let paymentsPerYear = 12;
    
    if (frequency === 'Quarterly') {
      paymentInterval = 3;
      paymentsPerYear = 4;
    } else if (frequency === 'Semi-Annual') {
      paymentInterval = 6;
      paymentsPerYear = 2;
    }
    
    const couponPerPayment = (editedData.nominalAmount * editedData.couponPA / 100) / paymentsPerYear;
    const numberOfPayments = Math.floor(editedData.tenor / paymentInterval);
    
    const effectiveDate = new Date(editedData.effectiveDate);
    const cashflows: Array<{
      period: number;
      date: string;
      description: string;
      amount: number;
      type: string;
      cfKey: string;
      isOverridden?: boolean;
    }> = [];
    
    // Trade Date
    const tradeDateKey = 'event_trade';
    cashflows.push({
      period: 0,
      date: cashflowDateOverrides[tradeDateKey] || editedData.tradeDate,
      description: '交易日 (Trade Date)',
      amount: 0,
      type: 'event',
      cfKey: tradeDateKey,
      isOverridden: !!cashflowDateOverrides[tradeDateKey]
    });
    
    // Effective Date
    const effectiveDateKey = 'event_effective';
    cashflows.push({
      period: 0,
      date: cashflowDateOverrides[effectiveDateKey] || editedData.effectiveDate,
      description: '起息日 / 本金流出',
      amount: -editedData.nominalAmount,
      type: 'principal',
      cfKey: effectiveDateKey,
      isOverridden: !!cashflowDateOverrides[effectiveDateKey]
    });
    
    // Initial Fixing Date
    const initialFixingKey = 'event_fixing';
    cashflows.push({
      period: 0,
      date: cashflowDateOverrides[initialFixingKey] || editedData.initialFixingDate,
      description: '期初觀察日 (Initial Fixing)',
      amount: 0,
      type: 'event',
      cfKey: initialFixingKey,
      isOverridden: !!cashflowDateOverrides[initialFixingKey]
    });
    
    // Coupon payments
    for (let i = 1; i <= numberOfPayments; i++) {
      const couponKey = `coupon_${i}`;
      const autoDate = format(addMonths(effectiveDate, i * paymentInterval), 'yyyy-MM-dd');
      cashflows.push({
        period: i,
        date: cashflowDateOverrides[couponKey] || autoDate,
        description: `第 ${i} 次配息`,
        amount: couponPerPayment,
        type: 'coupon',
        cfKey: couponKey,
        isOverridden: !!cashflowDateOverrides[couponKey]
      });
    }
    
    // Final Observation
    const finalObsKey = 'event_final_obs';
    const autoFinalObsDate = format(addMonths(effectiveDate, editedData.tenor), 'yyyy-MM-dd');
    cashflows.push({
      period: numberOfPayments,
      date: cashflowDateOverrides[finalObsKey] || autoFinalObsDate,
      description: '期末觀察日 (Final Observation)',
      amount: 0,
      type: 'event',
      cfKey: finalObsKey,
      isOverridden: !!cashflowDateOverrides[finalObsKey]
    });
    
    // Maturity Date
    const maturityKey = 'event_maturity';
    const finalObsDate = addMonths(effectiveDate, editedData.tenor);
    const autoMaturityDate = new Date(finalObsDate);
    autoMaturityDate.setDate(autoMaturityDate.getDate() + 3);
    cashflows.push({
      period: numberOfPayments,
      date: cashflowDateOverrides[maturityKey] || format(autoMaturityDate, 'yyyy-MM-dd'),
      description: '到期日 / 本金返還',
      amount: editedData.nominalAmount,
      type: 'principal',
      cfKey: maturityKey,
      isOverridden: !!cashflowDateOverrides[maturityKey]
    });
    
    return cashflows;
  };

  // Handle cashflow date change
  const handleCashflowDateChange = (cfKey: string, newDate: string) => {
    // Sync key dates with editedData
    if (cfKey === 'event_trade') {
      setEditedData({ ...editedData, tradeDate: newDate });
    } else if (cfKey === 'event_effective') {
      setEditedData({ 
        ...editedData, 
        effectiveDate: newDate,
        initialFixingDate: editedData.nonCallPeriod 
          ? calculateInitialFixing(newDate, editedData.nonCallPeriod)
          : editedData.initialFixingDate
      });
    } else if (cfKey === 'event_fixing') {
      setEditedData({ ...editedData, initialFixingDate: newDate });
    } else {
      // For coupon dates and other events, store in overrides
      setCashflowDateOverrides({ ...cashflowDateOverrides, [cfKey]: newDate });
    }
  };

  // Calculate underlying risks
  const calculateUnderlyingRisks = () => {
    return editedData.underlyings.map(underlying => {
      const strikePrice = underlying.fixingPrice * (editedData.strike / 100);
      const kiPrice = underlying.fixingPrice * (editedData.kiLevel / 100);
      const currentPrice = underlying.currentPrice || underlying.fixingPrice * 0.88;
      const cushionUSD = currentPrice - kiPrice;
      const cushionPercent = ((currentPrice - kiPrice) / kiPrice) * 100;
      
      return {
        ticker: underlying.ticker,
        name: underlying.name,
        fixingPrice: underlying.fixingPrice,
        strikePrice,
        kiPrice,
        currentPrice,
        cushionUSD,
        cushionPercent,
        riskLevel: cushionPercent < 5 ? 'high' : cushionPercent < 15 ? 'medium' : 'low'
      };
    });
  };

  const handleSave = () => {
    const now = new Date().toISOString();
    const modifications: ModificationLog[] = editedData.modificationLog || [];
    
    // Add modification log entries for changed fields
    if (editedData.couponPA !== investment.couponPA) {
      modifications.push({
        timestamp: now,
        modifiedBy: 'RM: Kevin',
        fieldChanged: 'couponPA',
        oldValue: `${investment.couponPA}%`,
        newValue: `${editedData.couponPA}%`,
        description: `Coupon ${investment.couponPA}% → ${editedData.couponPA}%`
      });
    }
    
    if (editedData.nonCallPeriod !== investment.nonCallPeriod) {
      modifications.push({
        timestamp: now,
        modifiedBy: 'RM: Kevin',
        fieldChanged: 'nonCallPeriod',
        oldValue: `${investment.nonCallPeriod || 0}M`,
        newValue: `${editedData.nonCallPeriod || 0}M`,
        description: `Non-call period ${investment.nonCallPeriod || 0}M → ${editedData.nonCallPeriod || 0}M`
      });
    }

    const updated = {
      ...editedData,
      lastModifiedAt: now,
      lastModifiedBy: 'RM: Kevin',
      modificationLog: modifications
    };

    setEditedData(updated);
    onUpdate?.(updated);
    setIsEditing(false);
    toast.success('FCN 資料已更新');
  };

  const handleCashflowConfirmation = (period: number, date: string, checked: boolean) => {
    const confirmations = editedData.cashflowConfirmations || [];
    const now = new Date().toISOString();
    
    if (checked) {
      confirmations.push({
        period,
        date,
        confirmedAt: now,
        confirmedBy: 'RM: Kevin',
        autoReconcileStatus: 'confirmed',
        autoReconcileSource: 'Manual'
      });
      toast.success(`已確認 ${date} 配息收款`);
    } else {
      const index = confirmations.findIndex(c => c.period === period && c.date === date);
      if (index > -1) {
        confirmations.splice(index, 1);
      }
    }
    
    setCashflowStatus({ ...cashflowStatus, [period]: checked });
    setEditedData({ ...editedData, cashflowConfirmations: confirmations });
  };

  const cashflows = generateFullCashflows();
  const underlyingRisks = calculateUnderlyingRisks();
  const worstCushion = Math.min(...underlyingRisks.map(r => r.cushionPercent));
  const worstUnderlying = underlyingRisks.find(r => r.cushionPercent === worstCushion);
  const nextImportantDate = getNextImportantDate();

  const getRiskStatus = () => {
    if (worstCushion >= 15) return { label: '正常', color: 'text-profit', bg: 'bg-profit/10' };
    if (worstCushion >= 5) return { label: '留意', color: 'text-warning', bg: 'bg-warning/10' };
    return { label: '高風險', color: 'text-loss', bg: 'bg-loss/10' };
  };

  const riskStatus = getRiskStatus();

  // Calculate total coupon received
  const totalCouponReceived = cashflows
    .filter(cf => cf.type === 'coupon' && cashflowStatus[cf.period])
    .reduce((sum, cf) => sum + cf.amount, 0);

  return (
    <div className="space-y-4 md:space-y-6">
      {/* Header with Edit/Save button */}
      <div className="flex justify-between items-center">
        <div className="text-sm text-muted-foreground">
          {editedData.lastModifiedAt && (
            <span>最後修改：{format(new Date(editedData.lastModifiedAt), 'yyyy/MM/dd HH:mm')} （由 {editedData.lastModifiedBy} 修改）</span>
          )}
        </div>
        <Button
          variant={isEditing ? "default" : "outline"}
          size="sm"
          onClick={() => isEditing ? handleSave() : setIsEditing(true)}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              儲存變更
            </>
          ) : (
            <>
              <Edit2 className="h-4 w-4 mr-2" />
              編輯資料
            </>
          )}
        </Button>
      </div>

      {/* FCN Summary Card - Editable */}
      <Card className="p-4 md:p-6">
        <div className="space-y-4">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-2">
                  <Label>商品名稱</Label>
                  <Input
                    value={editedData.name}
                    onChange={(e) => setEditedData({ ...editedData, name: e.target.value })}
                  />
                </div>
              ) : (
                <h3 className="text-lg md:text-xl font-semibold">{editedData.name}</h3>
              )}
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <Badge variant="outline">{editedData.productType}</Badge>
                <Badge className={riskStatus.bg}>
                  <span className={riskStatus.color}>
                    {editedData.currentStatus === 'ko' ? '已 KO' : editedData.currentStatus === 'ki' ? '已 KI' : editedData.currentStatus === 'matured' ? '已到期' : '正常觀察中'}
                  </span>
                </Badge>
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm text-muted-foreground">{nextImportantDate.label}</div>
              <div className="text-lg font-semibold font-mono">{nextImportantDate.date}</div>
              <div className="text-xs text-muted-foreground">還有 {nextImportantDate.daysRemaining} 天</div>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 pt-4 border-t">
            <div>
              <div className="text-xs text-muted-foreground mb-1">名目本金</div>
              {isEditing ? (
                <Input
                  type="number"
                  value={editedData.nominalAmount}
                  onChange={(e) => setEditedData({ ...editedData, nominalAmount: parseFloat(e.target.value) })}
                  className="font-mono"
                />
              ) : (
                <div className="font-mono font-semibold">{editedData.currency} {formatAmount(editedData.nominalAmount, 0)}</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Coupon p.a.</div>
              {isEditing ? (
                <Input
                  type="number"
                  step="0.1"
                  value={editedData.couponPA}
                  onChange={(e) => setEditedData({ ...editedData, couponPA: parseFloat(e.target.value) })}
                  className="font-mono"
                />
              ) : (
                <div className="font-mono font-semibold text-profit">{editedData.couponPA}%</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Tenor</div>
              {isEditing ? (
                <Input
                  type="number"
                  value={editedData.tenor}
                  onChange={(e) => setEditedData({ ...editedData, tenor: parseInt(e.target.value) })}
                />
              ) : (
                <div className="font-semibold">{editedData.tenor} 個月</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Issuer</div>
              {isEditing ? (
                <Input
                  value={editedData.issuer}
                  onChange={(e) => setEditedData({ ...editedData, issuer: e.target.value })}
                />
              ) : (
                <div className="text-sm font-medium truncate">{editedData.issuer}</div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t">
            <div>
              <div className="text-xs text-muted-foreground mb-1">交易日</div>
              {isEditing ? (
                <Input
                  type="date"
                  value={editedData.tradeDate}
                  onChange={(e) => setEditedData({ ...editedData, tradeDate: e.target.value })}
                  className="font-mono"
                />
              ) : (
                <div className="text-sm font-mono">{editedData.tradeDate}</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">起息日</div>
              {isEditing ? (
                <Input
                  type="date"
                  value={editedData.effectiveDate}
                  onChange={(e) => {
                    const newEffectiveDate = e.target.value;
                    setEditedData({ 
                      ...editedData, 
                      effectiveDate: newEffectiveDate,
                      initialFixingDate: editedData.nonCallPeriod 
                        ? calculateInitialFixing(newEffectiveDate, editedData.nonCallPeriod)
                        : editedData.initialFixingDate
                    });
                  }}
                  className="font-mono"
                />
              ) : (
                <div className="text-sm font-mono">{editedData.effectiveDate}</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">Non-call period</div>
              {isEditing ? (
                <Select
                  value={editedData.nonCallPeriod?.toString() || '0'}
                  onValueChange={(v) => {
                    const nonCall = parseInt(v);
                    setEditedData({
                      ...editedData,
                      nonCallPeriod: nonCall,
                      initialFixingDate: calculateInitialFixing(editedData.effectiveDate, nonCall)
                    });
                  }}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0 個月</SelectItem>
                    <SelectItem value="1">1 個月</SelectItem>
                    <SelectItem value="3">3 個月</SelectItem>
                    <SelectItem value="6">6 個月</SelectItem>
                    <SelectItem value="12">12 個月</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <div className="text-sm font-medium">{editedData.nonCallPeriod || 0} 個月</div>
              )}
            </div>
            <div>
              <div className="text-xs text-muted-foreground mb-1">期初觀察日</div>
              {isEditing ? (
                <div className="space-y-1">
                  <Input
                    type="date"
                    value={editedData.initialFixingDate}
                    onChange={(e) => setEditedData({ ...editedData, initialFixingDate: e.target.value })}
                    className="font-mono"
                  />
                  {editedData.initialFixingDate !== calculateInitialFixing(editedData.effectiveDate, editedData.nonCallPeriod || 0) && (
                    <p className="text-xs text-warning">⚠ 已手動覆蓋自動設定</p>
                  )}
                </div>
              ) : (
                <div className="text-sm font-mono">{editedData.initialFixingDate}</div>
              )}
            </div>
          </div>

          {/* Worst-of Risk Summary */}
          <div className={`p-3 md:p-4 rounded-lg ${riskStatus.bg} mt-4`}>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
              <div className="flex items-center gap-2">
                {worstCushion < 15 && <AlertTriangle className={`h-4 w-4 ${riskStatus.color}`} />}
                <span className="text-sm font-medium">Worst-of 標的：{worstUnderlying?.ticker}</span>
              </div>
              <div className="flex items-center gap-4">
                <div>
                  <span className="text-xs text-muted-foreground">Cushion：</span>
                  <span className={`font-mono font-bold ${riskStatus.color}`}>{formatCushion(worstCushion)}</span>
                </div>
                <Badge className={riskStatus.bg}>
                  <span className={riskStatus.color}>{riskStatus.label}</span>
                </Badge>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="cashflow" className="w-full">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
          <TabsTrigger value="cashflow" className="text-xs md:text-sm">現金流時程</TabsTrigger>
          <TabsTrigger value="risk" className="text-xs md:text-sm">底層風險表</TabsTrigger>
          <TabsTrigger value="returns" className="text-xs md:text-sm">投資回報</TabsTrigger>
          <TabsTrigger value="alerts" className="text-xs md:text-sm">提醒設定</TabsTrigger>
          <TabsTrigger value="log" className="text-xs md:text-sm">修改紀錄</TabsTrigger>
        </TabsList>

        {/* Tab 1: Full Cashflow Table with Confirmation */}
        <TabsContent value="cashflow" className="space-y-4">
          <Card className="p-4 md:p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base md:text-lg font-semibold">FCN 時程 + 每期現金流</h3>
              <div className="flex items-center gap-2">
                {reconciliationConfig && reconciliationConfig.mode !== 'disabled' && (
                  <Badge variant="outline" className="text-xs">
                    {reconciliationConfig.mode === 'api' ? 'API' : 'AI'} 對帳已啟用
                  </Badge>
                )}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setReconciliationModalOpen(true)}
                >
                  <Settings className="h-4 w-4 mr-1" />
                  <span className="hidden md:inline">自動對帳設定</span>
                  <span className="md:hidden">設定</span>
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto -mx-4 md:mx-0">
              <table className="w-full text-xs md:text-sm min-w-[800px] md:min-w-0">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">期別</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">日期</th>
                    <th className="text-left py-3 px-4 text-muted-foreground font-medium">補充說明</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">
                      現金流 ({editedData.currency})
                    </th>
                    <th className="text-center py-3 px-2 text-muted-foreground font-medium">已收款</th>
                    <th className="text-center py-3 px-2 text-muted-foreground font-medium">對帳狀態</th>
                  </tr>
                </thead>
                <tbody>
                  {cashflows.map((cf, idx) => {
                    const confirmation = editedData.cashflowConfirmations?.find(
                      c => c.period === cf.period && c.date === cf.date
                    );
                    const isConfirmed = cashflowStatus[cf.period] || false;
                    
                      return (
                        <tr key={idx} className="border-b hover:bg-muted/30">
                          <td className="py-3 px-2 text-muted-foreground">
                            {cf.period > 0 ? cf.period : '—'}
                          </td>
                          <td className="py-3 px-2 font-mono">
                            {isEditing ? (
                              <div className="flex items-center gap-1">
                                <Input
                                  type="date"
                                  value={cf.date}
                                  onChange={(e) => handleCashflowDateChange(cf.cfKey, e.target.value)}
                                  className="w-36 h-8 text-xs font-mono"
                                />
                                {cf.isOverridden && (
                                  <span className="text-warning text-xs" title="已手動覆寫">✏️</span>
                                )}
                              </div>
                            ) : (
                              <span>
                                {cf.date}
                                {cf.isOverridden && <span className="text-warning ml-1 text-xs" title="已手動覆寫">✏️</span>}
                              </span>
                            )}
                          </td>
                          <td className="py-3 px-4">{cf.description}</td>
                        <td className={`py-3 px-2 text-right font-mono font-medium ${
                          cf.amount > 0 ? 'text-profit' : cf.amount < 0 ? 'text-loss' : 'text-muted-foreground'
                        }`}>
                          {cf.amount === 0 ? '—' : (
                            <>
                              {cf.amount > 0 ? '+' : ''}
                              {formatAmount(cf.amount, 0)}
                            </>
                          )}
                        </td>
                        <td className="py-3 px-2 text-center">
                          {cf.type === 'coupon' && (
                            <div className="flex flex-col items-center gap-1">
                              <Checkbox
                                checked={isConfirmed}
                                onCheckedChange={(checked) => 
                                  handleCashflowConfirmation(cf.period, cf.date, checked as boolean)
                                }
                              />
                              {confirmation?.confirmedAt && (
                                <div className="text-xs text-profit flex items-center gap-1">
                                  <CheckCircle className="h-3 w-3" />
                                  <span className="whitespace-nowrap">
                                    {format(new Date(confirmation.confirmedAt), 'MM/dd HH:mm')}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                        </td>
                        <td className="py-3 px-2 text-center">
                          {cf.type === 'coupon' && (
                            <Badge variant="outline" className="text-xs">
                              {confirmation?.autoReconcileStatus === 'confirmed' ? (
                                <span className="text-profit">已確認</span>
                              ) : confirmation?.autoReconcileStatus === 'missing' ? (
                                <span className="text-loss">疑似未入帳</span>
                              ) : (
                                <span className="text-muted-foreground">未檢查</span>
                              )}
                            </Badge>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Tab 2: Underlying Risk Table - Editable */}
        <TabsContent value="risk" className="space-y-4">
          {/* Mobile: Card View */}
          <div className="md:hidden space-y-3">
            {underlyingRisks.map((risk, idx) => (
              <Card key={idx} className={`p-4 ${
                risk.riskLevel === 'high' ? 'border-loss bg-loss/5' : 
                risk.riskLevel === 'medium' ? 'border-warning bg-warning/5' : ''
              }`}>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-bold text-base">{risk.ticker}</div>
                      <div className="text-xs text-muted-foreground">{risk.name}</div>
                    </div>
                    <Badge className={
                      risk.riskLevel === 'high' ? 'bg-loss/10 text-loss' :
                      risk.riskLevel === 'medium' ? 'bg-warning/10 text-warning' :
                      'bg-profit/10 text-profit'
                    }>
                      {formatCushion(risk.cushionPercent)}
                    </Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div>
                      <div className="text-xs text-muted-foreground">Fixing 價</div>
                      <div className="font-mono">{formatAmount(risk.fixingPrice, 2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">最新市價</div>
                      <div className="font-mono font-semibold">{formatAmount(risk.currentPrice, 2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">Strike 價</div>
                      <div className="font-mono">{formatAmount(risk.strikePrice, 2)}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">EKI 價</div>
                      <div className="font-mono text-loss">{formatAmount(risk.kiPrice, 2)}</div>
                    </div>
                  </div>
                  <div className="pt-2 border-t">
                    <div className="text-xs text-muted-foreground">Cushion (USD)</div>
                    <div className={`font-mono font-semibold ${getCushionColorClass(risk.cushionPercent)}`}>
                      {risk.cushionUSD > 0 ? '+' : ''}{formatAmount(risk.cushionUSD, 2)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Desktop: Table View */}
          <Card className="p-4 md:p-6 hidden md:block">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base md:text-lg font-semibold">底層標的風險總表（最多 5 檔）</h3>
              {worstUnderlying && (
                <div className="text-sm">
                  <span className="text-muted-foreground">Worst-of: </span>
                  <span className="font-semibold">{worstUnderlying.ticker}</span>
                  <span className={`ml-2 font-mono ${
                    worstCushion < 5 ? 'text-loss' : worstCushion < 15 ? 'text-warning' : 'text-profit'
                  }`}>
                    {formatCushion(worstCushion)}
                  </span>
                </div>
              )}
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">標的</th>
                    <th className="text-left py-3 px-2 text-muted-foreground font-medium">市場</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">Fixing 價</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">Strike 價</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">EKI 價</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">最新市價</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">Cushion (USD)</th>
                    <th className="text-right py-3 px-2 text-muted-foreground font-medium">Cushion (%)</th>
                  </tr>
                </thead>
                <tbody>
                  {underlyingRisks.map((risk, idx) => (
                    <tr key={idx} className={`border-b ${
                      risk.riskLevel === 'high' ? 'bg-loss/10' : 
                      risk.riskLevel === 'medium' ? 'bg-warning/10' : ''
                    }`}>
                      <td className="py-3 px-2">
                        <div className="font-semibold">{risk.ticker}</div>
                        <div className="text-xs text-muted-foreground">{risk.name}</div>
                      </td>
                      <td className="py-3 px-2">
                        <Badge variant="outline" className="text-xs">
                          {editedData.underlyingMarkets?.[idx] || 'US'}股
                        </Badge>
                      </td>
                      <td className="py-3 px-2 text-right font-mono">{formatAmount(risk.fixingPrice, 2)}</td>
                      <td className="py-3 px-2 text-right font-mono">{formatAmount(risk.strikePrice, 2)}</td>
                      <td className="py-3 px-2 text-right font-mono text-loss">{formatAmount(risk.kiPrice, 2)}</td>
                      <td className="py-3 px-2 text-right font-mono font-semibold">{formatAmount(risk.currentPrice, 2)}</td>
                      <td className="py-3 px-2 text-right font-mono">
                        <span className={risk.cushionUSD < 0 ? 'text-loss' : 'text-profit'}>
                          {risk.cushionUSD > 0 ? '+' : ''}{formatAmount(risk.cushionUSD, 2)}
                        </span>
                      </td>
                      <td className="py-3 px-2 text-right">
                        <Badge className={
                          risk.riskLevel === 'high' ? 'bg-loss text-white' :
                          risk.riskLevel === 'medium' ? 'bg-warning text-white' :
                          'bg-profit text-white'
                        }>
                          {risk.cushionPercent > 0 ? '+' : ''}{risk.cushionPercent.toFixed(1)}%
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </TabsContent>

        {/* Tab 3: Returns Summary */}
        <TabsContent value="returns" className="space-y-4">
          <Card className="p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-6">投資回報摘要</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">投入本金</span>
                  <span className="font-mono font-semibold text-lg">
                    {editedData.currency} {formatAmount(editedData.nominalAmount, 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-profit/5 rounded-lg border border-profit/20">
                  <span className="text-sm text-muted-foreground">已收配息總額</span>
                  <span className="font-mono font-semibold text-lg text-profit">
                    +{editedData.currency} {formatAmount(totalCouponReceived, 0)}
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">目前估值 (MTM)</span>
                  <span className="font-mono font-semibold text-lg">
                    {editedData.currency} {formatAmount(editedData.currentValue, 0)}
                  </span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">累計報酬率（含配息）</span>
                  <span className={`font-mono font-semibold text-lg ${
                    editedData.unrealizedPnLPercent >= 0 ? 'text-profit' : 'text-loss'
                  }`}>
                    {editedData.unrealizedPnLPercent >= 0 ? '+' : ''}{editedData.unrealizedPnLPercent.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">預估年化報酬率 (IRR)</span>
                  <span className="font-mono font-semibold text-lg text-profit">
                    {editedData.estimatedIRR || editedData.couponPA.toFixed(2)}%
                  </span>
                </div>
                <div className="flex justify-between items-center p-4 bg-muted/30 rounded-lg">
                  <span className="text-sm text-muted-foreground">持有天數</span>
                  <span className="font-semibold text-lg">
                    {editedData.holdingDays} 天
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Tab 4: Alert Settings */}
        <TabsContent value="alerts" className="space-y-4">
          <Card className="p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-4">提醒與通知設定</h3>
            <div className="space-y-6">
              <div>
                <Label className="text-sm font-medium mb-2 block">Cushion 門檻提醒</Label>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">當 Worst-of Cushion (%) 低於</span>
                  <Input
                    type="number"
                    placeholder="10"
                    className="w-20"
                    defaultValue={editedData.alertConfig?.cushionThreshold || 10}
                  />
                  <span className="text-sm text-muted-foreground">% 時提醒</span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">底層跌幅提醒</Label>
                <div className="flex items-center gap-4">
                  <span className="text-sm text-muted-foreground">任一底層自 Fixing 價跌超過</span>
                  <Input
                    type="number"
                    placeholder="30"
                    className="w-20"
                    defaultValue={editedData.alertConfig?.dropThreshold || 30}
                  />
                  <span className="text-sm text-muted-foreground">% 時提醒</span>
                </div>
              </div>

              <div>
                <Label className="text-sm font-medium mb-2 block">日期提醒</Label>
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground w-40">Final Observation 前</span>
                    <Select defaultValue="7">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 天</SelectItem>
                        <SelectItem value="7">7 天</SelectItem>
                        <SelectItem value="14">14 天</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground w-40">Maturity 前</span>
                    <Select defaultValue="7">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="3">3 天</SelectItem>
                        <SelectItem value="7">7 天</SelectItem>
                        <SelectItem value="14">14 天</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-sm text-muted-foreground w-40">下次配息日前</span>
                    <Select defaultValue="3">
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">1 天</SelectItem>
                        <SelectItem value="3">3 天</SelectItem>
                        <SelectItem value="7">7 天</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <Label className="text-sm font-medium mb-3 block">通知對象與方式</Label>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm">通知理專 (RM)</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm">通知投資人</span>
                    <Switch defaultChecked />
                  </div>
                  <div className="flex items-center gap-4 pt-2">
                    <span className="text-sm text-muted-foreground">通知方式：</span>
                    <Badge variant="outline">站內通知</Badge>
                    <Badge variant="outline">Email</Badge>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </TabsContent>

        {/* Tab 5: Modification Log */}
        <TabsContent value="log" className="space-y-4">
          <Card className="p-4 md:p-6">
            <h3 className="text-base md:text-lg font-semibold mb-4">修改紀錄</h3>
            {editedData.modificationLog && editedData.modificationLog.length > 0 ? (
              <div className="space-y-3">
                {editedData.modificationLog.map((log, idx) => (
                  <div key={idx} className="p-4 border border-border rounded-lg bg-muted/20">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                      <div className="flex-1">
                        <div className="font-medium text-sm">{log.description}</div>
                        <div className="text-xs text-muted-foreground mt-1">
                          {format(new Date(log.timestamp), 'yyyy/MM/dd HH:mm')} · {log.modifiedBy}
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {log.fieldChanged}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                尚無修改紀錄
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>

      {/* Reconciliation Settings Modal */}
      <ReconciliationSettingsModal
        open={reconciliationModalOpen}
        onOpenChange={setReconciliationModalOpen}
        currentConfig={reconciliationConfig}
        onSave={(config) => {
          setReconciliationConfig(config);
          toast.success('自動對帳設定已儲存');
        }}
      />
    </div>
  );
};