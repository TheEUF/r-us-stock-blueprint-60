import { Investment, StructuredInvestment, MARKET_LABELS, BOND_TYPE_LABELS } from '@/types/investment';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Eye, Trash2, AlertTriangle, ChevronDown, ChevronUp, Pencil } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { formatAmount, formatCushion, getCushionColorClass } from '@/lib/formatters';
import { 
  getAssetColors, 
  getStructuredProductColors,
  ASSET_COLOR_STORAGE_KEY,
  STRUCTURED_PRODUCT_COLOR_STORAGE_KEY,
  DEFAULT_STRUCTURED_PRODUCT_COLORS
} from '@/lib/assetColors';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

interface InvestmentTableProps {
  investments: Investment[];
  onViewDetails: (investment: Investment) => void;
  onEdit?: (investment: Investment) => void;
  onDelete?: (investment: Investment) => void;
}

export const InvestmentTable = ({ investments, onViewDetails, onEdit, onDelete }: InvestmentTableProps) => {
  const [expandedDetails, setExpandedDetails] = useState<Record<string, boolean>>({});
  const [assetColors, setAssetColors] = useState(getAssetColors());
  const [structuredColors, setStructuredColors] = useState(getStructuredProductColors());

  // Sync colors when changed in other components
  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === ASSET_COLOR_STORAGE_KEY || e.key === null) {
        setAssetColors(getAssetColors());
      }
      if (e.key === STRUCTURED_PRODUCT_COLOR_STORAGE_KEY || e.key === null) {
        setStructuredColors(getStructuredProductColors());
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // 判斷投資是否為「已結束」狀態
  const isCompletedInvestment = (investment: Investment): boolean => {
    if (['matured', 'closed', 'sold_out'].includes(investment.status)) return true;
    if (investment.type === 'structured') {
      const structured = investment as StructuredInvestment;
      if (['ko', 'knocked_out', 'matured'].includes(structured.currentStatus || '')) return true;
    }
    return false;
  };

  // 分組：進行中 vs 已結束
  const activeInvestments = investments.filter(inv => !isCompletedInvestment(inv));
  const completedInvestments = investments.filter(inv => isCompletedInvestment(inv));

  // Get badge style for asset type (with productType support for structured products)
  const getTypeBadgeStyle = (type: string, productType?: string) => {
    // If structured and has productType, use product-specific color (FCN=blue, ELN=green, etc.)
    if (type === 'structured' && productType) {
      const color = structuredColors[productType] || structuredColors.Other || assetColors.structured;
      return {
        backgroundColor: `${color}20`,
        color: color,
        borderColor: `${color}40`,
      };
    }
    
    // Default asset type colors
    const colorMap: Record<string, string> = {
      stock: assetColors.stock,
      bond: assetColors.bond,
      structured: assetColors.structured,
    };
    const color = colorMap[type] || assetColors.structured;
    return {
      backgroundColor: `${color}20`,
      color: color,
      borderColor: `${color}40`,
    };
  };
  
  // Helper to get FCN status
  const getFCNStatus = (investment: Investment) => {
    if (investment.type !== 'structured') return null;
    const structured = investment as StructuredInvestment;
    
    if (structured.currentStatus === 'ko' || structured.currentStatus === 'knocked_out') {
      return { label: '已 KO', color: 'text-profit', bg: 'bg-profit/10' };
    }
    if (structured.currentStatus === 'ki') return { label: '已 KI', color: 'text-warning', bg: 'bg-warning/10' };
    if (structured.currentStatus === 'matured') return { label: '已到期', color: 'text-muted-foreground', bg: 'bg-muted/20' };
    
    // Check worst-of cushion for risk level
    const worstCushion = getWorstCushion(structured);
    if (worstCushion <= 0) return { label: '高風險', color: 'text-loss', bg: 'bg-loss/10' };
    if (worstCushion < 10) return { label: '警戒中', color: 'text-warning', bg: 'bg-warning/10' };
    if (worstCushion < 15) return { label: '留意中', color: 'text-warning', bg: 'bg-warning/10' };
    
    return { label: '正常觀察中', color: 'text-profit', bg: 'bg-profit/10' };
  };

  // Format currency with thousand separators
  const formatCurrency = (value: number, currency: string) => {
    const currencySymbols: Record<string, string> = {
      USD: 'US$',
      TWD: 'NT$',
      HKD: 'HK$',
      CNY: '¥',
      JPY: '¥',
    };
    const symbol = currencySymbols[currency] || currency + ' ';
    return `${symbol}${formatAmount(value, 0)}`;
  };

  const formatPercent = (value: number | undefined) => {
    if (value === undefined || value === null || isNaN(value)) return '--';
    const sign = value >= 0 ? '+' : '';
    return `${sign}${value.toFixed(2)}%`;
  };

  const getTypeLabel = (investment: Investment) => {
    if (investment.type === 'stock') return '股票';
    if (investment.type === 'bond') return '債券';
    return investment.productType || '結構債';
  };

  const getMarketLabel = (investment: Investment) => {
    const marketLabelObj = MARKET_LABELS[investment.market as keyof typeof MARKET_LABELS];
    const marketLabel = marketLabelObj ? marketLabelObj.zh : investment.market;
    
    if (investment.type === 'stock') {
      return marketLabel;
    }
    
    if (investment.type === 'bond') {
      const bondTypeLabelObj = BOND_TYPE_LABELS[investment.bondType as keyof typeof BOND_TYPE_LABELS];
      const bondTypeLabel = bondTypeLabelObj ? bondTypeLabelObj.zh : investment.bondType;
      return `${marketLabel} / ${bondTypeLabel}`;
    }
    
    if (investment.type === 'structured') {
      const markets = investment.underlyingMarkets || [investment.market];
      const uniqueMarkets = [...new Set(markets)];
      if (uniqueMarkets.length === 1) {
        return `${marketLabel}標的`;
      }
      return '混合市場';
    }
    
    return marketLabel;
  };

  const getStatusVariant = (status: string) => {
    if (status === 'active') return 'default';
    if (status === 'matured') return 'secondary';
    return 'outline';
  };

  const getStatusLabel = (status: string) => {
    if (status === 'active') return '持有中';
    if (status === 'matured') return '已到期';
    if (status === 'sold_out') return '已賣出';
    if (status === 'closed') return '已結束';
    return status;
  };

  // Calculate cushion for each underlying (with proper +/- signs)
  const calculateUnderlyingCushion = (investment: StructuredInvestment) => {
    if (!investment.underlyings || investment.underlyings.length === 0) return [];
    
    return investment.underlyings.map(underlying => {
      const currentPrice = underlying.currentPrice || underlying.fixingPrice || 0;
      const kiPrice = underlying.kiPrice || (underlying.fixingPrice * (investment.kiLevel / 100)) || 0;
      const cushionUSD = currentPrice - kiPrice; // Keep sign
      const cushionPercent = kiPrice !== 0 ? ((currentPrice - kiPrice) / kiPrice) * 100 : 0; // Keep sign, avoid division by zero
      
      return {
        ticker: underlying.ticker,
        name: underlying.name,
        cushionUSD,
        cushionPercent,
      };
    });
  };

  const getCushionColor = (cushionPercent: number) => {
    if (cushionPercent >= 15) return 'text-profit';
    if (cushionPercent > 0 && cushionPercent < 10) return 'text-warning';
    return 'text-loss'; // <= 0%
  };

  // Calculate days elapsed and remaining
  const calculateDaysExecuted = (investment: StructuredInvestment): { days: number; label: string } => {
    if (!investment.effectiveDate || !investment.maturityDate) return { days: 0, label: '已執行天數：—' };
    
    const effectiveDate = new Date(investment.effectiveDate);
    const maturityDate = new Date(investment.maturityDate);
    const today = new Date();
    
    const totalDays = Math.ceil((maturityDate.getTime() - effectiveDate.getTime()) / (1000 * 60 * 60 * 24));
    
    let daysPassed: number;
    let daysRemaining: number;
    let label: string;

    // If KO'd, calculate to KO date
    if ((investment.currentStatus === 'knocked_out' || investment.currentStatus === 'ko') && investment.koDate) {
      const koDate = new Date(investment.koDate);
      daysPassed = Math.ceil((koDate.getTime() - effectiveDate.getTime()) / (1000 * 60 * 60 * 24));
      label = `已執行 ${daysPassed} 天（至 KO 日）｜原始存續 ${totalDays} 天`;
    } 
    // If matured
    else if (investment.currentStatus === 'matured') {
      daysPassed = totalDays;
      label = `已執行 ${totalDays} 天（已到期）`;
    }
    // Active
    else {
      daysPassed = Math.ceil((today.getTime() - effectiveDate.getTime()) / (1000 * 60 * 60 * 24));
      daysRemaining = Math.max(totalDays - daysPassed, 0);
      label = `已執行 ${daysPassed} 天｜剩餘 ${daysRemaining} 天（共 ${totalDays} 天）`;
    }
    
    return { days: daysPassed, label };
  };

  // Get worst-of cushion from underlyings
  const getWorstCushion = (investment: StructuredInvestment): number => {
    const cushions = calculateUnderlyingCushion(investment);
    if (cushions.length === 0) return investment.cushion || 0;
    return Math.min(...cushions.map(c => c.cushionPercent));
  };

  // Get risk badge based on worst-of cushion
  const getRiskBadge = (worstCushion: number): { label: string; className: string; description: string } => {
    if (worstCushion >= 15) {
      return { 
        label: '安全', 
        className: 'bg-profit/10 text-profit border-profit/20',
        description: '距離 KI 緩衝充足'
      };
    } else if (worstCushion > 0 && worstCushion < 10) {
      return { 
        label: '警戒：接近 KI', 
        className: 'bg-warning/10 text-warning border-warning/20',
        description: 'Worst-of Cushion 僅剩約 10% 以內'
      };
    } else {
      return { 
        label: '危險：已破 KI', 
        className: 'bg-loss/10 text-loss border-loss/20',
        description: '已觸及或跌破 KI 價格'
      };
    }
  };

  // Get KO status display with per-underlying memory logic (4 scenarios)
  const getKOStatus = (investment: StructuredInvestment) => {
    const koLevel = investment.koLevel || 0;
    const today = new Date();
    const tags: Array<{ text: string; className: string }> = [];
    
    // Priority 1: Check if already KO'd - all underlyings have been remembered
    if ((investment.currentStatus === 'knocked_out' || investment.currentStatus === 'ko') && investment.koDate) {
      tags.push({
        text: `已於 ${format(new Date(investment.koDate), 'yyyy/MM/dd')} KO`,
        className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400 border-green-200 dark:border-green-800'
      });
      tags.push({
        text: '全部標的已被記憶',
        className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800'
      });
      tags.push({
        text: '合約已結束',
        className: 'bg-muted text-muted-foreground'
      });
      return { tags };
    }
    
    // Priority 2: Check Non-call period (show with other tags)
    if (investment.nonCallEndDate) {
      const nonCallEnd = new Date(investment.nonCallEndDate);
      if (today <= nonCallEnd) {
        tags.push({
          text: `Non-call 至 ${format(nonCallEnd, 'yyyy/MM/dd')}`,
          className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400 border-blue-200 dark:border-blue-800'
        });
      }
    }
    
    // Priority 3: Check KO=999%
    if (koLevel === 999) {
      tags.push({
        text: '實務上無 KO (999%)',
        className: 'bg-muted text-muted-foreground border-muted'
      });
    }
    
    // Priority 4: Check per-underlying memory status (only if not KO'd)
    if (investment.underlyings && investment.underlyings.length > 0) {
      const rememberedUnderlyings = investment.underlyings.filter(u => u.hasKoMemory);
      const notRememberedUnderlyings = investment.underlyings.filter(u => !u.hasKoMemory);
      
      if (rememberedUnderlyings.length > 0) {
        const rememberedTickers = rememberedUnderlyings.map(u => u.ticker).slice(0, 3).join('、');
        const suffix = rememberedUnderlyings.length > 3 ? '…' : '';
        tags.push({
          text: `已記憶標的：${rememberedTickers}${suffix}`,
          className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800'
        });
      }
      
      if (notRememberedUnderlyings.length > 0) {
        const notRememberedTickers = notRememberedUnderlyings.map(u => u.ticker).slice(0, 3).join('、');
        const suffix = notRememberedUnderlyings.length > 3 ? '…' : '';
        tags.push({
          text: `尚未記憶：${notRememberedTickers}${suffix}`,
          className: 'bg-gray-100 text-gray-700 dark:bg-gray-800/50 dark:text-gray-400 border-gray-200 dark:border-gray-700'
        });
      }
    }
    
    // If no tags after all checks (no memory info), show basic KO level info
    if (tags.length === 0 && koLevel > 0 && koLevel !== 999) {
      tags.push({
        text: `尚未 KO（KO Level：${koLevel}%）`,
        className: 'bg-muted text-muted-foreground border-muted'
      });
    }
    
    return { tags };
  };

  return (
    <>
      {/* Desktop Table */}
      <div className="hidden md:block rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>類型</TableHead>
              <TableHead>國家／市場</TableHead>
              <TableHead>商品名稱</TableHead>
              <TableHead>代碼／ISIN</TableHead>
              <TableHead>幣別</TableHead>
              {investments.some(inv => inv.type === 'structured') && (
                <TableHead>目前狀態</TableHead>
              )}
              <TableHead className="text-right">市值</TableHead>
              <TableHead className="text-right">未實現損益</TableHead>
              <TableHead className="text-right">ROI %</TableHead>
              <TableHead>狀態</TableHead>
              <TableHead className="text-right">操作</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {/* 進行中的投資 */}
            {activeInvestments.map((investment) => (
              <TableRow key={investment.id}>
              <TableCell>
                  <Badge 
                    variant="outline" 
                    style={getTypeBadgeStyle(
                      investment.type, 
                      investment.type === 'structured' ? (investment as StructuredInvestment).productType : undefined
                    )}
                  >
                    {getTypeLabel(investment)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{getMarketLabel(investment)}</Badge>
                </TableCell>
                <TableCell className="font-medium">{investment.name}</TableCell>
                <TableCell className="font-mono text-sm">
                  {investment.ticker || investment.isin || '—'}
                </TableCell>
              <TableCell>{investment.currency}</TableCell>
              {investments.some(inv => inv.type === 'structured') && (
                <TableCell>
                  {investment.type === 'structured' ? (
                    (() => {
                      const status = getFCNStatus(investment);
                      return status ? (
                        <Badge className={status.bg}>
                          <span className={status.color}>{status.label}</span>
                        </Badge>
                      ) : null;
                    })()
                  ) : <span className="text-muted-foreground text-sm">—</span>}
                </TableCell>
              )}
              <TableCell className="text-right font-mono">
                {formatCurrency(investment.currentValue, investment.currency)}
              </TableCell>
                <TableCell className="text-right font-mono">
                  <span className={investment.unrealizedPnL >= 0 ? 'text-profit' : 'text-loss'}>
                    {formatCurrency(investment.unrealizedPnL, investment.currency)}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono">
                  <span className={investment.unrealizedPnLPercent >= 0 ? 'text-profit' : 'text-loss'}>
                    {formatPercent(investment.unrealizedPnLPercent)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(investment.status)}>
                    {getStatusLabel(investment.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(investment)}
                    title="詳情"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(investment)}
                      title="編輯"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                  {onDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="刪除"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>確認刪除</AlertDialogTitle>
                          <AlertDialogDescription>
                            確定要刪除「{investment.name}」嗎？此動作無法復原。
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>取消</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(investment)}>
                            刪除
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
            
            {/* 分隔行：已結束 */}
            {completedInvestments.length > 0 && (
              <TableRow className="bg-muted/30 hover:bg-muted/30">
                <TableCell colSpan={11} className="py-2">
                  <div className="flex items-center gap-3">
                    <div className="flex-1 h-px bg-border" />
                    <span className="text-sm text-muted-foreground font-medium">
                      已結束（{completedInvestments.length} 筆）
                    </span>
                    <div className="flex-1 h-px bg-border" />
                  </div>
                </TableCell>
              </TableRow>
            )}
            
            {/* 已結束的投資 - 灰階淡化 */}
            {completedInvestments.map((investment) => (
              <TableRow key={investment.id} className="opacity-50 bg-muted/20">
              <TableCell>
                  <Badge 
                    variant="outline" 
                    style={getTypeBadgeStyle(
                      investment.type, 
                      investment.type === 'structured' ? (investment as StructuredInvestment).productType : undefined
                    )}
                  >
                    {getTypeLabel(investment)}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary">{getMarketLabel(investment)}</Badge>
                </TableCell>
                <TableCell className="font-medium">{investment.name}</TableCell>
                <TableCell className="font-mono text-sm">
                  {investment.ticker || investment.isin || '—'}
                </TableCell>
              <TableCell>{investment.currency}</TableCell>
              {investments.some(inv => inv.type === 'structured') && (
                <TableCell>
                  {investment.type === 'structured' ? (
                    (() => {
                      const status = getFCNStatus(investment);
                      return status ? (
                        <Badge className={status.bg}>
                          <span className={status.color}>{status.label}</span>
                        </Badge>
                      ) : null;
                    })()
                  ) : <span className="text-muted-foreground text-sm">—</span>}
                </TableCell>
              )}
              <TableCell className="text-right font-mono">
                {formatCurrency(investment.currentValue, investment.currency)}
              </TableCell>
                <TableCell className="text-right font-mono">
                  <span className={investment.unrealizedPnL >= 0 ? 'text-profit' : 'text-loss'}>
                    {formatCurrency(investment.unrealizedPnL, investment.currency)}
                  </span>
                </TableCell>
                <TableCell className="text-right font-mono">
                  <span className={investment.unrealizedPnLPercent >= 0 ? 'text-profit' : 'text-loss'}>
                    {formatPercent(investment.unrealizedPnLPercent)}
                  </span>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusVariant(investment.status)}>
                    {getStatusLabel(investment.status)}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewDetails(investment)}
                    title="詳情"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  {onEdit && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => onEdit(investment)}
                      title="編輯"
                    >
                      <Pencil className="h-4 w-4" />
                    </Button>
                  )}
                  {onDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          title="刪除"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>確認刪除</AlertDialogTitle>
                          <AlertDialogDescription>
                            確定要刪除「{investment.name}」嗎？此動作無法復原。
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>取消</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(investment)}>
                            刪除
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden space-y-4">
        {/* 進行中的投資 */}
        {activeInvestments.map((investment) => {
          const fcnStatus = getFCNStatus(investment);
          const isStructured = investment.type === 'structured';
          const structuredInv = isStructured ? (investment as StructuredInvestment) : null;
          const underlyingCushions = structuredInv ? calculateUnderlyingCushion(structuredInv) : [];
          
          return (
            <Card key={investment.id} className="p-4">
              <div className="space-y-3">
                {/* Title Row with Days Executed */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge 
                        variant="outline" 
                        style={getTypeBadgeStyle(
                          investment.type, 
                          investment.type === 'structured' ? (investment as StructuredInvestment).productType : undefined
                        )}
                      >
                        {getTypeLabel(investment)}
                      </Badge>
                      <Badge variant="secondary">{getMarketLabel(investment)}</Badge>
                      {fcnStatus && investment.type === 'structured' && (
                        <Badge className={fcnStatus.bg}>
                          <span className={fcnStatus.color}>{fcnStatus.label}</span>
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold">{investment.name}</h3>
                    <p className="text-sm text-muted-foreground font-mono">
                      {investment.ticker || investment.isin || '—'}
                    </p>
                  </div>
                  
                  {/* Days Executed & Risk Badge for FCN */}
                  {isStructured && structuredInv && (
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div className="text-xs font-medium text-foreground text-right">
                        {calculateDaysExecuted(structuredInv).label}
                      </div>
                      {(() => {
                        const worstCushion = getWorstCushion(structuredInv);
                        const riskBadge = getRiskBadge(worstCushion);
                        return (
                          <Badge variant="outline" className={`${riskBadge.className} border`}>
                            {riskBadge.label}
                          </Badge>
                        );
                      })()}
                    </div>
                  )}
                </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">市值</p>
                  <p className="font-mono font-medium">
                    {formatCurrency(investment.currentValue, investment.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">ROI</p>
                  <p className={`font-mono font-medium ${investment.unrealizedPnLPercent >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {formatPercent(investment.unrealizedPnLPercent)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">未實現損益</p>
                  <p className={`font-mono font-medium ${investment.unrealizedPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {formatCurrency(investment.unrealizedPnL, investment.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">幣別</p>
                  <p className="font-medium">{investment.currency}</p>
                </div>
              </div>

              {/* FCN Cushion & KO Status Info */}
              {investment.type === 'structured' && structuredInv && (
                <div className="space-y-2 py-2 border-t">
                  <div className="flex items-center gap-2">
                    {structuredInv.cushion !== undefined && structuredInv.cushion < 15 && (
                      <AlertTriangle className={`h-4 w-4 ${
                        structuredInv.cushion < 5 ? 'text-loss' : 'text-warning'
                      }`} />
                    )}
                    <span className="text-xs text-muted-foreground">Worst-of Cushion: </span>
                    <span className={`text-sm font-mono font-semibold ${getCushionColor(getWorstCushion(structuredInv))}`}>
                      {formatCushion(getWorstCushion(structuredInv))}
                    </span>
                  </div>
                  
                  {/* KO Status */}
                  <div className="flex items-start gap-2 text-sm">
                    <span className="text-muted-foreground whitespace-nowrap">KO 狀態：</span>
                    <div className="flex flex-wrap gap-1.5">
                      {getKOStatus(structuredInv).tags.map((tag, idx) => (
                        <Badge 
                          key={idx}
                          variant="outline"
                          className={tag.className}
                        >
                          {tag.text}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* FCN Underlying Risk Summary */}
              {isStructured && underlyingCushions.length > 0 && (
                <div className="border-t pt-3 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs font-medium text-muted-foreground">標的風險摘要</span>
                      <span className="text-xs text-muted-foreground/70">
                        最後更新：{new Date(investment.lastUpdated).toLocaleString('zh-TW', { 
                          year: 'numeric', 
                          month: '2-digit', 
                          day: '2-digit', 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-6 px-2 text-xs"
                      onClick={() => setExpandedDetails(prev => ({
                        ...prev,
                        [investment.id]: !prev[investment.id]
                      }))}
                    >
                      {expandedDetails[investment.id] ? (
                        <>收合明細 <ChevronUp className="h-3 w-3 ml-1" /></>
                      ) : (
                        <>展開明細 <ChevronDown className="h-3 w-3 ml-1" /></>
                      )}
                    </Button>
                  </div>
                  
                  {/* Chips display */}
                  <div className="flex flex-wrap gap-2">
                    {underlyingCushions.map((cushion, idx) => (
                      <div
                        key={idx}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-muted text-xs"
                      >
                        <span className="font-medium">{cushion.ticker}:</span>
                        <span className={`font-mono font-semibold ${getCushionColor(cushion.cushionPercent)}`}>
                          {cushion.cushionPercent !== undefined && cushion.cushionPercent !== null && !isNaN(cushion.cushionPercent) ? `${cushion.cushionPercent >= 0 ? '+' : ''}${cushion.cushionPercent.toFixed(1)}%` : '--'}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Expanded Detail Table */}
                  {expandedDetails[investment.id] && (
                    <div className="overflow-x-auto mt-3">
                      <table className="w-full text-xs border-collapse">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-2 px-2 font-medium text-muted-foreground">標的</th>
                            {underlyingCushions.map((cushion, idx) => (
                              <th key={idx} className="text-right py-2 px-2 font-medium">
                                {cushion.ticker}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="border-b">
                            <td className="py-2 px-2 text-muted-foreground">距離 KI 緩衝 (USD)</td>
                            {underlyingCushions.map((cushion, idx) => (
                              <td key={idx} className={`text-right py-2 px-2 font-mono ${getCushionColor(cushion.cushionPercent)}`}>
                                {cushion.cushionUSD >= 0 ? '+' : ''}{formatAmount(cushion.cushionUSD, 2)}
                              </td>
                            ))}
                          </tr>
                          <tr>
                            <td className="py-2 px-2 text-muted-foreground">距離 KI 緩衝 (%)</td>
                            {underlyingCushions.map((cushion, idx) => (
                              <td key={idx} className={`text-right py-2 px-2 font-mono font-semibold ${getCushionColor(cushion.cushionPercent)}`}>
                                {cushion.cushionPercent !== undefined && cushion.cushionPercent !== null && !isNaN(cushion.cushionPercent) ? `${cushion.cushionPercent >= 0 ? '+' : ''}${cushion.cushionPercent.toFixed(1)}%` : '--'}
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t">
                <Badge variant={getStatusVariant(investment.status)}>
                  {getStatusLabel(investment.status)}
                </Badge>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails(investment)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    詳情
                  </Button>
                  {onEdit && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(investment)}
                    >
                      <Pencil className="h-4 w-4 mr-1" />
                      編輯
                    </Button>
                  )}
                  {onDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>確認刪除</AlertDialogTitle>
                          <AlertDialogDescription>
                            確定要刪除「{investment.name}」嗎？此動作無法復原。
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>取消</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(investment)}>
                            刪除
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
                </div>
              </div>
            </Card>
            );
          })}

        {/* 分隔線：已結束 */}
        {completedInvestments.length > 0 && (
          <div className="flex items-center gap-3 py-2">
            <div className="flex-1 h-px bg-border" />
            <span className="text-sm text-muted-foreground font-medium">
              已結束（{completedInvestments.length} 筆）
            </span>
            <div className="flex-1 h-px bg-border" />
          </div>
        )}

        {/* 已結束的投資 - 灰階淡化 */}
        {completedInvestments.map((investment) => {
          const fcnStatus = getFCNStatus(investment);
          const isStructured = investment.type === 'structured';
          const structuredInv = isStructured ? (investment as StructuredInvestment) : null;
          const underlyingCushions = structuredInv ? calculateUnderlyingCushion(structuredInv) : [];
          
          return (
            <Card key={investment.id} className="p-4 opacity-50 bg-muted/20 border-dashed">
              <div className="space-y-3">
                {/* Title Row with Days Executed */}
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge 
                        variant="outline" 
                        style={getTypeBadgeStyle(
                          investment.type, 
                          investment.type === 'structured' ? (investment as StructuredInvestment).productType : undefined
                        )}
                      >
                        {getTypeLabel(investment)}
                      </Badge>
                      <Badge variant="secondary">{getMarketLabel(investment)}</Badge>
                      {fcnStatus && investment.type === 'structured' && (
                        <Badge className={fcnStatus.bg}>
                          <span className={fcnStatus.color}>{fcnStatus.label}</span>
                        </Badge>
                      )}
                    </div>
                    <h3 className="font-semibold">{investment.name}</h3>
                    <p className="text-sm text-muted-foreground font-mono">
                      {investment.ticker || investment.isin || '—'}
                    </p>
                  </div>
                  
                  {/* Days Executed & Risk Badge for FCN */}
                  {isStructured && structuredInv && (
                    <div className="flex flex-col items-end gap-1.5 shrink-0">
                      <div className="text-xs font-medium text-foreground text-right">
                        {calculateDaysExecuted(structuredInv).label}
                      </div>
                      {(() => {
                        const worstCushion = getWorstCushion(structuredInv);
                        const riskBadge = getRiskBadge(worstCushion);
                        return (
                          <Badge variant="outline" className={`${riskBadge.className} border`}>
                            {riskBadge.label}
                          </Badge>
                        );
                      })()}
                    </div>
                  )}
                </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-muted-foreground">市值</p>
                  <p className="font-mono font-medium">
                    {formatCurrency(investment.currentValue, investment.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">ROI</p>
                  <p className={`font-mono font-medium ${investment.unrealizedPnLPercent >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {formatPercent(investment.unrealizedPnLPercent)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">未實現損益</p>
                  <p className={`font-mono font-medium ${investment.unrealizedPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
                    {formatCurrency(investment.unrealizedPnL, investment.currency)}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground">幣別</p>
                  <p className="font-medium">{investment.currency}</p>
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t">
                <Badge variant={getStatusVariant(investment.status)}>
                  {getStatusLabel(investment.status)}
                </Badge>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => onViewDetails(investment)}
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    詳情
                  </Button>
                  {onEdit && (
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onEdit(investment)}
                    >
                      <Pencil className="h-4 w-4 mr-1" />
                      編輯
                    </Button>
                  )}
                  {onDelete && (
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="outline"
                          size="sm"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>確認刪除</AlertDialogTitle>
                          <AlertDialogDescription>
                            確定要刪除「{investment.name}」嗎？此動作無法復原。
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>取消</AlertDialogCancel>
                          <AlertDialogAction onClick={() => onDelete(investment)}>
                            刪除
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </div>
            </div>
          </Card>
          );
        })}
      </div>
    </>
  );
};
