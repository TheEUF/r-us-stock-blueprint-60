export interface ETFStock {
  id: string;
  ticker: string;
  name: string;
  price: number; // 股價
  changePercent: number; // 漲跌幅 (%)
  momentumScore: number; // 動能分數 (0-100)
  volume: number;
  turnover: number; // 成交金額 (億)
  performance1D: number; // 近1日績效 (%)
  performance1W: number; // 近1週績效 (%)
  performance1M: number; // 近1月績效 (%)
  performance1Y: number; // 近1年績效 (%)
  aum: number; // 資產規模 (億)
  managementFee: number; // 管理費用 (%)
}

export const etfStocks: ETFStock[] = [
  {
    id: "spy",
    ticker: "SPY",
    name: "SPDR S&P 500 ETF Trust",
    price: 456.78,
    changePercent: 0.78,
    momentumScore: 85,
    volume: 45687000,
    turnover: 209.8,
    performance1D: 0.78,
    performance1W: 2.34,
    performance1M: 5.67,
    performance1Y: 18.45,
    aum: 4123.5,
    managementFee: 0.09
  },
  {
    id: "qqq",
    ticker: "QQQ",
    name: "Invesco QQQ Trust",
    price: 387.92,
    changePercent: 1.23,
    momentumScore: 92,
    volume: 38942000,
    turnover: 156.7,
    performance1D: 1.23,
    performance1W: 3.45,
    performance1M: 7.89,
    performance1Y: 25.67,
    aum: 2345.8,
    managementFee: 0.20
  },
  {
    id: "vti",
    ticker: "VTI",
    name: "Vanguard Total Stock Market ETF",
    price: 234.56,
    changePercent: 0.65,
    momentumScore: 78,
    volume: 28456000,
    turnover: 87.3,
    performance1D: 0.65,
    performance1W: 2.10,
    performance1M: 4.98,
    performance1Y: 16.78,
    aum: 3456.7,
    managementFee: 0.03
  },
  {
    id: "ief",
    ticker: "IEF",
    name: "iShares 7-10 Year Treasury Bond ETF",
    price: 98.76,
    changePercent: -0.23,
    momentumScore: 45,
    volume: 15678000,
    turnover: 43.2,
    performance1D: -0.23,
    performance1W: -0.89,
    performance1M: 1.45,
    performance1Y: 3.67,
    aum: 1234.5,
    managementFee: 0.15
  },
  {
    id: "gld",
    ticker: "GLD",
    name: "SPDR Gold Shares",
    price: 189.45,
    changePercent: 0.34,
    momentumScore: 62,
    volume: 12345000,
    turnover: 28.9,
    performance1D: 0.34,
    performance1W: 1.67,
    performance1M: -2.34,
    performance1Y: 8.90,
    aum: 987.6,
    managementFee: 0.40
  },
  {
    id: "arkk",
    ticker: "ARKK",
    name: "ARK Innovation ETF",
    price: 52.34,
    changePercent: 2.34,
    momentumScore: 88,
    volume: 23456000,
    turnover: 89.4,
    performance1D: 2.34,
    performance1W: 5.67,
    performance1M: 12.45,
    performance1Y: -8.90,
    aum: 456.7,
    managementFee: 0.75
  },
  {
    id: "xlk",
    ticker: "XLK",
    name: "Technology Select Sector SPDR Fund",
    price: 198.76,
    changePercent: 1.45,
    momentumScore: 94,
    volume: 18765000,
    turnover: 67.8,
    performance1D: 1.45,
    performance1W: 3.89,
    performance1M: 8.67,
    performance1Y: 28.45,
    aum: 678.9,
    managementFee: 0.10
  },
  {
    id: "xle",
    ticker: "XLE",
    name: "Energy Select Sector SPDR Fund",
    price: 87.65,
    changePercent: -1.23,
    momentumScore: 52,
    volume: 14567000,
    turnover: 45.6,
    performance1D: -1.23,
    performance1W: -2.45,
    performance1M: 3.67,
    performance1Y: 12.34,
    aum: 234.5,
    managementFee: 0.10
  },
  {
    id: "xlf",
    ticker: "XLF",
    name: "Financial Select Sector SPDR Fund",
    price: 39.89,
    changePercent: 0.89,
    momentumScore: 76,
    volume: 21234000,
    turnover: 78.9,
    performance1D: 0.89,
    performance1W: 2.67,
    performance1M: 6.78,
    performance1Y: 15.67,
    aum: 345.6,
    managementFee: 0.10
  },
  {
    id: "voo",
    ticker: "VOO",
    name: "Vanguard S&P 500 ETF",
    price: 421.33,
    changePercent: 0.76,
    momentumScore: 84,
    volume: 34567000,
    turnover: 125.4,
    performance1D: 0.76,
    performance1W: 2.33,
    performance1M: 5.65,
    performance1Y: 18.23,
    aum: 2987.4,
    managementFee: 0.03
  },
  {
    id: "iwm",
    ticker: "IWM",
    name: "iShares Russell 2000 ETF",
    price: 198.76,
    changePercent: 0.45,
    momentumScore: 68,
    volume: 16789000,
    turnover: 56.7,
    performance1D: 0.45,
    performance1W: 1.89,
    performance1M: 3.45,
    performance1Y: 9.87,
    aum: 567.8,
    managementFee: 0.19
  },
  {
    id: "efa",
    ticker: "EFA",
    name: "iShares MSCI EAFE ETF",
    price: 76.54,
    changePercent: 0.67,
    momentumScore: 71,
    volume: 19876000,
    turnover: 67.3,
    performance1D: 0.67,
    performance1W: 1.45,
    performance1M: 4.56,
    performance1Y: 11.23,
    aum: 789.4,
    managementFee: 0.32
  },
  {
    id: "tlt",
    ticker: "TLT",
    name: "iShares 20+ Year Treasury Bond ETF",
    price: 91.23,
    changePercent: -0.45,
    momentumScore: 38,
    volume: 11234000,
    turnover: 34.5,
    performance1D: -0.45,
    performance1W: -1.23,
    performance1M: 2.34,
    performance1Y: -2.45,
    aum: 456.7,
    managementFee: 0.15
  },
  {
    id: "vxus",
    ticker: "VXUS",
    name: "Vanguard Total International Stock ETF",
    price: 58.76,
    changePercent: 0.56,
    momentumScore: 64,
    volume: 8765000,
    turnover: 23.4,
    performance1D: 0.56,
    performance1W: 1.34,
    performance1M: 3.78,
    performance1Y: 8.90,
    aum: 654.3,
    managementFee: 0.08
  },
  {
    id: "vea",
    ticker: "VEA",
    name: "Vanguard FTSE Developed Markets ETF",
    price: 48.92,
    changePercent: 0.78,
    momentumScore: 72,
    volume: 13456000,
    turnover: 45.6,
    performance1D: 0.78,
    performance1W: 1.67,
    performance1M: 4.23,
    performance1Y: 10.45,
    aum: 987.6,
    managementFee: 0.05
  }
];

export type ETFSortMode = "popular" | "performance";

export function getSortedETFStocks(mode: ETFSortMode): ETFStock[] {
  const sorted = [...etfStocks];
  
  if (mode === "popular") {
    // 依成交量排序 (由高到低)
    return sorted.sort((a, b) => b.volume - a.volume);
  } else {
    // 依近1日績效排序 (由高到低)
    return sorted.sort((a, b) => b.performance1D - a.performance1D);
  }
}