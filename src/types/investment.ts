export type AssetType = 'stock' | 'bond' | 'structured';
export type TransactionType = 'buy' | 'sell' | 'coupon' | 'dividend' | 'ko' | 'maturity' | 'fee';
export type EventType = 'dividend' | 'coupon' | 'ko_observation' | 'ki_trigger' | 'maturity' | 'rm_alert' | 'client_inquiry';
export type StructuredProductType = 'FCN' | 'ELN' | 'Autocall' | 'ReverseConvertible' | 'IndexLinked' | 'BulletNote' | 'Other';
export type HoldingStatus = 'active' | 'matured' | 'sold_out' | 'closed';
export type MarketRegion = 'TW' | 'HK' | 'US' | 'CN' | 'JP';
export type Currency = 'USD' | 'TWD' | 'HKD' | 'CNY' | 'JPY';
export type BondType = 'government' | 'corporate' | 'municipal' | 'high_yield' | 'financial' | 'convertible' | 'floating_rate' | 'inflation_linked' | 'emerging_market' | 'esg' | 'callable';

export interface BaseInvestment {
  id: string;
  clientId: string;
  clientName: string;
  name: string;
  ticker?: string;
  isin?: string;
  type: AssetType;
  currency: string;
  market: MarketRegion;
  initialInvestment: number;
  currentValue: number;
  averageCost: number;
  unrealizedPnL: number;
  unrealizedPnLPercent: number;
  realizedPnL?: number;
  status: HoldingStatus;
  entryDate: string;
  holdingDays: number;
  lastUpdated: string;
  
  // Trading channel info
  institution: string;
  institutionUnit?: string;
  salesPerson?: string;
  rmName?: string;
  
  notes?: string;
}

export interface StockInvestment extends BaseInvestment {
  type: 'stock';
  market: MarketRegion;
  shares: number;
  currentPrice: number;
}

export interface BondInvestment extends BaseInvestment {
  type: 'bond';
  bondType: BondType;
  faceValue: number;
  couponRate: number;
  couponFrequency: string;
  issueDate: string;
  maturityDate: string;
  ytm?: number;
  rating?: string;
  currentPrice?: number;
  issuer?: string;
  
  // 信用 & 發行人資訊
  industry?: string;
  ratingSpGroup?: string;
  ratingMoodys?: string;
  ratingFitch?: string;
  issuerDescription?: string;
  
  // 交易資訊
  bidPrice?: number;
  askPrice?: number;
  accruedInterest?: number;
  outstandingAmount?: number;
  minInvestment?: number;
  minIncrement?: number;
  
  // 票息 & 配息資訊
  couponType?: 'fixed' | 'floating' | 'zero';
  nextCouponDate?: string;
  
  // 存續 & 到期資訊
  maturityType?: string;
  seniority?: 'senior' | 'subordinated' | 'junior';
  defaultProbability1Y?: number;
  tlacMrel?: string;
}

export interface UnderlyingAsset {
  ticker: string;
  name: string;
  fixingPrice: number;
  currentPrice?: number; // For risk calculation
  strikePrice?: number;
  kiPrice?: number;
  priceSourceMode?: 'auto' | 'manual';
  pricingDate?: string;
  pricingSession?: 'open' | 'close';
  systemPrice?: number;
  officialContractPrice?: number;
  priceDiff?: string;
  hasKoMemory?: boolean; // Whether this underlying has hit KO level at least once
  koMemoryDates?: string[]; // Dates when this underlying hit KO level
}

export interface CashflowConfirmation {
  period: number;
  date: string;
  confirmedAt?: string;
  confirmedBy?: string;
  autoReconcileStatus?: 'unchecked' | 'confirmed' | 'missing';
  autoReconcileSource?: 'API' | 'Email AI Scanner' | 'Manual';
}

export interface ModificationLog {
  timestamp: string;
  modifiedBy: string;
  fieldChanged: string;
  oldValue: string;
  newValue: string;
  description: string;
}

export interface AlertConfig {
  cushionThreshold: number; // %
  dropThreshold: number; // %
  daysBeforeFinalObservation: number;
  daysBeforeMaturity: number;
  daysBeforeCoupon: number;
  notifyRM: boolean;
  notifyClient: boolean;
}

