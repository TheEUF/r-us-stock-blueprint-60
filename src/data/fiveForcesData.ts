export interface FiveForcesStock {
  symbol: string;
  name: string;
  price: number;
  change: number; // percentage
  fiveForceScore: number;
  industry: string;
  marketCap: number; // in billions
  fiveForces: {
    profitability: number;  // 獲利
    growth: number;         // 成長
    momentum: number;       // 動能
    value: number;          // 價值
    credit: number;         // 信用
  };
}

const mockFiveForcesStocks: FiveForcesStock[] = [
  { 
    symbol: "AAPL", 
    name: "Apple Inc.", 
    price: 181.52, 
    change: 2.34, 
    fiveForceScore: 95, 
    industry: "tech", 
    marketCap: 2800,
    fiveForces: { profitability: 95, growth: 90, momentum: 98, value: 92, credit: 100 }
  },
  { 
    symbol: "MSFT", 
    name: "Microsoft Corp.", 
    price: 378.91, 
    change: -1.23, 
    fiveForceScore: 78, 
    industry: "tech", 
    marketCap: 2800,
    fiveForces: { profitability: 75, growth: 70, momentum: 80, value: 85, credit: 80 }
  },
  { 
    symbol: "GOOGL", 
    name: "Alphabet Inc.", 
    price: 142.89, 
    change: 3.21, 
    fiveForceScore: 89, 
    industry: "tech", 
    marketCap: 1800,
    fiveForces: { profitability: 88, growth: 92, momentum: 90, value: 85, credit: 90 }
  },
  { 
    symbol: "AMZN", 
    name: "Amazon.com Inc.", 
    price: 159.87, 
    change: 0.81, 
    fiveForceScore: 72, 
    industry: "tech", 
    marketCap: 1600,
    fiveForces: { profitability: 80, growth: 60, momentum: 70, value: 75, credit: 75 }
  },
  { 
    symbol: "TSLA", 
    name: "Tesla Inc.", 
    price: 208.91, 
    change: -0.56, 
    fiveForceScore: 65, 
    industry: "tech", 
    marketCap: 650,
    fiveForces: { profitability: 70, growth: 55, momentum: 60, value: 70, credit: 70 }
  },
  { 
    symbol: "META", 
    name: "Meta Platforms Inc.", 
    price: 488.72, 
    change: 1.05, 
    fiveForceScore: 68, 
    industry: "tech", 
    marketCap: 1200,
    fiveForces: { profitability: 72, growth: 58, momentum: 65, value: 72, credit: 73 }
  },
  { 
    symbol: "NVDA", 
    name: "NVIDIA Corp.", 
    price: 878.45, 
    change: -0.87, 
    fiveForceScore: 62, 
    industry: "tech", 
    marketCap: 2100,
    fiveForces: { profitability: 68, growth: 50, momentum: 55, value: 68, credit: 70 }
  },
  { 
    symbol: "NFLX", 
    name: "Netflix Inc.", 
    price: 485.61, 
    change: 2.18,
    fiveForceScore: 75, 
    industry: "tech", 
    marketCap: 210,
    fiveForces: { profitability: 78, growth: 70, momentum: 80, value: 72, credit: 75 }
  },
  { 
    symbol: "AMD", 
    name: "Advanced Micro Devices Inc.", 
    price: 152.34, 
    change: 1.89, 
    fiveForceScore: 82, 
    industry: "tech", 
    marketCap: 250,
    fiveForces: { profitability: 85, growth: 80, momentum: 85, value: 78, credit: 82 }
  },
  { 
    symbol: "CRM", 
    name: "Salesforce Inc.", 
    price: 268.45, 
    change: -2.14, 
    fiveForceScore: 79, 
    industry: "tech", 
    marketCap: 260,
    fiveForces: { profitability: 82, growth: 75, momentum: 78, value: 80, credit: 80 }
  },
  { 
    symbol: "ADBE", 
    name: "Adobe Inc.", 
    price: 558.73, 
    change: 0.89, 
    fiveForceScore: 71, 
    industry: "tech", 
    marketCap: 250,
    fiveForces: { profitability: 75, growth: 65, momentum: 70, value: 72, credit: 73 }
  },
  { 
    symbol: "INTC", 
    name: "Intel Corp.", 
    price: 24.67, 
    change: -3.42, 
    fiveForceScore: 48, 
    industry: "tech", 
    marketCap: 100,
    fiveForces: { profitability: 45, growth: 40, momentum: 35, value: 55, credit: 65 }
  },
  { 
    symbol: "PYPL", 
    name: "PayPal Holdings Inc.", 
    price: 68.45, 
    change: 1.35, 
    fiveForceScore: 59, 
    industry: "finance", 
    marketCap: 75,
    fiveForces: { profitability: 65, growth: 45, momentum: 55, value: 60, credit: 70 }
  },
  { 
    symbol: "UBER", 
    name: "Uber Technologies Inc.", 
    price: 45.23, 
    change: -0.91, 
    fiveForceScore: 56, 
    industry: "tech", 
    marketCap: 90,
    fiveForces: { profitability: 62, growth: 40, momentum: 50, value: 58, credit: 70 }
  },
  { 
    symbol: "SPOT", 
    name: "Spotify Technology S.A.", 
    price: 198.50, 
    change: 2.76, 
    fiveForceScore: 64, 
    industry: "tech", 
    marketCap: 40,
    fiveForces: { profitability: 68, growth: 55, momentum: 70, value: 60, credit: 67 }
  }
];

interface CustomFilter {
  industry: string;
  marketCapMin: number | null;
  marketCapMax: number | null;
  strength: "strong" | "weak";
}

export function getFiveForcesStocks(
  filter: "strong" | "weak" | "custom",
  customFilter?: CustomFilter
): FiveForcesStock[] {
  let filteredStocks = [...mockFiveForcesStocks];

  if (filter === "strong") {
    // Show stocks with high five force scores (>= 70)
    filteredStocks = filteredStocks.filter(stock => stock.fiveForceScore >= 70);
    filteredStocks.sort((a, b) => b.fiveForceScore - a.fiveForceScore);
  } else if (filter === "weak") {
    // Show stocks with low five force scores (< 70)
    filteredStocks = filteredStocks.filter(stock => stock.fiveForceScore < 70);
    filteredStocks.sort((a, b) => a.fiveForceScore - b.fiveForceScore);
  } else if (filter === "custom" && customFilter) {
    // Apply custom filters
    if (customFilter.industry !== "all") {
      filteredStocks = filteredStocks.filter(stock => stock.industry === customFilter.industry);
    }

    if (customFilter.marketCapMin !== null) {
      filteredStocks = filteredStocks.filter(stock => stock.marketCap >= customFilter.marketCapMin!);
    }

    if (customFilter.marketCapMax !== null) {
      filteredStocks = filteredStocks.filter(stock => stock.marketCap <= customFilter.marketCapMax!);
    }

    // Apply strength filter
    if (customFilter.strength === "strong") {
      filteredStocks = filteredStocks.filter(stock => stock.fiveForceScore >= 70);
      filteredStocks.sort((a, b) => b.fiveForceScore - a.fiveForceScore);
    } else {
      filteredStocks = filteredStocks.filter(stock => stock.fiveForceScore < 70);
      filteredStocks.sort((a, b) => a.fiveForceScore - b.fiveForceScore);
    }
  }

  return filteredStocks;
}