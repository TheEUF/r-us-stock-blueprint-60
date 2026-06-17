import { useState, useEffect, MutableRefObject } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { MarketRegion, BondType, MARKET_LABELS, BOND_TYPE_LABELS } from '@/types/investment';
import { lookupISIN, mapCountryToMarket, mapBondType } from '@/services/isinLookupService';
import { Search, Loader2 } from 'lucide-react';
import { toast } from 'sonner';

interface StockBondFormProps {
  type: 'stock' | 'bond';
  initialData?: {
    name?: string;
    ticker?: string;
    isin?: string;
    market?: MarketRegion;
    bondType?: BondType;
    currency?: string;
    entryDate?: string;
    shares?: string;
    avgCost?: string;
    currentPrice?: string;
    faceValue?: string;
    purchasePrice?: string;
    couponRate?: string;
    couponFrequency?: string;
    maturityDate?: string;
    issueDate?: string;
    issuer?: string;
    rating?: string;
    institution?: string;
    institutionUnit?: string;
    salesPerson?: string;
    rmName?: string;
    notes?: string;
    // New bond fields
    industry?: string;
    ratingSpGroup?: string;
    ratingMoodys?: string;
    ratingFitch?: string;
    issuerDescription?: string;
    bidPrice?: string;
    askPrice?: string;
    ytm?: string;
    accruedInterest?: string;
    outstandingAmount?: string;
    minInvestment?: string;
    minIncrement?: string;
    couponType?: string;
    nextCouponDate?: string;
    maturityType?: string;
    seniority?: string;
    defaultProbability1Y?: string;
    tlacMrel?: string;
  };
  isEditMode?: boolean;
  onValidate?: MutableRefObject<(() => { isValid: boolean; errors: string[] }) | null>;
  onGetFormData?: MutableRefObject<(() => any) | null>;
}

