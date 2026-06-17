export interface ISINLookupResult {
  // 基本資訊
  isin: string;
  name: string;
  issuer: string;
  currency: string;
  country: string;
  
  // 信用 & 發行人
  industry?: string;
  ratingSpGroup?: string;
  ratingMoodys?: string;
  ratingFitch?: string;
  issuerDescription?: string;
  
  // 交易資訊
  bidPrice?: number;
  askPrice?: number;
  ytm?: number;
  accruedInterest?: number;
  outstandingAmount?: number;
  minInvestment?: number;
  minIncrement?: number;
  
  // 票息資訊
  couponRate: number;
  couponType: 'fixed' | 'floating' | 'zero';
  couponFrequency: string;
  nextCouponDate?: string;
  
  // 存續 & 到期
  issueDate: string;
  maturityDate: string;
  maturityType?: string;
  seniority?: 'senior' | 'subordinated' | 'junior';
  defaultProbability1Y?: number;
  tlacMrel?: string;
  
  // 債券類型
  bondType?: string;
}

// Mock ISIN database for demo purposes
const MOCK_ISIN_DATABASE: ISINLookupResult[] = [
  {
    isin: 'TW000B995133',
    name: 'Fubon Life Insurance, 3.7% 08/27/35, TWD (114-2A)',
    issuer: 'Fubon Life Insurance Company Limited',
    currency: 'TWD',
    country: 'TW',
    industry: '保險與再保險',
    ratingSpGroup: '—',
    ratingMoodys: '—',
    ratingFitch: '—',
    issuerDescription: '富邦人壽保險股份有限公司在台灣、亞洲和歐洲提供各種保險產品和服務。該公司總部位於台灣台北市，成立於 1987 年。',
    bidPrice: 99.89,
    askPrice: 100.21,
    ytm: 3.67,
    accruedInterest: 9969.44,
    outstandingAmount: 10700000000,
    minInvestment: 1000000,
    minIncrement: 1000000,
    couponRate: 3.70,
    couponType: 'fixed',
    couponFrequency: '每年',
    nextCouponDate: '2026-08-27',
    issueDate: '2024-08-27',
    maturityDate: '2035-08-27',
    maturityType: '到期償還',
    seniority: 'subordinated',
    defaultProbability1Y: 0,
    tlacMrel: '不適用',
    bondType: 'financial',
  },
  {
    isin: 'US037833DM16',
    name: 'Apple Inc. 2.8% 2051',
    issuer: 'Apple Inc.',
    currency: 'USD',
    country: 'US',
    industry: '科技硬體與設備',
    ratingSpGroup: 'AA+',
    ratingMoodys: 'Aaa',
    ratingFitch: 'AA+',
    issuerDescription: 'Apple Inc. designs, manufactures, and markets smartphones, personal computers, tablets, wearables, and accessories worldwide.',
    bidPrice: 78.25,
    askPrice: 78.75,
    ytm: 4.85,
    accruedInterest: 1234.56,
    outstandingAmount: 2500000000,
    minInvestment: 2000,
    minIncrement: 1000,
    couponRate: 2.8,
    couponType: 'fixed',
    couponFrequency: '半年',
    nextCouponDate: '2025-02-08',
    issueDate: '2021-02-08',
    maturityDate: '2051-02-08',
    maturityType: '到期償還',
    seniority: 'senior',
    defaultProbability1Y: 0.01,
    tlacMrel: '不適用',
    bondType: 'corporate',
  },
  {
    isin: 'US912828YF56',
    name: 'US Treasury 3.875% 2029',
    issuer: 'US Treasury',
    currency: 'USD',
    country: 'US',
    industry: '政府',
    ratingSpGroup: 'AA+',
    ratingMoodys: 'Aaa',
    ratingFitch: 'AAA',
    issuerDescription: 'United States Department of the Treasury, responsible for promoting economic prosperity and ensuring the financial security of the United States.',
    bidPrice: 101.50,
    askPrice: 101.75,
    ytm: 3.65,
    accruedInterest: 567.89,
    outstandingAmount: 50000000000,
    minInvestment: 100,
    minIncrement: 100,
    couponRate: 3.875,
    couponType: 'fixed',
    couponFrequency: '半年',
    nextCouponDate: '2025-01-15',
    issueDate: '2019-01-15',
    maturityDate: '2029-01-15',
    maturityType: '到期償還',
    seniority: 'senior',
    defaultProbability1Y: 0,
    tlacMrel: '不適用',
    bondType: 'government',
  },
  {
    isin: 'US88160RAE18',
    name: 'Tesla 2.0% 2024 Convertible',
    issuer: 'Tesla Inc.',
    currency: 'USD',
    country: 'US',
    industry: '汽車製造',
    ratingSpGroup: 'BB+',
    ratingMoodys: 'Ba1',
    ratingFitch: 'BB+',
    issuerDescription: 'Tesla, Inc. designs, develops, manufactures, and sells electric vehicles and energy storage products.',
    bidPrice: 99.50,
    askPrice: 100.00,
    ytm: 2.15,
    accruedInterest: 234.56,
    outstandingAmount: 1800000000,
    minInvestment: 1000,
    minIncrement: 1000,
    couponRate: 2.0,
    couponType: 'fixed',
    couponFrequency: '半年',
    nextCouponDate: '2025-05-15',
    issueDate: '2019-05-15',
    maturityDate: '2024-05-15',
    maturityType: '可轉換',
    seniority: 'senior',
    defaultProbability1Y: 0.5,
    tlacMrel: '不適用',
    bondType: 'convertible',
  },
  {
    isin: 'XS2010028699',
    name: 'HSBC Holdings 4.25% 2030',
    issuer: 'HSBC Holdings plc',
    currency: 'USD',
    country: 'HK',
    industry: '銀行',
    ratingSpGroup: 'A-',
    ratingMoodys: 'A2',
    ratingFitch: 'A',
    issuerDescription: 'HSBC Holdings plc provides banking and financial services worldwide.',
    bidPrice: 95.75,
    askPrice: 96.25,
    ytm: 4.85,
    accruedInterest: 789.12,
    outstandingAmount: 3000000000,
    minInvestment: 200000,
    minIncrement: 1000,
    couponRate: 4.25,
    couponType: 'fixed',
    couponFrequency: '半年',
    nextCouponDate: '2025-03-15',
    issueDate: '2020-03-15',
    maturityDate: '2030-03-15',
    maturityType: '到期償還',
    seniority: 'senior',
    defaultProbability1Y: 0.05,
    tlacMrel: 'TLAC eligible',
    bondType: 'financial',
  },
];

