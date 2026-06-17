export interface FinancialStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sparklineData: number[];
  category: 'growth' | 'value' | 'profit';
  industry: string;
  roe: number; // 股東權益報酬率
  eps: number; // 每股盈餘
  peRatio: number; // 本益比
  debtRatio: number; // 負債比率
  revenueGrowth: number; // 營收年增率
  epsGrowth: number; // EPS年增率
  priceToSales: number; // 股價營收比
  priceToBook: number; // 股價淨值比
}

export const financialStockData: FinancialStock[] = [
  // Growth stocks
  {
    symbol: "AAPL",
    name: "Apple Inc",
    price: 190.12,
    change: 2.34,
    changePercent: 1.24,
    sparklineData: [185, 187, 189, 186, 188, 190, 192, 190],
    category: 'growth',
    industry: 'technology',
    roe: 15.2,
    eps: 6.13,
    peRatio: 31.0,
    debtRatio: 28.5,
    revenueGrowth: 8.5,
    epsGrowth: 12.3,
    priceToSales: 7.8,
    priceToBook: 45.2
  },
  {
    symbol: "NVDA",
    name: "NVIDIA Corp",
    price: 875.40,
    change: -6.32,
    changePercent: -0.72,
    sparklineData: [880, 885, 890, 875, 870, 878, 875, 870],
    category: 'growth',
    industry: 'technology',
    roe: 28.5,
    eps: 19.93,
    peRatio: 43.9,
    debtRatio: 12.3,
    revenueGrowth: 126.4,
    epsGrowth: 288.5,
    priceToSales: 38.2,
    priceToBook: 52.1
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp",
    price: 421.88,
    change: 2.35,
    changePercent: 0.56,
    sparklineData: [418, 420, 422, 419, 421, 423, 422, 421],
    category: 'growth',
    industry: 'technology',
    roe: 18.7,
    eps: 11.06,
    peRatio: 38.1,
    debtRatio: 22.8,
    revenueGrowth: 13.2,
    epsGrowth: 18.7,
    priceToSales: 12.5,
    priceToBook: 11.8
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc",
    price: 145.67,
    change: 1.89,
    changePercent: 1.31,
    sparklineData: [143, 144, 146, 145, 147, 146, 145, 146],
    category: 'growth',
    industry: 'consumer',
    roe: 12.4,
    eps: 2.90,
    peRatio: 50.2,
    debtRatio: 35.6,
    revenueGrowth: 11.8,
    epsGrowth: 15.4,
    priceToSales: 2.8,
    priceToBook: 8.3
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc",
    price: 167.89,
    change: -0.98,
    changePercent: -0.58,
    sparklineData: [169, 168, 170, 167, 166, 168, 167, 168],
    category: 'growth',
    industry: 'technology',
    roe: 16.8,
    eps: 5.61,
    peRatio: 29.9,
    debtRatio: 18.2,
    revenueGrowth: 9.5,
    epsGrowth: 14.2,
    priceToSales: 6.2,
    priceToBook: 7.1
  },

  // Value stocks
  {
    symbol: "BRK.B",
    name: "Berkshire Hathaway",
    price: 456.23,
    change: 3.45,
    changePercent: 0.76,
    sparklineData: [453, 454, 457, 455, 456, 458, 456, 457],
    category: 'value',
    industry: 'financial',
    roe: 8.9,
    eps: 15.28,
    peRatio: 29.9,
    debtRatio: 15.2
  },
  {
    symbol: "JPM",
    name: "JPMorgan Chase",
    price: 178.56,
    change: -1.23,
    changePercent: -0.68,
    sparklineData: [180, 179, 181, 178, 177, 179, 178, 179],
    category: 'value',
    industry: 'financial',
    roe: 12.1,
    eps: 16.57,
    peRatio: 10.8,
    debtRatio: 45.3
  },
  {
    symbol: "JNJ",
    name: "Johnson & Johnson",
    price: 162.34,
    change: 0.87,
    changePercent: 0.54,
    sparklineData: [161, 162, 163, 162, 161, 163, 162, 162],
    category: 'value',
    industry: 'healthcare',
    roe: 14.5,
    eps: 6.73,
    peRatio: 24.1,
    debtRatio: 32.8
  },
  {
    symbol: "PG",
    name: "Procter & Gamble",
    price: 159.78,
    change: 1.45,
    changePercent: 0.92,
    sparklineData: [158, 159, 160, 159, 160, 161, 159, 160],
    category: 'value',
    industry: 'consumer',
    roe: 11.8,
    eps: 6.01,
    peRatio: 26.6,
    debtRatio: 28.9
  },
  {
    symbol: "KO",
    name: "Coca-Cola Co",
    price: 62.45,
    change: 0.34,
    changePercent: 0.55,
    sparklineData: [62, 62.5, 63, 62.2, 62.8, 62.4, 62.1, 62.4],
    category: 'value',
    industry: 'consumer',
    roe: 13.2,
    eps: 2.48,
    peRatio: 25.2,
    debtRatio: 42.1
  },

  // Profit stocks
  {
    symbol: "MA",
    name: "Mastercard Inc",
    price: 487.23,
    change: 4.67,
    changePercent: 0.97,
    sparklineData: [483, 485, 488, 486, 487, 489, 487, 488],
    category: 'profit',
    industry: 'financial',
    roe: 45.2,
    eps: 11.83,
    peRatio: 41.2,
    debtRatio: 18.5
  },
  {
    symbol: "V",
    name: "Visa Inc",
    price: 278.91,
    change: 2.34,
    changePercent: 0.85,
    sparklineData: [276, 277, 279, 278, 279, 280, 278, 279],
    category: 'profit',
    industry: 'financial',
    roe: 38.7,
    eps: 7.06,
    peRatio: 39.5,
    debtRatio: 22.1
  },
  {
    symbol: "UNH",
    name: "UnitedHealth Group",
    price: 523.67,
    change: -2.89,
    changePercent: -0.55,
    sparklineData: [526, 525, 528, 523, 522, 525, 523, 524],
    category: 'profit',
    industry: 'healthcare',
    roe: 24.8,
    eps: 25.12,
    peRatio: 20.8,
    debtRatio: 28.3
  },
  {
    symbol: "HD",
    name: "Home Depot Inc",
    price: 345.12,
    change: 3.78,
    changePercent: 1.11,
    sparklineData: [341, 343, 346, 344, 345, 347, 345, 346],
    category: 'profit',
    industry: 'retail',
    roe: 42.1,
    eps: 16.69,
    peRatio: 20.7,
    debtRatio: 25.6
  },
  {
    symbol: "WMT",
    name: "Walmart Inc",
    price: 167.89,
    change: 1.23,
    changePercent: 0.74,
    sparklineData: [166, 167, 168, 167, 168, 169, 167, 168],
    category: 'profit',
    industry: 'retail',
    roe: 19.3,
    eps: 6.29,
    peRatio: 26.7,
    debtRatio: 38.2
  }
];

export const industries = [
  { value: 'all', label: '全部' },
  { value: 'information_technology', label: '資訊科技' },
  { value: 'communication_services', label: '通訊服務' },
  { value: 'consumer_discretionary', label: '循環性消費' },
  { value: 'consumer_staples', label: '非循環性消費' },
  { value: 'financial', label: '金融' },
  { value: 'real_estate', label: '房地產' },
  { value: 'healthcare', label: '醫療保健' },
  { value: 'industrial', label: '工業' },
  { value: 'materials', label: '原材料' },
  { value: 'utilities', label: '公用事業' },
  { value: 'energy', label: '能源' }
];

export const categories = [
  { value: 'growth', label: '成長' },
  { value: 'value', label: '價值' },
  { value: 'profit', label: '獲利' }
];