export interface StructuredInvestment extends BaseInvestment {
  type: 'structured';
  productType: StructuredProductType;
  issuer: string;
  issuerUnit?: string;
  structurerName?: string;
  tenor: number; // months
  nominalAmount: number;
  issuePrice?: number;
  upfrontPercent?: number;
  couponPA: number;
  strike: number;
  koLevel?: number;
  kiLevel: number;
  underlyings: UnderlyingAsset[]; // Max 5
  underlyingMarkets?: MarketRegion[]; // Markets of underlying assets
  observationFrequency: string;
  knockInType: string;
  redemptionType: string;
  currentStatus: 'normal' | 'ko' | 'ki' | 'matured' | 'knocked_out';
  cushion?: number; // percentage to KI level
  koDate?: string; // Date when KO was triggered
  nonCallEndDate?: string; // End date of non-call period
  koMemoryCount?: number; // Number of times KO condition was met but not executed
  
  // New date fields
  tradeDate: string;
  effectiveDate: string;
  nonCallPeriod?: number; // in months
  initialFixingDate: string;
  maturityDate: string;
  
  // Alert configuration
  alertConfig?: AlertConfig;
  
  // Cashflow tracking
  totalCouponReceived?: number;
  estimatedIRR?: number;
  cashflowConfirmations?: CashflowConfirmation[];
  
  // Modification tracking
  lastModifiedAt?: string;
  lastModifiedBy?: string;
  modificationLog?: ModificationLog[];
}

export type Investment = StockInvestment | BondInvestment | StructuredInvestment;

export interface Transaction {
  id: string;
  investmentId: string;
  type: TransactionType;
  date: string;
  settlementDate?: string;
  quantity: number;
  price: number;
  amount: number;
  currency: string;
  fxRate?: number;
  institution: string;
  institutionUnit?: string;
  salesPerson?: string;
  rmName?: string;
  fees?: number;
  notes?: string;
  attachments?: string[];
}

export interface InvestmentEvent {
  id: string;
  investmentId: string;
  type: EventType;
  date: string;
  amount?: number;
  description: string;
  createdBy: 'rm' | 'client' | 'system';
  creatorName?: string;
}

export interface Comment {
  id: string;
  investmentId: string;
  authorType: 'rm' | 'client';
  authorName: string;
  content: string;
  timestamp: string;
  tags?: string[];
  needsFollowUp?: boolean;
  followUpDate?: string;
}

export interface Document {
  id: string;
  investmentId: string;
  name: string;
  type: string;
  uploadedBy: string;
  uploadedAt: string;
  url: string;
  notes?: string;
}

export interface PortfolioSummary {
  totalValue: number;
  totalCost: number;
  totalPnL: number;
  totalPnLPercent: number;
  currency: Currency;
  lastUpdated: string;
  assetAllocation: {
    stock: { value: number; percentage: number };
    bond: { value: number; percentage: number };
    structured: { value: number; percentage: number };
  };
}

export const MARKET_LABELS: Record<MarketRegion, { zh: string; en: string }> = {
  TW: { zh: '台股', en: 'Taiwan' },
  HK: { zh: '港股', en: 'Hong Kong' },
  US: { zh: '美股', en: 'US' },
  CN: { zh: '中股', en: 'China' },
  JP: { zh: '日股', en: 'Japan' },
};

export const BOND_TYPE_LABELS: Record<BondType, { zh: string; en: string }> = {
  government: { zh: '國債', en: 'Government' },
  corporate: { zh: '公司債', en: 'Corporate' },
  municipal: { zh: '市政債', en: 'Municipal' },
  high_yield: { zh: '高收益債', en: 'High Yield' },
  financial: { zh: '金融債', en: 'Financial' },
  convertible: { zh: '可轉債', en: 'Convertible' },
  floating_rate: { zh: '浮動利率債', en: 'Floating Rate' },
  inflation_linked: { zh: '通膨連動債', en: 'Inflation-Linked' },
  emerging_market: { zh: '新興市場債', en: 'Emerging Market' },
  esg: { zh: 'ESG 債', en: 'ESG / Green' },
  callable: { zh: '可贖回債', en: 'Callable' },
};

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: '$',
  TWD: 'NT$',
  HKD: 'HK$',
  CNY: '¥',
  JPY: '¥',
};

export const STRUCTURED_PRODUCT_TYPE_LABELS: Record<StructuredProductType, { zh: string; en: string }> = {
  FCN: { zh: 'FCN', en: 'Fixed Coupon Note' },
  ELN: { zh: 'ELN', en: 'Equity-Linked Note' },
  Autocall: { zh: 'Autocall', en: 'Autocallable Note' },
  ReverseConvertible: { zh: '逆向可轉換債', en: 'Reverse Convertible' },
  IndexLinked: { zh: '指數連結型', en: 'Index-Linked Note' },
  BulletNote: { zh: '子彈型', en: 'Bullet Note' },
  Other: { zh: '其他', en: 'Other' },
};
