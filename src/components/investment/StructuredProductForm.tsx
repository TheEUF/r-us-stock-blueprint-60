import { useState, useEffect, useRef, useCallback } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Combobox, ComboboxOption } from '@/components/ui/combobox';
import { Plus, X, RefreshCw } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Underlying {
  ticker: string;
  name: string;
  fixingPrice: string;
  priceSourceMode: 'auto' | 'manual';
  pricingDate: string;
  pricingSession: 'open' | 'close';
  systemPrice: string;
  officialContractPrice: string;
  priceDiff: string;
}

interface FormErrors {
  [key: string]: string;
}

interface FormWarnings {
  [key: string]: string;
}

interface InitialUnderlyingData {
  ticker: string;
  name: string;
  fixingPrice: string;
  priceSourceMode: 'auto' | 'manual';
  pricingDate: string;
  pricingSession: 'open' | 'close';
  systemPrice: string;
  officialContractPrice: string;
  priceDiff: string;
}

interface InitialFormData {
  productName?: string;
  productType?: string;
  currency?: string;
  issuer?: string;
  tenor?: string;
  nominalAmount?: string;
  couponPA?: string;
  strike?: string;
  koLevel?: string;
  kiLevel?: string;
  observationFrequency?: string;
  knockInType?: string;
  issuerUnit?: string;
  structurerName?: string;
  salesPerson?: string;
  notes?: string;
  tradeDate?: string;
  effectiveDate?: string;
  nonCallPeriod?: string;
  initialFixingDate?: string;
  underlyings?: InitialUnderlyingData[];
}

interface StructuredProductFormProps {
  onFormChange: (data: any) => void;
  onValidate?: React.MutableRefObject<(() => { isValid: boolean; errors: string[] }) | null>;
  onGetFormData?: React.MutableRefObject<(() => any) | null>;
  initialData?: InitialFormData;
  isEditMode?: boolean;
}