export const StockBondForm = ({ type, initialData, isEditMode, onValidate, onGetFormData }: StockBondFormProps) => {
  const [market, setMarket] = useState<MarketRegion>(initialData?.market || 'US');
  const [bondType, setBondType] = useState<BondType>(initialData?.bondType || 'corporate');
  const [isLoading, setIsLoading] = useState(false);
  const [lookupError, setLookupError] = useState('');
  
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    ticker: initialData?.ticker || '',
    isin: initialData?.isin || '',
    currency: initialData?.currency || 'USD',
    entryDate: initialData?.entryDate || '',
    shares: initialData?.shares || '',
    avgCost: initialData?.avgCost || '',
    currentPrice: initialData?.currentPrice || '',
    faceValue: initialData?.faceValue || '',
    purchasePrice: initialData?.purchasePrice || '',
    couponRate: initialData?.couponRate || '',
    couponFrequency: initialData?.couponFrequency || '半年',
    maturityDate: initialData?.maturityDate || '',
    issueDate: initialData?.issueDate || '',
    issuer: initialData?.issuer || '',
    rating: initialData?.rating || '',
    institution: initialData?.institution || '',
    institutionUnit: initialData?.institutionUnit || '',
    salesPerson: initialData?.salesPerson || '',
    rmName: initialData?.rmName || '',
    notes: initialData?.notes || '',
    // New bond fields
    industry: initialData?.industry || '',
    ratingSpGroup: initialData?.ratingSpGroup || '',
    ratingMoodys: initialData?.ratingMoodys || '',
    ratingFitch: initialData?.ratingFitch || '',
    issuerDescription: initialData?.issuerDescription || '',
    bidPrice: initialData?.bidPrice || '',
    askPrice: initialData?.askPrice || '',
    ytm: initialData?.ytm || '',
    accruedInterest: initialData?.accruedInterest || '',
    outstandingAmount: initialData?.outstandingAmount || '',
    minInvestment: initialData?.minInvestment || '',
    minIncrement: initialData?.minIncrement || '',
    couponType: initialData?.couponType || 'fixed',
    nextCouponDate: initialData?.nextCouponDate || '',
    maturityType: initialData?.maturityType || '',
    seniority: initialData?.seniority || '',
    defaultProbability1Y: initialData?.defaultProbability1Y || '',
    tlacMrel: initialData?.tlacMrel || '',
  });

  useEffect(() => {
    if (initialData) {
      setFormData(prev => ({
        ...prev,
        name: initialData.name || '',
        ticker: initialData.ticker || '',
        isin: initialData.isin || '',
        currency: initialData.currency || 'USD',
        entryDate: initialData.entryDate || '',
        shares: initialData.shares || '',
        avgCost: initialData.avgCost || '',
        currentPrice: initialData.currentPrice || '',
        faceValue: initialData.faceValue || '',
        purchasePrice: initialData.purchasePrice || '',
        couponRate: initialData.couponRate || '',
        couponFrequency: initialData.couponFrequency || '半年',
        maturityDate: initialData.maturityDate || '',
        issueDate: initialData.issueDate || '',
        issuer: initialData.issuer || '',
        rating: initialData.rating || '',
        institution: initialData.institution || '',
        institutionUnit: initialData.institutionUnit || '',
        salesPerson: initialData.salesPerson || '',
        rmName: initialData.rmName || '',
        notes: initialData.notes || '',
        industry: initialData.industry || '',
        ratingSpGroup: initialData.ratingSpGroup || '',
        ratingMoodys: initialData.ratingMoodys || '',
        ratingFitch: initialData.ratingFitch || '',
        issuerDescription: initialData.issuerDescription || '',
        bidPrice: initialData.bidPrice || '',
        askPrice: initialData.askPrice || '',
        ytm: initialData.ytm || '',
        accruedInterest: initialData.accruedInterest || '',
        outstandingAmount: initialData.outstandingAmount || '',
        minInvestment: initialData.minInvestment || '',
        minIncrement: initialData.minIncrement || '',
        couponType: initialData.couponType || 'fixed',
        nextCouponDate: initialData.nextCouponDate || '',
        maturityType: initialData.maturityType || '',
        seniority: initialData.seniority || '',
        defaultProbability1Y: initialData.defaultProbability1Y || '',
        tlacMrel: initialData.tlacMrel || '',
      }));
      if (initialData.market) setMarket(initialData.market);
      if (initialData.bondType) setBondType(initialData.bondType);
    }
  }, [initialData]);

  // Validation and form data export
  useEffect(() => {
    if (onValidate) {
      onValidate.current = () => {
        const errors: string[] = [];
        
        if (type === 'bond') {
          if (!formData.isin) errors.push('ISIN 為必填');
          if (!formData.name) errors.push('商品名稱 為必填');
          if (!formData.currency) errors.push('幣別 為必填');
          if (!formData.faceValue) errors.push('面額 為必填');
          if (!formData.couponRate) errors.push('票面利率 為必填');
          if (!formData.maturityDate) errors.push('到期日 為必填');
        } else {
          if (!formData.ticker) errors.push('股票代碼 為必填');
          if (!formData.name) errors.push('商品名稱 為必填');
          if (!formData.shares) errors.push('持有股數 為必填');
        }
        
        return { isValid: errors.length === 0, errors };
      };
    }
    
    if (onGetFormData) {
      onGetFormData.current = () => ({
        ...formData,
        market,
        bondType: type === 'bond' ? bondType : undefined,
      });
    }
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleISINLookup = async () => {
    if (!formData.isin) {
      setLookupError('請輸入 ISIN');
      return;
    }
    
    setIsLoading(true);
    setLookupError('');
    
    try {
      const result = await lookupISIN(formData.isin);
      
      if (result) {
        // Auto-fill all fields from API response
        setFormData(prev => ({
          ...prev,
          name: result.name,
          issuer: result.issuer,
          currency: result.currency,
          industry: result.industry || '',
          ratingSpGroup: result.ratingSpGroup || '',
          ratingMoodys: result.ratingMoodys || '',
          ratingFitch: result.ratingFitch || '',
          issuerDescription: result.issuerDescription || '',
          bidPrice: result.bidPrice?.toString() || '',
          askPrice: result.askPrice?.toString() || '',
          ytm: result.ytm?.toString() || '',
          accruedInterest: result.accruedInterest?.toString() || '',
          outstandingAmount: result.outstandingAmount?.toString() || '',
          minInvestment: result.minInvestment?.toString() || '',
          minIncrement: result.minIncrement?.toString() || '',
          couponRate: result.couponRate.toString(),
          couponType: result.couponType,
          couponFrequency: result.couponFrequency,
          nextCouponDate: result.nextCouponDate || '',
          issueDate: result.issueDate,
          maturityDate: result.maturityDate,
          maturityType: result.maturityType || '',
          seniority: result.seniority || '',
          defaultProbability1Y: result.defaultProbability1Y?.toString() || '',
          tlacMrel: result.tlacMrel || '',
        }));
        
        // Set market and bond type
        setMarket(mapCountryToMarket(result.country) as MarketRegion);
        if (result.bondType) {
          setBondType(mapBondType(result.bondType) as BondType);
        }
        
        toast.success('已自動帶入債券資料');
      } else {
        setLookupError('查無此 ISIN，請確認輸入是否正確或手動填寫資料');
      }
    } catch (error) {
      setLookupError('查詢失敗，請稍後再試');
    } finally {
      setIsLoading(false);
    }
  };

  const markets: MarketRegion[] = ['TW', 'HK', 'US', 'CN', 'JP'];

  return (
    <div className="space-y-6 max-h-[70vh] overflow-y-auto px-1">
      {/* 基本資料 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">基本資料</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* ISIN with lookup button for bonds */}
          <div className="space-y-2">
            <Label htmlFor="ticker">{type === 'stock' ? '股票代碼' : 'ISIN'} *</Label>
            {type === 'bond' ? (
              <div className="flex gap-2">
                <Input 
                  id="isin" 
                  placeholder="TW000B995133" 
                  value={formData.isin}
                  onChange={(e) => updateField('isin', e.target.value)}
                  className="flex-1"
                />
                <Button 
                  type="button"
                  variant="outline"
                  onClick={handleISINLookup}
                  disabled={!formData.isin || isLoading}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-1" />
                      查詢
                    </>
                  )}
                </Button>
              </div>
            ) : (
              <Input 
                id="ticker" 
                placeholder="NVDA" 
                value={formData.ticker}
                onChange={(e) => updateField('ticker', e.target.value)}
              />
            )}
            {lookupError && (
              <p className="text-sm text-destructive">{lookupError}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="name">商品名稱 *</Label>
            <Input 
              id="name" 
              placeholder={type === 'stock' ? 'NVIDIA Corporation' : 'Apple Inc. 2.8% 2051'} 
              value={formData.name}
              onChange={(e) => updateField('name', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="market">國家／市場 *</Label>
            <Select value={market} onValueChange={(v) => setMarket(v as MarketRegion)}>
              <SelectTrigger id="market">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {markets.map((m) => (
                  <SelectItem key={m} value={m}>
                    {MARKET_LABELS[m].zh} ({MARKET_LABELS[m].en})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {type === 'bond' && (
            <div className="space-y-2">
              <Label htmlFor="bondType">債券種類 *</Label>
              <Select value={bondType} onValueChange={(v) => setBondType(v as BondType)}>
                <SelectTrigger id="bondType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {(Object.keys(BOND_TYPE_LABELS) as BondType[]).map((bt) => (
                    <SelectItem key={bt} value={bt}>
                      {BOND_TYPE_LABELS[bt].zh} ({BOND_TYPE_LABELS[bt].en})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="currency">幣別 *</Label>
            <Select value={formData.currency} onValueChange={(v) => updateField('currency', v)}>
              <SelectTrigger id="currency">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="TWD">TWD</SelectItem>
                <SelectItem value="HKD">HKD</SelectItem>
                <SelectItem value="CNY">CNY</SelectItem>
                <SelectItem value="JPY">JPY</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="entryDate">買入日期 *</Label>
            <Input 
              id="entryDate" 
              type="date" 
              value={formData.entryDate}
              onChange={(e) => updateField('entryDate', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 信用 & 發行人資訊 - Bond only */}
      {type === 'bond' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">信用 & 發行人資訊</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="issuer">發行人</Label>
                <Input 
                  id="issuer" 
                  placeholder="Apple Inc." 
                  value={formData.issuer}
                  onChange={(e) => updateField('issuer', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="industry">產業別</Label>
                <Input 
                  id="industry" 
                  placeholder="科技硬體與設備" 
                  value={formData.industry}
                  onChange={(e) => updateField('industry', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ratingSpGroup">S&P 評級</Label>
                <Input 
                  id="ratingSpGroup" 
                  placeholder="AA+" 
                  value={formData.ratingSpGroup}
                  onChange={(e) => updateField('ratingSpGroup', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ratingMoodys">Moody's 評級</Label>
                <Input 
                  id="ratingMoodys" 
                  placeholder="Aaa" 
                  value={formData.ratingMoodys}
                  onChange={(e) => updateField('ratingMoodys', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="ratingFitch">Fitch 評級</Label>
                <Input 
                  id="ratingFitch" 
                  placeholder="AA+" 
                  value={formData.ratingFitch}
                  onChange={(e) => updateField('ratingFitch', e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="issuerDescription">發行者簡介</Label>
              <Textarea 
                id="issuerDescription" 
                placeholder="發行人公司簡介..." 
                rows={2}
                value={formData.issuerDescription}
                onChange={(e) => updateField('issuerDescription', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* 交易資訊 - Bond only */}
      {type === 'bond' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">交易資訊</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bidPrice">Bid Price</Label>
              <Input 
                id="bidPrice" 
                type="number" 
                step="0.01" 
                placeholder="99.89" 
                value={formData.bidPrice}
                onChange={(e) => updateField('bidPrice', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="askPrice">Ask Price</Label>
              <Input 
                id="askPrice" 
                type="number" 
                step="0.01" 
                placeholder="100.21" 
                value={formData.askPrice}
                onChange={(e) => updateField('askPrice', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="ytm">YTM (%)</Label>
              <Input 
                id="ytm" 
                type="number" 
                step="0.01" 
                placeholder="3.67" 
                value={formData.ytm}
                onChange={(e) => updateField('ytm', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="accruedInterest">前手息 (Accrued Interest)</Label>
              <Input 
                id="accruedInterest" 
                type="number" 
                step="0.01" 
                placeholder="9969.44" 
                value={formData.accruedInterest}
                onChange={(e) => updateField('accruedInterest', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="outstandingAmount">未償額 (Outstanding)</Label>
              <Input 
                id="outstandingAmount" 
                type="number" 
                placeholder="10700000000" 
                value={formData.outstandingAmount}
                onChange={(e) => updateField('outstandingAmount', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="minInvestment">最小承作金額</Label>
              <Input 
                id="minInvestment" 
                type="number" 
                placeholder="1000000" 
                value={formData.minInvestment}
                onChange={(e) => updateField('minInvestment', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="minIncrement">最小累加金額</Label>
              <Input 
                id="minIncrement" 
                type="number" 
                placeholder="1000000" 
                value={formData.minIncrement}
                onChange={(e) => updateField('minIncrement', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* 票息 & 配息資訊 - Bond only */}
      {type === 'bond' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">票息 & 配息資訊</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="couponRate">票面利率 (%)</Label>
              <Input 
                id="couponRate" 
                type="number" 
                step="0.01" 
                placeholder="3.70" 
                value={formData.couponRate}
                onChange={(e) => updateField('couponRate', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="couponType">票息類型</Label>
              <Select value={formData.couponType} onValueChange={(v) => updateField('couponType', v)}>
                <SelectTrigger id="couponType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="fixed">固定</SelectItem>
                  <SelectItem value="floating">浮動</SelectItem>
                  <SelectItem value="zero">零息</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="couponFrequency">配息頻率</Label>
              <Select value={formData.couponFrequency} onValueChange={(v) => updateField('couponFrequency', v)}>
                <SelectTrigger id="couponFrequency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="每月">每月</SelectItem>
                  <SelectItem value="每季">每季</SelectItem>
                  <SelectItem value="半年">半年</SelectItem>
                  <SelectItem value="每年">每年</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="nextCouponDate">下一配息日</Label>
              <Input 
                id="nextCouponDate" 
                type="date" 
                value={formData.nextCouponDate}
                onChange={(e) => updateField('nextCouponDate', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* 存續 & 到期資訊 - Bond only */}
      {type === 'bond' && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">存續 & 到期資訊</CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="issueDate">發行日</Label>
              <Input 
                id="issueDate" 
                type="date" 
                value={formData.issueDate}
                onChange={(e) => updateField('issueDate', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maturityDate">到期日</Label>
              <Input 
                id="maturityDate" 
                type="date" 
                value={formData.maturityDate}
                onChange={(e) => updateField('maturityDate', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maturityType">到期類型</Label>
              <Select value={formData.maturityType} onValueChange={(v) => updateField('maturityType', v)}>
                <SelectTrigger id="maturityType">
                  <SelectValue placeholder="選擇到期類型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="到期償還">到期償還</SelectItem>
                  <SelectItem value="提前贖回">提前贖回</SelectItem>
                  <SelectItem value="可轉換">可轉換</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="seniority">償還順位</Label>
              <Select value={formData.seniority} onValueChange={(v) => updateField('seniority', v)}>
                <SelectTrigger id="seniority">
                  <SelectValue placeholder="選擇償還順位" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="senior">優先 (Senior)</SelectItem>
                  <SelectItem value="subordinated">次順位 (Subordinated)</SelectItem>
                  <SelectItem value="junior">初級 (Junior)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="defaultProbability1Y">一年違約機率 (%)</Label>
              <Input 
                id="defaultProbability1Y" 
                type="number" 
                step="0.0001" 
                placeholder="0.0000" 
                value={formData.defaultProbability1Y}
                onChange={(e) => updateField('defaultProbability1Y', e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tlacMrel">TLAC/MREL</Label>
              <Input 
                id="tlacMrel" 
                placeholder="不適用" 
                value={formData.tlacMrel}
                onChange={(e) => updateField('tlacMrel', e.target.value)}
              />
            </div>
          </CardContent>
        </Card>
      )}

      {/* 投資資料 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">投資資料</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {type === 'stock' ? (
            <>
              <div className="space-y-2">
                <Label htmlFor="shares">持有股數 *</Label>
                <Input 
                  id="shares" 
                  type="number" 
                  placeholder="500" 
                  value={formData.shares}
                  onChange={(e) => updateField('shares', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="avgCost">平均成本 *</Label>
                <Input 
                  id="avgCost" 
                  type="number" 
                  step="0.01" 
                  placeholder="440.00" 
                  value={formData.avgCost}
                  onChange={(e) => updateField('avgCost', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="currentPrice">目前股價</Label>
                <Input 
                  id="currentPrice" 
                  type="number" 
                  step="0.01" 
                  placeholder="495.50" 
                  value={formData.currentPrice}
                  onChange={(e) => updateField('currentPrice', e.target.value)}
                />
              </div>
            </>
          ) : (
            <>
              <div className="space-y-2">
                <Label htmlFor="faceValue">面額 *</Label>
                <Input 
                  id="faceValue" 
                  type="number" 
                  placeholder="200000" 
                  value={formData.faceValue}
                  onChange={(e) => updateField('faceValue', e.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="purchasePrice">買入價格 *</Label>
                <Input 
                  id="purchasePrice" 
                  type="number" 
                  step="0.01" 
                  placeholder="99.25" 
                  value={formData.purchasePrice}
                  onChange={(e) => updateField('purchasePrice', e.target.value)}
                />
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* 交易通路 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">交易通路</CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="institution">金融機構 *</Label>
            <Input 
              id="institution" 
              placeholder="Interactive Brokers" 
              value={formData.institution}
              onChange={(e) => updateField('institution', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="institutionUnit">單位／分行</Label>
            <Input 
              id="institutionUnit" 
              placeholder="IBKR Global Trading" 
              value={formData.institutionUnit}
              onChange={(e) => updateField('institutionUnit', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="salesPerson">業務名稱</Label>
            <Input 
              id="salesPerson" 
              placeholder="Michael Chen" 
              value={formData.salesPerson}
              onChange={(e) => updateField('salesPerson', e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="rmName">理專名稱</Label>
            <Input 
              id="rmName" 
              placeholder="Jessica Lin" 
              value={formData.rmName}
              onChange={(e) => updateField('rmName', e.target.value)}
            />
          </div>
        </CardContent>
      </Card>

      {/* 備註 */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">備註</CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea 
            id="notes" 
            placeholder="輸入備註..." 
            rows={3} 
            value={formData.notes}
            onChange={(e) => updateField('notes', e.target.value)}
          />
        </CardContent>
      </Card>
    </div>
  );
};