/**
 * Look up bond information by ISIN
 * In production, this would call your actual API endpoint
 */
export async function lookupISIN(isin: string): Promise<ISINLookupResult | null> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Search in mock database (case-insensitive)
  const result = MOCK_ISIN_DATABASE.find(
    bond => bond.isin.toLowerCase() === isin.toLowerCase()
  );
  
  return result || null;
}

/**
 * Map country code to MarketRegion
 */
export function mapCountryToMarket(country: string): string {
  const countryMap: Record<string, string> = {
    'TW': 'TW',
    'Taiwan': 'TW',
    'US': 'US',
    'United States': 'US',
    'HK': 'HK',
    'Hong Kong': 'HK',
    'CN': 'CN',
    'China': 'CN',
    'JP': 'JP',
    'Japan': 'JP',
  };
  return countryMap[country] || 'US';
}

/**
 * Map bond type string to BondType
 */
export function mapBondType(bondType: string): string {
  const typeMap: Record<string, string> = {
    'corporate': 'corporate',
    'government': 'government',
    'municipal': 'municipal',
    'high_yield': 'high_yield',
    'financial': 'financial',
    'convertible': 'convertible',
    'floating_rate': 'floating_rate',
    'inflation_linked': 'inflation_linked',
    'emerging_market': 'emerging_market',
    'esg': 'esg',
    'callable': 'callable',
  };
  return typeMap[bondType] || 'corporate';
}