export const StructuredProductForm = ({ onFormChange, onValidate, onGetFormData, initialData, isEditMode }: StructuredProductFormProps) => {
  // Expanded stock pool (可以從股票庫存或代碼清單取得)
  const stockOptions: ComboboxOption[] = [
    // US Tech Giants
    { value: 'NVDA', label: 'NVDA - NVIDIA Corporation' },
    { value: 'TSLA', label: 'TSLA - Tesla Inc' },
    { value: 'AMD', label: 'AMD - Advanced Micro Devices' },
    { value: 'MU', label: 'MU - Micron Technology' },
    { value: 'GOOG', label: 'GOOG - Alphabet Inc (Class C)' },
    { value: 'GOOGL', label: 'GOOGL - Alphabet Inc (Class A)' },
    { value: 'AAPL', label: 'AAPL - Apple Inc' },
    { value: 'MSFT', label: 'MSFT - Microsoft Corporation' },
    { value: 'AMZN', label: 'AMZN - Amazon.com Inc' },
    { value: 'META', label: 'META - Meta Platforms Inc' },
    { value: 'AVGO', label: 'AVGO - Broadcom Inc' },
    { value: 'NFLX', label: 'NFLX - Netflix Inc' },
    { value: 'QCOM', label: 'QCOM - QUALCOMM Inc' },
    { value: 'PYPL', label: 'PYPL - PayPal Holdings Inc' },
    // ETFs
    { value: 'SPY', label: 'SPY - SPDR S&P 500 ETF' },
    { value: 'QQQ', label: 'QQQ - Invesco QQQ Trust' },
    { value: 'DIA', label: 'DIA - SPDR Dow Jones Industrial Average ETF' },
    // Taiwan Stocks
    { value: '2330.TW', label: '2330.TW - 台積電 TSMC' },
    { value: '2317.TW', label: '2317.TW - 鴻海 Hon Hai' },
    { value: '2303.TW', label: '2303.TW - 聯電 UMC' },
    { value: '0050.TW', label: '0050.TW - 元大台灣50' },
    { value: '0056.TW', label: '0056.TW - 元大高股息' },
    { value: '2454.TW', label: '2454.TW - 聯發科 MediaTek' },
    { value: '2881.TW', label: '2881.TW - 富邦金 Fubon' },
    { value: '2882.TW', label: '2882.TW - 國泰金 Cathay' },
    // Hong Kong / China
    { value: '0700.HK', label: '0700.HK - 騰訊 Tencent' },
    { value: '9988.HK', label: '9988.HK - 阿里巴巴 Alibaba' },
    { value: 'BABA', label: 'BABA - Alibaba Group' },
    { value: 'JD', label: 'JD - JD.com Inc' },
  ];

  const koLevelOptions = [
    { value: '999', label: '無 KO (999%)' },
    { value: '100', label: '100%' },
    { value: '105', label: '105%' },
    { value: '110', label: '110%' },
    { value: '115', label: '115%' },
    { value: '120', label: '120%' },
  ];

  const issuerOptions: ComboboxOption[] = [
    // 瑞士銀行
    { value: "UBS AG", label: "UBS AG" },
    { value: "Credit Suisse AG", label: "Credit Suisse AG" },
    // 美國投資銀行
    { value: "Goldman Sachs", label: "Goldman Sachs" },
    { value: "J.P. Morgan", label: "J.P. Morgan" },
    { value: "Morgan Stanley", label: "Morgan Stanley" },
    { value: "Citigroup", label: "Citigroup" },
    { value: "Bank of America", label: "Bank of America" },
    // 歐洲銀行
    { value: "Barclays", label: "Barclays" },
    { value: "BNP Paribas", label: "BNP Paribas" },
    { value: "Deutsche Bank", label: "Deutsche Bank" },
    { value: "Société Générale", label: "Société Générale" },
    { value: "HSBC", label: "HSBC" },
    // 亞洲銀行
    { value: "Nomura", label: "Nomura (野村證券)" },
    { value: "Daiwa Securities", label: "Daiwa Securities (大和證券)" },
    { value: "Bank of China", label: "Bank of China (中國銀行)" },
    { value: "ICBC", label: "ICBC (中國工商銀行)" },
    // 台灣券商
    { value: "元大證券", label: "元大證券" },
    { value: "凱基證券", label: "凱基證券" },
    { value: "富邦證券", label: "富邦證券" },
    { value: "玉山證券", label: "玉山證券" },
    { value: "國泰證券", label: "國泰證券" },
    { value: "中信證券", label: "中信證券" },
    { value: "永豐金證券", label: "永豐金證券" },
    { value: "台新證券", label: "台新證券" },
  ];

  const getStockName = (ticker: string): string => {
    const stock = stockOptions.find(s => s.value === ticker);
    if (!stock) return '';
    const parts = stock.label.split(' - ');
    return parts.length > 1 ? parts[1] : ticker;
  };

  const defaultUnderlying: Underlying = { 
    ticker: '', 
    name: '', 
    fixingPrice: '',
    priceSourceMode: 'auto' as 'auto',
    pricingDate: '',
    pricingSession: 'close' as 'close',
    systemPrice: '',
    officialContractPrice: '',
    priceDiff: ''
  };

  const [underlyings, setUnderlyings] = useState<Underlying[]>(
    initialData?.underlyings?.length 
      ? initialData.underlyings.map(u => ({
          ticker: u.ticker || '',
          name: u.name || '',
          fixingPrice: u.fixingPrice || '',
          priceSourceMode: u.priceSourceMode || 'auto',
          pricingDate: u.pricingDate || '',
          pricingSession: u.pricingSession || 'close',
          systemPrice: u.systemPrice || '',
          officialContractPrice: u.officialContractPrice || '',
          priceDiff: u.priceDiff || ''
        }))
      : [defaultUnderlying]
  );

  const [formData, setFormData] = useState({
    productName: initialData?.productName || '',
    productType: initialData?.productType || 'FCN',
    currency: initialData?.currency || '',
    issuer: initialData?.issuer || '',
    tenor: initialData?.tenor || '',
    nominalAmount: initialData?.nominalAmount || '',
    couponPA: initialData?.couponPA || '',
    strike: initialData?.strike || '',
    koLevel: initialData?.koLevel || '',
    kiLevel: initialData?.kiLevel || '',
    observationFrequency: initialData?.observationFrequency || '',
    knockInType: initialData?.knockInType || 'European',
    issuerUnit: initialData?.issuerUnit || '',
    structurerName: initialData?.structurerName || '',
    salesPerson: initialData?.salesPerson || '',
    notes: initialData?.notes || '',
    tradeDate: initialData?.tradeDate || '',
    effectiveDate: initialData?.effectiveDate || '',
    nonCallPeriod: initialData?.nonCallPeriod || '1',
    initialFixingDate: initialData?.initialFixingDate || ''
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [warnings, setWarnings] = useState<FormWarnings>({});
  const [effectiveDateOverridden, setEffectiveDateOverridden] = useState(false);
  const [initialFixingOverridden, setInitialFixingOverridden] = useState(false);

  const validateField = (field: string, value: any) => {
    const newErrors = { ...errors };
    const newWarnings = { ...warnings };
    
    // Date validations
    if (field === 'effectiveDate' && formData.tradeDate && value) {
      if (new Date(value) < new Date(formData.tradeDate)) {
        newErrors.effectiveDate = '起息日不得早於交易日，請確認 T+天數或重新輸入日期。';
      } else {
        delete newErrors.effectiveDate;
      }
    }
    
    if (field === 'initialFixingDate' && formData.effectiveDate && value) {
      if (new Date(value) < new Date(formData.effectiveDate)) {
        newErrors.initialFixingDate = '期初觀察日通常為起息日當天或之後，請確認條款。';
      } else {
        delete newErrors.initialFixingDate;
      }
    }
    
    // Numeric range warnings
    if (field === 'couponPA' && value) {
      const coupon = parseFloat(value);
      if (coupon > 40 || coupon < 1) {
        newWarnings.couponPA = '此 Coupon 偏離一般市場範圍（1%-40%），請確認是否正確。';
      } else {
        delete newWarnings.couponPA;
      }
    }
    
    if (field === 'strike' && value) {
      const strike = parseFloat(value);
      if (strike < 50 || strike > 120) {
        newWarnings.strike = 'Strike 通常在 70%～100%，請確認條款。';
      } else {
        delete newWarnings.strike;
      }
    }
    
    if (field === 'koLevel' && value) {
      const ko = parseFloat(value);
      if (ko < 999 && ko < 100) {
        newWarnings.koLevel = 'Autocall KO 通常 ≥100%，請確認條款。';
      } else {
        delete newWarnings.koLevel;
      }
    }
    
    if (field === 'kiLevel' && value) {
      const ki = parseFloat(value);
      if (ki < 40 || ki > 90) {
        newWarnings.kiLevel = 'EKI/KI 通常在 40%～90% 範圍，請確認。';
      } else {
        delete newWarnings.kiLevel;
      }
    }
    
    if (field === 'nominalAmount' && value) {
      const amount = parseFloat(value);
      if (amount <= 0) {
        newErrors.nominalAmount = '名目本金必須大於 0。';
      } else {
        delete newErrors.nominalAmount;
      }
    }
    
    setErrors(newErrors);
    setWarnings(newWarnings);
  };

  const updateFormData = (updates: Partial<typeof formData>) => {
    const newData = { ...formData, ...updates };
    setFormData(newData);
    
    // Validate changed fields
    Object.keys(updates).forEach(field => {
      validateField(field, updates[field as keyof typeof updates]);
    });
    
    onFormChange({ ...newData, underlyings });
  };

  const updateUnderlyings = (newUnderlyings: Underlying[]) => {
    setUnderlyings(newUnderlyings);
    onFormChange({ ...formData, underlyings: newUnderlyings });
  };

  const addUnderlying = () => {
    if (underlyings.length < 5) {
      const newUnderlying: Underlying = { 
        ticker: '', 
        name: '', 
        fixingPrice: '',
        priceSourceMode: 'auto' as 'auto',
        pricingDate: formData.initialFixingDate || formData.tradeDate || '',
        pricingSession: 'close' as 'close',
        systemPrice: '',
        officialContractPrice: '',
        priceDiff: ''
      };
      // Insert at the top of the list
      updateUnderlyings([newUnderlying, ...underlyings]);
      
      // Auto-scroll to top of underlyings section after a brief delay
      setTimeout(() => {
        const underlyingsSection = document.querySelector('[data-underlyings-section]');
        underlyingsSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    }
  };

  const removeUnderlying = (index: number) => {
    if (underlyings.length > 1) {
      updateUnderlyings(underlyings.filter((_, i) => i !== index));
    }
  };

  const updateUnderlying = (index: number, field: keyof Underlying, value: string) => {
    const newUnderlyings = [...underlyings];
    newUnderlyings[index] = { ...newUnderlyings[index], [field]: value };
    
    // Auto-fill name when ticker is selected
    if (field === 'ticker' && value) {
      const stockName = getStockName(value);
      if (stockName) {
        newUnderlyings[index].name = stockName;
      }
    }
    
    // Calculate price difference when official contract price or system price changes
    if (field === 'officialContractPrice' || field === 'systemPrice') {
      const official = parseFloat(newUnderlyings[index].officialContractPrice || '0');
      const system = parseFloat(newUnderlyings[index].systemPrice || '0');
      if (official && system) {
        const diff = official - system;
        const diffPercent = ((diff / system) * 100).toFixed(2);
        newUnderlyings[index].priceDiff = `${diff.toFixed(2)} (${diffPercent}%)`;
      }
    }
    
    // Auto-fill fixing price from system price when in auto mode
    if (field === 'systemPrice' && newUnderlyings[index].priceSourceMode === 'auto') {
      newUnderlyings[index].fixingPrice = value;
    }
    
    updateUnderlyings(newUnderlyings);
  };

  const refreshSystemPrice = (index: number) => {
    // Mock function to simulate fetching system price
    // In the future, this will call an actual API
    const mockPrice = (Math.random() * 500 + 100).toFixed(2);
    updateUnderlying(index, 'systemPrice', mockPrice);
  };

  const validateForm = useCallback((): { isValid: boolean; errors: string[] } => {
    const validationErrors: string[] = [];

    // Required fields
    if (!formData.productName.trim()) validationErrors.push('商品名稱為必填');
    if (!formData.currency) validationErrors.push('幣別為必填');
    if (!formData.issuer.trim()) validationErrors.push('Issuer 為必填');
    if (!formData.tenor) validationErrors.push('Tenor 為必填');
    if (!formData.nominalAmount) validationErrors.push('名目本金為必填');
    if (!formData.tradeDate) validationErrors.push('交易日為必填');
    if (!formData.effectiveDate) validationErrors.push('起息日為必填');
    if (!formData.initialFixingDate) validationErrors.push('期初觀察日為必填');
    if (!formData.couponPA) validationErrors.push('Coupon p.a. 為必填');
    if (!formData.strike) validationErrors.push('Strike Level 為必填');
    if (!formData.koLevel) validationErrors.push('KO Level 為必填');
    if (!formData.kiLevel) validationErrors.push('KI Level 為必填');
    if (!formData.observationFrequency) validationErrors.push('觀察頻率為必填');

    // At least one underlying with ticker and fixing price
    const validUnderlyings = underlyings.filter(u => u.ticker && u.fixingPrice);
    if (validUnderlyings.length === 0) {
      validationErrors.push('至少需要一檔底層標的（Ticker 與 Fixing Price）');
    }

    // Check for date errors
    if (Object.keys(errors).length > 0) {
      Object.entries(errors).forEach(([field, error]) => {
        validationErrors.push(error);
      });
    }

    return {
      isValid: validationErrors.length === 0,
      errors: validationErrors
    };
  }, [formData, underlyings, errors]);

  const getFormData = useCallback(() => ({
    ...formData,
    underlyings
  }), [formData, underlyings]);

  // Provide validation and data functions through props
  useEffect(() => {
    if (onValidate) {
      onValidate.current = validateForm;
    }
    if (onGetFormData) {
      onGetFormData.current = getFormData;
    }
  }, [validateForm, getFormData, onValidate, onGetFormData]);

  return (
    <div className="space-y-6">
      {/* Section A: Basic Info + Dates */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">基本資料</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2 col-span-2">
            <Label>商品名稱</Label>
            <Input 
              placeholder="例如：FCN - NVDA/TSLA/AMD 12M 26%"
              value={formData.productName}
              onChange={(e) => updateFormData({ productName: e.target.value })}
            />
            <p className="text-xs text-muted-foreground">可根據條件自動生成，或手動修改</p>
          </div>
          <div className="space-y-2">
            <Label>產品類型</Label>
            <Select value={formData.productType} onValueChange={(v) => updateFormData({ productType: v })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FCN">FCN</SelectItem>
                <SelectItem value="ELN">ELN</SelectItem>
                <SelectItem value="Autocall">Autocall</SelectItem>
                <SelectItem value="ReverseConvertible">Reverse Convertible (逆向可轉換債)</SelectItem>
                <SelectItem value="IndexLinked">Index-linked Note (指數連結型)</SelectItem>
                <SelectItem value="BulletNote">Bullet Note (子彈型)</SelectItem>
                <SelectItem value="Other">其他</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>幣別</Label>
            <Select value={formData.currency} onValueChange={(v) => updateFormData({ currency: v })}>
              <SelectTrigger>
                <SelectValue placeholder="選擇幣別" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USD">USD</SelectItem>
                <SelectItem value="TWD">TWD</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Issuer</Label>
            <Combobox
              options={issuerOptions}
              value={formData.issuer}
              onValueChange={(value) => updateFormData({ issuer: value })}
              placeholder="選擇或搜尋 Issuer..."
              searchPlaceholder="輸入關鍵字搜尋..."
              emptyText="找不到符合的發行商"
              className="w-full"
            />
          </div>
          <div className="space-y-2">
            <Label>Tenor (月)</Label>
            <Input 
              type="number" 
              placeholder="12"
              value={formData.tenor}
              onChange={(e) => updateFormData({ tenor: e.target.value })}
            />
          </div>
          <div className="space-y-2 col-span-2">
            <Label>名目本金 (Nominal Amount)</Label>
            <Input 
              type="number" 
              placeholder="500000"
              value={formData.nominalAmount}
              onChange={(e) => updateFormData({ nominalAmount: e.target.value })}
              className={errors.nominalAmount ? 'border-loss' : ''}
            />
            {errors.nominalAmount && (
              <p className="text-xs text-loss">{errors.nominalAmount}</p>
            )}
          </div>
          
          <div className="col-span-2 pt-4 border-t">
            <h4 className="text-sm font-medium text-foreground mb-3">重要日期</h4>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="space-y-2">
                <Label>交易日 (Trade Date)</Label>
                <Input 
                  type="date"
                  value={formData.tradeDate}
                  onChange={(e) => {
                    const newTradeDate = e.target.value;
                    // Auto-calculate effective date (T+7) and initial fixing if not overridden
                    if (newTradeDate && !effectiveDateOverridden) {
                      const tradeDate = new Date(newTradeDate);
                      const effectiveDate = new Date(tradeDate);
                      effectiveDate.setDate(effectiveDate.getDate() + 7);
                      const newEffectiveDate = effectiveDate.toISOString().split('T')[0];
                      
                      // Also calculate Initial Fixing (Effective Date + Non-call period)
                      if (!initialFixingOverridden) {
                        const nonCallMonths = parseInt(formData.nonCallPeriod || '1');
                        const initialFixing = new Date(effectiveDate);
                        initialFixing.setMonth(initialFixing.getMonth() + nonCallMonths);
                        const newInitialFixingDate = initialFixing.toISOString().split('T')[0];
                        
                        updateFormData({ 
                          tradeDate: newTradeDate,
                          effectiveDate: newEffectiveDate,
                          initialFixingDate: newInitialFixingDate
                        });
                        
                        // Sync all underlyings' pricing date
                        const updatedUnderlyings = underlyings.map(u => ({
                          ...u,
                          pricingDate: newInitialFixingDate
                        }));
                        updateUnderlyings(updatedUnderlyings);
                      } else {
                        updateFormData({ 
                          tradeDate: newTradeDate,
                          effectiveDate: newEffectiveDate
                        });
                      }
                    } else {
                      updateFormData({ tradeDate: newTradeDate });
                    }
                  }}
                />
              </div>
              <div className="space-y-2">
                <Label>起息日 (Effective Date)</Label>
                <Input 
                  type="date"
                  value={formData.effectiveDate}
                  onChange={(e) => {
                    const newEffectiveDate = e.target.value;
                    setEffectiveDateOverridden(true);
                    
                    // Auto-calculate initial fixing based on non-call period if not overridden
                    if (newEffectiveDate && !initialFixingOverridden) {
                      const effective = new Date(newEffectiveDate);
                      const nonCallMonths = parseInt(formData.nonCallPeriod || '0');
                      effective.setMonth(effective.getMonth() + nonCallMonths);
                      const newInitialFixingDate = effective.toISOString().split('T')[0];
                      updateFormData({ 
                        effectiveDate: newEffectiveDate,
                        initialFixingDate: newInitialFixingDate
                      });
                      
                      // Update all underlyings' pricing date
                      const updatedUnderlyings = underlyings.map(u => ({
                        ...u,
                        pricingDate: newInitialFixingDate
                      }));
                      updateUnderlyings(updatedUnderlyings);
                    } else {
                      updateFormData({ effectiveDate: newEffectiveDate });
                    }
                  }}
                  className={errors.effectiveDate ? 'border-loss' : ''}
                />
                {errors.effectiveDate && (
                  <p className="text-xs text-loss">{errors.effectiveDate}</p>
                )}
                {!effectiveDateOverridden && formData.tradeDate && (
                  <p className="text-xs text-muted-foreground">通常為 T+7</p>
                )}
              </div>
              <div className="space-y-2">
                <Label>Non-call period (Months)</Label>
                <Select 
                  value={formData.nonCallPeriod}
                  onValueChange={(v) => {
                    // Auto-update initial fixing date if not manually overridden
                    if (formData.effectiveDate && !initialFixingOverridden) {
                      const effective = new Date(formData.effectiveDate);
                      const nonCallMonths = parseInt(v);
                      effective.setMonth(effective.getMonth() + nonCallMonths);
                      const newInitialFixingDate = effective.toISOString().split('T')[0];
                      updateFormData({ 
                        nonCallPeriod: v,
                        initialFixingDate: newInitialFixingDate
                      });
                      
                      // Update all underlyings' pricing date
                      const updatedUnderlyings = underlyings.map(u => ({
                        ...u,
                        pricingDate: newInitialFixingDate
                      }));
                      updateUnderlyings(updatedUnderlyings);
                    } else {
                      updateFormData({ nonCallPeriod: v });
                    }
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
              </div>
              <div className="space-y-2">
                <Label>期初觀察日 (Initial Fixing)</Label>
                <Input 
                  type="date"
                  value={formData.initialFixingDate}
                  onChange={(e) => {
                    setInitialFixingOverridden(true);
                    updateFormData({ initialFixingDate: e.target.value });
                  }}
                  className={errors.initialFixingDate ? 'border-loss' : ''}
                />
                {errors.initialFixingDate && (
                  <p className="text-xs text-loss">{errors.initialFixingDate}</p>
                )}
                {!initialFixingOverridden && formData.effectiveDate && (
                  <p className="text-xs text-muted-foreground">由 Non-call period 推算</p>
                )}
                {initialFixingOverridden && (
                  <p className="text-xs text-warning">已覆寫自動推算日期，請確認條款</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Section B: Underlyings (Max 5) - Table Layout */}
      <Card className="p-6" data-underlyings-section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold text-foreground">底層標的 (Underlyings)</h3>
            <p className="text-xs text-muted-foreground mt-1">最多可新增 5 檔底層標的</p>
          </div>
          {underlyings.length < 5 && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={addUnderlying}
            >
              <Plus className="h-4 w-4 mr-1" />
              新增標的 ({underlyings.length}/5)
            </Button>
          )}
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left p-3 text-xs font-medium text-muted-foreground w-12">#</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[150px]">Ticker</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[180px]">Name</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[120px]">Mode</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[140px]">Pricing Date</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[100px]">Session</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[140px]">System Price</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[120px]">Fixing Price</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[140px]">Contract Price</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground min-w-[120px]">Diff</th>
                <th className="text-left p-3 text-xs font-medium text-muted-foreground w-12"></th>
              </tr>
            </thead>
            <tbody>
              {underlyings.map((underlying, index) => (
                <tr key={index} className="border-b border-border hover:bg-muted/20">
                  <td className="p-3 text-sm text-muted-foreground">{index + 1}</td>
                  <td className="p-3">
                    <Combobox
                      options={stockOptions}
                      value={underlying.ticker}
                      onValueChange={(value) => updateUnderlying(index, 'ticker', value)}
                      placeholder="搜尋..."
                      searchPlaceholder="輸入代碼"
                      emptyText="找不到標的"
                      className="w-full"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      placeholder="自動帶入"
                      value={underlying.name}
                      onChange={(e) => updateUnderlying(index, 'name', e.target.value)}
                      className="text-sm"
                    />
                  </td>
                  <td className="p-3">
                    <Select 
                      value={underlying.priceSourceMode} 
                      onValueChange={(v: 'auto' | 'manual') => updateUnderlying(index, 'priceSourceMode', v)}
                    >
                      <SelectTrigger className="text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="auto">系統自動</SelectItem>
                        <SelectItem value="manual">手動輸入</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-3">
                    <Input
                      type="date"
                      value={underlying.pricingDate}
                      onChange={(e) => updateUnderlying(index, 'pricingDate', e.target.value)}
                      className="text-sm"
                    />
                  </td>
                  <td className="p-3">
                    <Select 
                      value={underlying.pricingSession} 
                      onValueChange={(v: 'open' | 'close') => updateUnderlying(index, 'pricingSession', v)}
                    >
                      <SelectTrigger className="text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="open">開盤</SelectItem>
                        <SelectItem value="close">收盤</SelectItem>
                      </SelectContent>
                    </Select>
                  </td>
                  <td className="p-3">
                    <div className="flex gap-1">
                      <Input
                        type="number"
                        placeholder="自動"
                        value={underlying.systemPrice}
                        onChange={(e) => updateUnderlying(index, 'systemPrice', e.target.value)}
                        disabled={underlying.priceSourceMode === 'auto'}
                        className="text-sm flex-1 min-w-[80px]"
                      />
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        onClick={() => refreshSystemPrice(index)}
                        className="shrink-0 px-2"
                        title="重新抓取"
                      >
                        <RefreshCw className="h-3 w-3" />
                      </Button>
                    </div>
                  </td>
                  <td className="p-3">
                    <Input
                      type="number"
                      placeholder="實際採用"
                      value={underlying.fixingPrice}
                      onChange={(e) => updateUnderlying(index, 'fixingPrice', e.target.value)}
                      disabled={underlying.priceSourceMode === 'auto'}
                      className="text-sm"
                    />
                  </td>
                  <td className="p-3">
                    <Input
                      type="number"
                      placeholder="賣方價格"
                      value={underlying.officialContractPrice}
                      onChange={(e) => updateUnderlying(index, 'officialContractPrice', e.target.value)}
                      className="text-sm"
                    />
                  </td>
                  <td className="p-3">
                    <div className="space-y-1">
                      <Input
                        placeholder="自動計算"
                        value={underlying.priceDiff}
                        disabled
                        className="bg-muted text-sm"
                      />
                      {underlying.priceDiff && Math.abs(parseFloat(underlying.priceDiff.split('(')[1]?.replace('%)', '') || '0')) > 1 && (
                        <p className="text-xs text-warning whitespace-nowrap">⚠ 請確認價格</p>
                      )}
                    </div>
                  </td>
                  <td className="p-3">
                    {underlyings.length > 1 && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => removeUnderlying(index)}
                        className="h-8 w-8 p-0"
                      >
                        <X className="h-4 w-4" />
                      </Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {underlyings.length === 0 && (
          <div className="text-center py-8 text-muted-foreground text-sm">
            尚未新增底層標的，請點擊「新增標的」按鈕
          </div>
        )}
      </Card>

      {/* Section C: Structure Terms */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">FCN 結構條件</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Coupon p.a. (%)</Label>
            <Input 
              type="number" 
              step="0.1" 
              placeholder="26.0"
              value={formData.couponPA}
              onChange={(e) => updateFormData({ couponPA: e.target.value })}
              className={warnings.couponPA ? 'border-warning' : ''}
            />
            {warnings.couponPA && (
              <p className="text-xs text-warning flex items-center gap-1">
                <span>⚠</span> {warnings.couponPA}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label>Strike Level (%)</Label>
            <Input 
              type="number" 
              placeholder="85"
              value={formData.strike}
              onChange={(e) => updateFormData({ strike: e.target.value })}
              className={warnings.strike ? 'border-warning' : ''}
            />
            {warnings.strike && (
              <p className="text-xs text-warning flex items-center gap-1">
                <span>⚠</span> {warnings.strike}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label>KO Level (%)</Label>
            <Combobox
              options={koLevelOptions.map(o => ({ value: o.value, label: o.label }))}
              value={formData.koLevel}
              onValueChange={(v) => updateFormData({ koLevel: v })}
              placeholder="選擇或輸入 KO Level..."
              searchPlaceholder="輸入 KO Level..."
              emptyText="找不到符合的選項"
              allowCustomValue={true}
              customValueLabel="使用 {value}%"
              className={cn("w-full", warnings.koLevel ? '[&>button]:border-warning' : '')}
            />
            {warnings.koLevel && (
              <p className="text-xs text-warning flex items-center gap-1">
                <span>⚠</span> {warnings.koLevel}
              </p>
            )}
            {formData.koLevel && parseFloat(formData.koLevel) < 90 && parseFloat(formData.koLevel) !== 999 && (
              <p className="text-xs text-warning">KO Level 低於 90% 較為罕見，請確認條款</p>
            )}
          </div>
          <div className="space-y-2">
            <Label>KI / EKI Level (%)</Label>
            <Input 
              type="number" 
              placeholder="65"
              value={formData.kiLevel}
              onChange={(e) => updateFormData({ kiLevel: e.target.value })}
              className={warnings.kiLevel ? 'border-warning' : ''}
            />
            {warnings.kiLevel && (
              <p className="text-xs text-warning flex items-center gap-1">
                <span>⚠</span> {warnings.kiLevel}
              </p>
            )}
          </div>
          <div className="space-y-2">
            <Label>觀察頻率 (Observation Frequency)</Label>
            <Select value={formData.observationFrequency} onValueChange={(v) => updateFormData({ observationFrequency: v })}>
              <SelectTrigger>
                <SelectValue placeholder="選擇頻率" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Monthly">Monthly</SelectItem>
                <SelectItem value="Quarterly">Quarterly</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Knock-in Type</Label>
            <Select value={formData.knockInType} onValueChange={(v) => updateFormData({ knockInType: v })}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="European">European (E-KI)</SelectItem>
                <SelectItem value="American">American (A-KI)</SelectItem>
                <SelectItem value="Continuous">Continuous (C-KI)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </Card>

      {/* Section D: Trading Information */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">交易通路資訊</h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label>Issuer Unit / Desk</Label>
            <Input
              placeholder="Equity Derivatives Asia Desk"
              value={formData.issuerUnit}
              onChange={(e) => updateFormData({ issuerUnit: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Structurer Name</Label>
            <Input
              placeholder="選填"
              value={formData.structurerName}
              onChange={(e) => updateFormData({ structurerName: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Sales Person</Label>
            <Input
              placeholder="Alex Chen"
              value={formData.salesPerson}
              onChange={(e) => updateFormData({ salesPerson: e.target.value })}
            />
          </div>
        </div>
      </Card>

      {/* Section E: Notes */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 text-foreground">備註</h3>
        <Textarea
          placeholder="輸入備註..."
          rows={3}
          value={formData.notes}
          onChange={(e) => updateFormData({ notes: e.target.value })}
        />
      </Card>
    </div>
  );
};
