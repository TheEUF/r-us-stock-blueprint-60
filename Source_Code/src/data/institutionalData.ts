// 機構持股數據
export interface Institution {
  id: string;
  name: string;
  nameEn: string;
  logo: string;
}

export interface InstitutionalHolding {
  symbol: string;
  companyName: string;
  price: number;
  changePercent: number; // 漲跌幅百分比
  holdingChange: number; // 本季持倉增減百分比
  holdingPercentage: number; // 持股比例百分比
  portfolioWeight: number; // 持倉比例百分比
  institutionId: string;
}

// 機構池 - 按知名度排序
export const institutions: Institution[] = [
  { id: "blackrock", name: "貝萊德", nameEn: "BlackRock", logo: "https://logo.clearbit.com/blackrock.com" },
  { id: "vanguard", name: "先鋒", nameEn: "Vanguard", logo: "https://logo.clearbit.com/vanguard.com" },
  { id: "berkshire", name: "波克夏", nameEn: "Berkshire", logo: "https://logo.clearbit.com/berkshirehathaway.com" },
  { id: "fidelity", name: "富達", nameEn: "Fidelity", logo: "https://logo.clearbit.com/fidelity.com" },
  { id: "jpmorgan", name: "摩根資產", nameEn: "JP Morgan AM", logo: "https://logo.clearbit.com/jpmorgan.com" },
  { id: "statestreet", name: "道富", nameEn: "State Street", logo: "https://logo.clearbit.com/statestreet.com" },
  { id: "invesco", name: "景順", nameEn: "Invesco", logo: "https://logo.clearbit.com/invesco.com" },
  { id: "bridgewater", name: "橋水基金", nameEn: "Bridgewater", logo: "https://logo.clearbit.com/bridgewater.com" },
  { id: "ark", name: "方舟投資", nameEn: "ARK Invest", logo: "https://logo.clearbit.com/ark-invest.com" },
  { id: "oaktree", name: "橡樹資本", nameEn: "Oaktree", logo: "https://logo.clearbit.com/oaktreecapital.com" },
  { id: "scion", name: "Scion資產", nameEn: "Scion Asset Management", logo: "https://logo.clearbit.com/scionasset.com" },
  { id: "gates", name: "蓋茲基金會", nameEn: "Gates Foundation", logo: "https://logo.clearbit.com/gatesfoundation.org" },
];

