export interface MomentumStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  industry: string;
  returns: {
    oneWeek: number;    // 1周漲跌幅
    oneMonth: number;   // 1個月
    threeMonths: number; // 3個月
    sixMonths: number;  // 6個月
    oneYear: number;    // 1年
  };
  distanceFromHigh: number; // 距高點
  sharpeRatio: number;      // 夏普比率
  sortinoRatio: number;     // 索提諾比率
}

export const momentumStocks: MomentumStock[] = [
  {
    symbol: "NVDA",
    name: "NVIDIA Corp",
    price: 878.45,
    change: 12.67,
    changePercent: 1.42,
    industry: "科技",
    returns: {
      oneWeek: 3.2,
      oneMonth: 8.5,
      threeMonths: 15.7,
      sixMonths: 22.4,
      oneYear: 85.3
    },
    distanceFromHigh: -1.2,
    sharpeRatio: 1.85,
    sortinoRatio: 2.12
  },
  {
    symbol: "AMD",
    name: "Advanced Micro Devices",
    price: 152.34,
    change: -3.45,
    changePercent: -2.21,
    industry: "科技",
    returns: {
      oneWeek: -1.8,
      oneMonth: 5.2,
      threeMonths: 12.1,
      sixMonths: 18.9,
      oneYear: 67.8
    },
    distanceFromHigh: -4.5,
    sharpeRatio: 1.58,
    sortinoRatio: 1.89
  },
  {
    symbol: "TSLA",
    name: "Tesla Inc",
    price: 208.91,
    change: 8.45,
    changePercent: 4.22,
    industry: "消費",
    returns: {
      oneWeek: 6.8,
      oneMonth: 12.4,
      threeMonths: -2.1,
      sixMonths: 8.7,
      oneYear: 45.2
    },
    distanceFromHigh: -3.7,
    sharpeRatio: 1.45,
    sortinoRatio: 1.67
  },
  {
    symbol: "AAPL",
    name: "Apple Inc",
    price: 185.42,
    change: 2.34,
    changePercent: 1.28,
    industry: "科技",
    returns: {
      oneWeek: 1.5,
      oneMonth: 3.8,
      threeMonths: 8.2,
      sixMonths: 12.6,
      oneYear: 28.4
    },
    distanceFromHigh: -2.1,
    sharpeRatio: 1.32,
    sortinoRatio: 1.56
  },
  {
    symbol: "MSFT",
    name: "Microsoft Corp",
    price: 378.91,
    change: 4.12,
    changePercent: 1.10,
    industry: "科技",
    returns: {
      oneWeek: 2.1,
      oneMonth: 4.5,
      threeMonths: 9.8,
      sixMonths: 15.2,
      oneYear: 32.7
    },
    distanceFromHigh: -1.8,
    sharpeRatio: 1.41,
    sortinoRatio: 1.63
  },
  {
    symbol: "GOOGL",
    name: "Alphabet Inc",
    price: 142.56,
    change: 1.89,
    changePercent: 1.34,
    industry: "科技",
    returns: {
      oneWeek: 1.2,
      oneMonth: 2.8,
      threeMonths: 6.4,
      sixMonths: 11.3,
      oneYear: 24.6
    },
    distanceFromHigh: -3.2,
    sharpeRatio: 1.28,
    sortinoRatio: 1.48
  },
  {
    symbol: "AMZN",
    name: "Amazon.com Inc",
    price: 156.78,
    change: 3.21,
    changePercent: 2.09,
    industry: "消費",
    returns: {
      oneWeek: 2.8,
      oneMonth: 5.6,
      threeMonths: 11.2,
      sixMonths: 18.7,
      oneYear: 35.8
    },
    distanceFromHigh: -2.5,
    sharpeRatio: 1.36,
    sortinoRatio: 1.59
  },
  {
    symbol: "META",
    name: "Meta Platforms",
    price: 512.73,
    change: 8.45,
    changePercent: 1.68,
    industry: "科技",
    returns: {
      oneWeek: 4.2,
      oneMonth: 7.8,
      threeMonths: 14.6,
      sixMonths: 22.1,
      oneYear: 48.3
    },
    distanceFromHigh: -1.5,
    sharpeRatio: 1.52,
    sortinoRatio: 1.74
  }
];

export const industries = [
  "全部",
  "科技",
  "消費",
  "金融",
  "工業",
  "醫療",
  "能源",
  "材料",
  "通訊",
  "公用事業"
];

export function getMomentumStocksByIndustry(industry: string): MomentumStock[] {
  if (industry === "全部") {
    return momentumStocks;
  }
  return momentumStocks.filter(stock => stock.industry === industry);
}