// 持股數據（各機構的股票持倉）
const institutionalHoldingsData: InstitutionalHolding[] = [
  // BlackRock Holdings (貝萊德)
  { symbol: "AAPL", companyName: "Apple Inc", price: 190.12, changePercent: -0.07, holdingChange: 1.24, holdingPercentage: 4.15, portfolioWeight: 8.2, institutionId: "blackrock" },
  { symbol: "MSFT", companyName: "Microsoft Corp", price: 421.88, changePercent: -1.19, holdingChange: 0.86, holdingPercentage: 3.85, portfolioWeight: 7.6, institutionId: "blackrock" },
  { symbol: "NVDA", companyName: "NVIDIA Corp", price: 875.40, changePercent: 3.91, holdingChange: 0.75, holdingPercentage: 2.90, portfolioWeight: 5.8, institutionId: "blackrock" },
  { symbol: "GOOGL", companyName: "Alphabet Inc", price: 154.33, changePercent: -0.79, holdingChange: 0.45, holdingPercentage: 2.40, portfolioWeight: 4.8, institutionId: "blackrock" },
  { symbol: "AMZN", companyName: "Amazon.com", price: 177.22, changePercent: 0.66, holdingChange: 0.35, holdingPercentage: 2.20, portfolioWeight: 4.4, institutionId: "blackrock" },
  { symbol: "META", companyName: "Meta Platforms", price: 505.18, changePercent: -0.21, holdingChange: -0.15, holdingPercentage: 1.85, portfolioWeight: 3.7, institutionId: "blackrock" },

  // Vanguard Holdings (先鋒)
  { symbol: "GOOGL", companyName: "Alphabet Inc", price: 155.73, changePercent: 4.27, holdingChange: 2.31, holdingPercentage: 3.20, portfolioWeight: 6.4, institutionId: "vanguard" },
  { symbol: "MSFT", companyName: "Microsoft Corp", price: 421.88, changePercent: 4.92, holdingChange: 1.85, holdingPercentage: 4.10, portfolioWeight: 8.2, institutionId: "vanguard" },
  { symbol: "AAPL", companyName: "Apple Inc", price: 190.12, changePercent: 1.52, holdingChange: 1.45, holdingPercentage: 3.75, portfolioWeight: 7.5, institutionId: "vanguard" },
  { symbol: "JPM", companyName: "JPMorgan Chase", price: 195.11, changePercent: 4.73, holdingChange: 0.95, holdingPercentage: 2.40, portfolioWeight: 4.8, institutionId: "vanguard" },
  { symbol: "V", companyName: "Visa Inc", price: 274.91, changePercent: 0.56, holdingChange: 0.65, holdingPercentage: 1.90, portfolioWeight: 3.8, institutionId: "vanguard" },
  { symbol: "BAC", companyName: "Bank of America", price: 38.12, changePercent: 0.66, holdingChange: 0.45, holdingPercentage: 1.65, portfolioWeight: 3.3, institutionId: "vanguard" },

  // Fidelity Holdings (富達)
  { symbol: "META", companyName: "Meta Platforms", price: 484.20, changePercent: -2.87, holdingChange: 2.15, holdingPercentage: 3.45, portfolioWeight: 6.2, institutionId: "fidelity" },
  { symbol: "AMZN", companyName: "Amazon.com", price: 177.22, changePercent: -4.53, holdingChange: 1.85, holdingPercentage: 3.20, portfolioWeight: 5.8, institutionId: "fidelity" },
  { symbol: "NFLX", companyName: "Netflix Inc", price: 618.33, changePercent: 1.39, holdingChange: 1.45, holdingPercentage: 2.80, portfolioWeight: 5.0, institutionId: "fidelity" },
  { symbol: "AAPL", companyName: "Apple Inc", price: 190.12, changePercent: 1.12, holdingChange: 0.95, holdingPercentage: 2.95, portfolioWeight: 5.3, institutionId: "fidelity" },
  { symbol: "NVDA", companyName: "NVIDIA Corp", price: 875.40, changePercent: 1.82, holdingChange: 0.75, holdingPercentage: 2.40, portfolioWeight: 4.3, institutionId: "fidelity" },
  { symbol: "COST", companyName: "Costco Wholesale", price: 757.22, changePercent: -3.56, holdingChange: 0.55, holdingPercentage: 1.80, portfolioWeight: 3.2, institutionId: "fidelity" },

  // Bridgewater Holdings (橋水基金)
  { symbol: "GLD", companyName: "SPDR Gold Trust", price: 185.45, changePercent: 2.73, holdingChange: 3.20, holdingPercentage: 8.50, portfolioWeight: 15.3, institutionId: "bridgewater" },
  { symbol: "TLT", companyName: "iShares 20+ Yr Treasury", price: 92.15, changePercent: -2.12, holdingChange: 2.85, holdingPercentage: 6.20, portfolioWeight: 11.2, institutionId: "bridgewater" },
  { symbol: "SPY", companyName: "SPDR S&P 500 ETF", price: 512.40, changePercent: 3.18, holdingChange: 1.45, holdingPercentage: 4.80, portfolioWeight: 8.6, institutionId: "bridgewater" },
  { symbol: "VTI", companyName: "Vanguard Total Stock", price: 249.85, changePercent: 4.69, holdingChange: 1.25, holdingPercentage: 3.90, portfolioWeight: 7.0, institutionId: "bridgewater" },
  { symbol: "CASH", companyName: "Cash Position", price: 1.00, changePercent: 1.83, holdingChange: 0.00, holdingPercentage: 15.20, portfolioWeight: 27.4, institutionId: "bridgewater" },
  { symbol: "EEM", companyName: "iShares MSCI Emerging", price: 39.85, changePercent: -4.25, holdingChange: -0.65, holdingPercentage: 2.80, portfolioWeight: 5.0, institutionId: "bridgewater" },

  // ARK Invest Holdings (方舟投資)
  { symbol: "TSLA", companyName: "Tesla Inc", price: 248.50, changePercent: 0.45, holdingChange: 4.56, holdingPercentage: 8.95, portfolioWeight: 16.1, institutionId: "ark" },
  { symbol: "COIN", companyName: "Coinbase Global", price: 245.85, changePercent: 0.94, holdingChange: 3.85, holdingPercentage: 5.40, portfolioWeight: 9.7, institutionId: "ark" },
  { symbol: "ROKU", companyName: "Roku Inc", price: 58.20, changePercent: 1.29, holdingChange: 2.95, holdingPercentage: 4.20, portfolioWeight: 7.6, institutionId: "ark" },
  { symbol: "PLTR", companyName: "Palantir Technologies", price: 35.45, changePercent: -4.54, holdingChange: 2.15, holdingPercentage: 3.80, portfolioWeight: 6.8, institutionId: "ark" },
  { symbol: "SQ", companyName: "Block Inc", price: 78.90, changePercent: 1.16, holdingChange: 1.85, holdingPercentage: 3.60, portfolioWeight: 6.5, institutionId: "ark" },
  { symbol: "HOOD", companyName: "Robinhood Markets", price: 22.15, changePercent: -3.55, holdingChange: 1.45, holdingPercentage: 2.90, portfolioWeight: 5.2, institutionId: "ark" },

  // Berkshire Holdings (波克夏)
  { symbol: "AAPL", companyName: "Apple Inc", price: 190.12, changePercent: 4.51, holdingChange: 0.85, holdingPercentage: 45.20, portfolioWeight: 81.4, institutionId: "berkshire" },
  { symbol: "BAC", companyName: "Bank of America", price: 38.12, changePercent: -4.39, holdingChange: 0.65, holdingPercentage: 12.80, portfolioWeight: 23.0, institutionId: "berkshire" },
  { symbol: "CVX", companyName: "Chevron Corp", price: 151.85, changePercent: 0.32, holdingChange: 0.45, holdingPercentage: 8.90, portfolioWeight: 16.0, institutionId: "berkshire" },
  { symbol: "KO", companyName: "Coca-Cola Co", price: 61.25, changePercent: -4.36, holdingChange: 0.35, holdingPercentage: 7.50, portfolioWeight: 13.5, institutionId: "berkshire" },
  { symbol: "AXP", companyName: "American Express", price: 212.40, changePercent: -2.85, holdingChange: 0.25, holdingPercentage: 5.20, portfolioWeight: 9.4, institutionId: "berkshire" },
  { symbol: "OXY", companyName: "Occidental Petroleum", price: 58.95, changePercent: -1.82, holdingChange: -0.15, holdingPercentage: 4.80, portfolioWeight: 8.6, institutionId: "berkshire" },

  // Invesco Holdings (景順)
  { symbol: "QQQ", companyName: "Invesco QQQ Trust", price: 445.20, changePercent: 2.79, holdingChange: 1.85, holdingPercentage: 12.50, portfolioWeight: 22.5, institutionId: "invesco" },
  { symbol: "VGT", companyName: "Vanguard Info Tech", price: 458.85, changePercent: -4.39, holdingChange: 1.65, holdingPercentage: 8.90, portfolioWeight: 16.0, institutionId: "invesco" },
  { symbol: "MSFT", companyName: "Microsoft Corp", price: 421.88, changePercent: 1.30, holdingChange: 1.25, holdingPercentage: 6.40, portfolioWeight: 11.5, institutionId: "invesco" },
  { symbol: "NVDA", companyName: "NVIDIA Corp", price: 875.40, changePercent: -4.47, holdingChange: 0.95, holdingPercentage: 5.80, portfolioWeight: 10.4, institutionId: "invesco" },
  { symbol: "AMD", companyName: "Advanced Micro Devices", price: 182.15, changePercent: -3.76, holdingChange: 0.75, holdingPercentage: 4.20, portfolioWeight: 7.6, institutionId: "invesco" },
  { symbol: "INTC", companyName: "Intel Corp", price: 21.85, changePercent: 3.78, holdingChange: -0.45, holdingPercentage: 2.90, portfolioWeight: 5.2, institutionId: "invesco" },

  // JP Morgan Asset Management Holdings (摩根資產)
  { symbol: "JPM", companyName: "JPMorgan Chase", price: 195.11, changePercent: 2.47, holdingChange: 2.15, holdingPercentage: 8.90, portfolioWeight: 16.0, institutionId: "jpmorgan" },
  { symbol: "GS", companyName: "Goldman Sachs", price: 385.45, changePercent: -1.32, holdingChange: 1.85, holdingPercentage: 6.40, portfolioWeight: 11.5, institutionId: "jpmorgan" },
  { symbol: "MS", companyName: "Morgan Stanley", price: 89.85, changePercent: -3.48, holdingChange: 1.65, holdingPercentage: 5.20, portfolioWeight: 9.4, institutionId: "jpmorgan" },
  { symbol: "BAC", companyName: "Bank of America", price: 38.12, changePercent: 4.25, holdingChange: 1.25, holdingPercentage: 4.80, portfolioWeight: 8.6, institutionId: "jpmorgan" },
  { symbol: "C", companyName: "Citigroup Inc", price: 59.40, changePercent: -3.65, holdingChange: 0.95, holdingPercentage: 3.90, portfolioWeight: 7.0, institutionId: "jpmorgan" },
  { symbol: "WFC", companyName: "Wells Fargo", price: 52.85, changePercent: -4.03, holdingChange: 0.65, holdingPercentage: 3.20, portfolioWeight: 5.8, institutionId: "jpmorgan" },

  // State Street Holdings (道富)
  { symbol: "SPY", companyName: "SPDR S&P 500 ETF", price: 512.40, changePercent: -1.09, holdingChange: 1.45, holdingPercentage: 15.80, portfolioWeight: 28.4, institutionId: "statestreet" },
  { symbol: "IVV", companyName: "iShares Core S&P 500", price: 512.85, changePercent: -1.03, holdingChange: 1.35, holdingPercentage: 12.40, portfolioWeight: 22.3, institutionId: "statestreet" },
  { symbol: "VTI", companyName: "Vanguard Total Stock", price: 249.85, changePercent: 2.08, holdingChange: 1.25, holdingPercentage: 8.90, portfolioWeight: 16.0, institutionId: "statestreet" },
  { symbol: "EFA", companyName: "iShares MSCI EAFE", price: 79.45, changePercent: 3.53, holdingChange: 0.85, holdingPercentage: 6.20, portfolioWeight: 11.2, institutionId: "statestreet" },
  { symbol: "AGG", companyName: "iShares Core US Agg", price: 103.25, changePercent: -2.26, holdingChange: 0.45, holdingPercentage: 4.80, portfolioWeight: 8.6, institutionId: "statestreet" },
  { symbol: "GLD", companyName: "SPDR Gold Trust", price: 185.45, changePercent: 0.95, holdingChange: 0.25, holdingPercentage: 3.50, portfolioWeight: 6.3, institutionId: "statestreet" },

  // Oaktree Holdings (橡樹資本) - 按持倉變化排序
  { symbol: "NVDA", companyName: "NVIDIA Corp", price: 875.40, changePercent: -2.11, holdingChange: 1.2, holdingPercentage: 3.10, portfolioWeight: 5.6, institutionId: "oaktree" },
  { symbol: "AMD", companyName: "Advanced Micro Devices", price: 182.15, changePercent: 1.39, holdingChange: 1.1, holdingPercentage: 1.25, portfolioWeight: 2.3, institutionId: "oaktree" },
  { symbol: "META", companyName: "Meta Platforms", price: 505.18, changePercent: -2.26, holdingChange: 0.9, holdingPercentage: 2.20, portfolioWeight: 4.0, institutionId: "oaktree" },
  { symbol: "AAPL", companyName: "Apple Inc", price: 190.12, changePercent: 4.60, holdingChange: 0.8, holdingPercentage: 4.25, portfolioWeight: 7.7, institutionId: "oaktree" },
  { symbol: "GOOGL", companyName: "Alphabet Inc A", price: 154.33, changePercent: -3.05, holdingChange: 0.6, holdingPercentage: 2.40, portfolioWeight: 4.3, institutionId: "oaktree" },
  { symbol: "MSFT", companyName: "Microsoft Corp", price: 421.88, changePercent: 0.39, holdingChange: 0.5, holdingPercentage: 3.90, portfolioWeight: 7.0, institutionId: "oaktree" },

  // Scion Asset Management Holdings (Scion資產) - Michael Burry
  { symbol: "BABA", companyName: "Alibaba Group", price: 78.45, changePercent: -1.85, holdingChange: 5.45, holdingPercentage: 12.80, portfolioWeight: 23.0, institutionId: "scion" },
  { symbol: "JD", companyName: "JD.com Inc", price: 28.90, changePercent: 2.15, holdingChange: 3.85, holdingPercentage: 8.50, portfolioWeight: 15.3, institutionId: "scion" },
  { symbol: "GEO", companyName: "Geo Group Inc", price: 8.45, changePercent: -0.95, holdingChange: 2.65, holdingPercentage: 6.20, portfolioWeight: 11.2, institutionId: "scion" },
  { symbol: "CXW", companyName: "CoreCivic Inc", price: 12.85, changePercent: 1.45, holdingChange: 2.15, holdingPercentage: 5.40, portfolioWeight: 9.7, institutionId: "scion" },
  { symbol: "BIDU", companyName: "Baidu Inc", price: 98.20, changePercent: -2.35, holdingChange: 1.85, holdingPercentage: 4.80, portfolioWeight: 8.6, institutionId: "scion" },
  { symbol: "GOOG", companyName: "Alphabet Inc C", price: 155.90, changePercent: 0.75, holdingChange: 1.25, holdingPercentage: 3.90, portfolioWeight: 7.0, institutionId: "scion" },

  // Gates Foundation Holdings (蓋茲基金會)
  { symbol: "BRK.B", companyName: "Berkshire Hathaway B", price: 385.20, changePercent: 1.25, holdingChange: 0.85, holdingPercentage: 18.50, portfolioWeight: 33.3, institutionId: "gates" },
  { symbol: "WM", companyName: "Waste Management", price: 185.45, changePercent: 0.65, holdingChange: 2.15, holdingPercentage: 12.40, portfolioWeight: 22.3, institutionId: "gates" },
  { symbol: "CNI", companyName: "Canadian National Railway", price: 108.75, changePercent: -1.15, holdingChange: 1.85, holdingPercentage: 9.80, portfolioWeight: 17.6, institutionId: "gates" },
  { symbol: "CAT", companyName: "Caterpillar Inc", price: 288.90, changePercent: 2.45, holdingChange: 1.45, holdingPercentage: 8.20, portfolioWeight: 14.8, institutionId: "gates" },
  { symbol: "DE", companyName: "Deere & Company", price: 378.45, changePercent: -0.85, holdingChange: 1.25, holdingPercentage: 6.90, portfolioWeight: 12.4, institutionId: "gates" },
  { symbol: "FDX", companyName: "FedEx Corp", price: 245.80, changePercent: 1.95, holdingChange: 0.95, holdingPercentage: 5.40, portfolioWeight: 9.7, institutionId: "gates" },
];

// 獲取隨機機構列表
export function getRandomInstitutions(count: number = 10): Institution[] {
  const shuffled = [...institutions].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

// 獲取特定機構的持股
export function getInstitutionHoldings(institutionId: string): InstitutionalHolding[] {
  return institutionalHoldingsData
    .filter(holding => holding.institutionId === institutionId)
    .sort((a, b) => b.holdingChange - a.holdingChange); // 預設按持倉變化降序排列
}

// 獲取機構信息
export function getInstitutionById(id: string): Institution | undefined {
  return institutions.find(inst => inst.id === id);
}