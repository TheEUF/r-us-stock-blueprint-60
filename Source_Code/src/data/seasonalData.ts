export interface SeasonalStock {
  symbol: string;
  name: string;
  price: number;
  averageReturn: number; // 平均報酬率 (%)
  winRate: number; // 勝率 (%)
  maxGain: number; // 最大漲幅 (%)
  maxLoss: number; // 最大跌幅 (%)
  volatility: number; // 波動度 (%)
  industry: string; // 產業分類
}

export const seasonalStocks: Record<number, SeasonalStock[]> = {
  1: [ // January
    {
      symbol: "NVDA",
      name: "NVIDIA Corp",
      price: 290.23,
      averageReturn: 8.42,
      winRate: 82,
      maxGain: 15.6,
      maxLoss: -8.2,
      volatility: 12.4,
      industry: "半導體"
    },
    {
      symbol: "AAPL",
      name: "Apple Inc", 
      price: 185.42,
      averageReturn: 6.78,
      winRate: 76,
      maxGain: 12.3,
      maxLoss: -6.8,
      volatility: 9.7,
      industry: "科技硬體"
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp",
      price: 378.91,
      averageReturn: 5.34,
      winRate: 79,
      maxGain: 10.8,
      maxLoss: -5.4,
      volatility: 8.2,
      industry: "軟體服務"
    },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc",
      price: 156.78,
      averageReturn: 4.92,
      winRate: 73,
      maxGain: 9.6,
      maxLoss: -7.1,
      volatility: 11.3,
      industry: "電子商務"
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc",
      price: 142.56,
      averageReturn: 4.56,
      winRate: 71,
      maxGain: 8.9,
      maxLoss: -6.2,
      volatility: 10.1,
      industry: "網路服務"
    }
  ],
  2: [ // February
    {
      symbol: "META",
      name: "Meta Platforms",
      price: 512.73,
      averageReturn: 7.23,
      winRate: 78,
      maxGain: 13.2,
      maxLoss: -7.8,
      volatility: 14.6,
      industry: "社群媒體"
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc",
      price: 248.42,
      averageReturn: 6.45,
      winRate: 74,
      maxGain: 18.9,
      maxLoss: -12.3,
      volatility: 22.1,
      industry: "電動車"
    },
    {
      symbol: "NFLX",
      name: "Netflix Inc",
      price: 485.61,
      averageReturn: 5.67,
      winRate: 72,
      maxGain: 11.4,
      maxLoss: -8.7,
      volatility: 16.8,
      industry: "串流媒體"
    },
    {
      symbol: "AMD",
      name: "Advanced Micro Devices",
      price: 142.78,
      averageReturn: 8.91,
      winRate: 81,
      maxGain: 16.7,
      maxLoss: -9.2,
      volatility: 18.3,
      industry: "半導體"
    },
    {
      symbol: "CRM",
      name: "Salesforce Inc",
      price: 268.45,
      averageReturn: 4.34,
      winRate: 69,
      maxGain: 9.8,
      maxLoss: -6.4,
      volatility: 13.2,
      industry: "軟體服務"
    }
  ],
  3: [ // March
    {
      symbol: "ORCL",
      name: "Oracle Corp",
      price: 118.92,
      averageReturn: 9.12,
      winRate: 85,
      maxGain: 14.8,
      maxLoss: -6.9,
      volatility: 11.7,
      industry: "企業軟體"
    },
    {
      symbol: "ADBE",
      name: "Adobe Inc",
      price: 558.73,
      averageReturn: 7.89,
      winRate: 80,
      maxGain: 12.6,
      maxLoss: -5.8,
      volatility: 9.4,
      industry: "創意軟體"
    },
    {
      symbol: "NOW",
      name: "ServiceNow Inc",
      price: 724.56,
      averageReturn: 6.23,
      winRate: 77,
      maxGain: 10.2,
      maxLoss: -7.1,
      volatility: 13.5,
      industry: "雲端服務"
    },
    {
      symbol: "SNOW",
      name: "Snowflake Inc",
      price: 165.43,
      averageReturn: 5.45,
      winRate: 73,
      maxGain: 11.8,
      maxLoss: -8.3,
      volatility: 15.2,
      industry: "數據平台"
    },
    {
      symbol: "PLTR",
      name: "Palantir Technologies",
      price: 28.67,
      averageReturn: 12.34,
      winRate: 88,
      maxGain: 22.1,
      maxLoss: -9.7,
      volatility: 19.6,
      industry: "數據分析"
    }
  ],
  4: [ // April
    {
      symbol: "AAPL",
      name: "Apple Inc",
      price: 185.42,
      averageReturn: 5.67,
      winRate: 75,
      maxGain: 9.8,
      maxLoss: -5.2,
      volatility: 8.9,
      industry: "科技硬體"
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp",
      price: 378.91,
      averageReturn: 4.89,
      winRate: 73,
      maxGain: 8.4,
      maxLoss: -4.7,
      volatility: 7.6,
      industry: "軟體服務"
    },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc",
      price: 156.78,
      averageReturn: 6.12,
      winRate: 78,
      maxGain: 11.3,
      maxLoss: -6.8,
      volatility: 10.4,
      industry: "電子商務"
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc",
      price: 142.56,
      averageReturn: 3.45,
      winRate: 68,
      maxGain: 7.2,
      maxLoss: -5.9,
      volatility: 9.8,
      industry: "網路服務"
    }
  ],
  5: [ // May
    {
      symbol: "TSLA",
      name: "Tesla Inc",
      price: 248.42,
      averageReturn: -2.34,
      winRate: 45,
      maxGain: 8.7,
      maxLoss: -15.2,
      volatility: 24.8,
      industry: "電動車"
    },
    {
      symbol: "META",
      name: "Meta Platforms",
      price: 512.73,
      averageReturn: 3.67,
      winRate: 67,
      maxGain: 7.9,
      maxLoss: -8.4,
      volatility: 16.3,
      industry: "社群媒體"
    },
    {
      symbol: "NFLX",
      name: "Netflix Inc", 
      price: 485.61,
      averageReturn: 2.89,
      winRate: 62,
      maxGain: 6.8,
      maxLoss: -9.1,
      volatility: 14.7,
      industry: "串流媒體"
    }
  ],
  6: [ // June
    {
      symbol: "NVDA",
      name: "NVIDIA Corp",
      price: 290.23,
      averageReturn: 11.23,
      winRate: 91,
      maxGain: 18.4,
      maxLoss: -7.8,
      volatility: 13.2,
      industry: "半導體"
    },
    {
      symbol: "AMD",
      name: "Advanced Micro Devices",
      price: 142.78,
      averageReturn: 9.45,
      winRate: 86,
      maxGain: 15.7,
      maxLoss: -6.9,
      volatility: 17.8,
      industry: "半導體"
    },
    {
      symbol: "AAPL",
      name: "Apple Inc",
      price: 185.42,
      averageReturn: 4.56,
      winRate: 72,
      maxGain: 8.3,
      maxLoss: -5.6,
      volatility: 9.1,
      industry: "科技硬體"
    }
  ],
  7: [ // July
    {
      symbol: "CRM",
      name: "Salesforce Inc",
      price: 268.45,
      averageReturn: 6.78,
      winRate: 79,
      maxGain: 11.2,
      maxLoss: -6.3,
      volatility: 12.8,
      industry: "軟體服務"
    },
    {
      symbol: "ORCL",
      name: "Oracle Corp",
      price: 118.92,
      averageReturn: 5.23,
      winRate: 74,
      maxGain: 9.6,
      maxLoss: -5.7,
      volatility: 10.4,
      industry: "企業軟體"
    },
    {
      symbol: "ADBE",
      name: "Adobe Inc",
      price: 558.73,
      averageReturn: 4.12,
      winRate: 71,
      maxGain: 8.1,
      maxLoss: -4.9,
      volatility: 8.7,
      industry: "創意軟體"
    }
  ],
  8: [ // August
    {
      symbol: "NOW",
      name: "ServiceNow Inc",
      price: 724.56,
      averageReturn: 7.89,
      winRate: 82,
      maxGain: 13.4,
      maxLoss: -7.2,
      volatility: 14.1,
      industry: "雲端服務"
    },
    {
      symbol: "SNOW",
      name: "Snowflake Inc",
      price: 165.43,
      averageReturn: 6.45,
      winRate: 78,
      maxGain: 11.8,
      maxLoss: -8.1,
      volatility: 15.6,
      industry: "數據平台"
    },
    {
      symbol: "PLTR",
      name: "Palantir Technologies",
      price: 28.67,
      averageReturn: 8.91,
      winRate: 84,
      maxGain: 16.3,
      maxLoss: -9.4,
      volatility: 18.9,
      industry: "數據分析"
    }
  ],
  9: [ // September
    {
      symbol: "MSFT",
      name: "Microsoft Corp",
      price: 378.91,
      averageReturn: -1.23,
      winRate: 48,
      maxGain: 4.7,
      maxLoss: -8.9,
      volatility: 11.2,
      industry: "軟體服務"
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc",  
      price: 142.56,
      averageReturn: -0.89,
      winRate: 52,
      maxGain: 3.8,
      maxLoss: -7.6,
      volatility: 10.8,
      industry: "網路服務"
    },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc",
      price: 156.78,
      averageReturn: 2.34,
      winRate: 64,
      maxGain: 6.9,
      maxLoss: -5.2,
      volatility: 9.4,
      industry: "電子商務"
    }
  ],
  10: [ // October
    {
      symbol: "META",
      name: "Meta Platforms",
      price: 512.73,
      averageReturn: 8.45,
      winRate: 83,
      maxGain: 14.7,
      maxLoss: -6.8,
      volatility: 13.9,
      industry: "社群媒體"
    },
    {
      symbol: "NFLX",
      name: "Netflix Inc",
      price: 485.61,
      averageReturn: 6.78,
      winRate: 79,
      maxGain: 12.3,
      maxLoss: -7.4,
      volatility: 15.2,
      industry: "串流媒體"
    },
    {
      symbol: "TSLA",
      name: "Tesla Inc",
      price: 248.42,
      averageReturn: 5.23,
      winRate: 75,
      maxGain: 11.6,
      maxLoss: -8.7,
      volatility: 20.4,
      industry: "電動車"
    }
  ],
  11: [ // November
    {
      symbol: "AAPL",
      name: "Apple Inc",
      price: 185.42,
      averageReturn: 9.12,
      winRate: 87,
      maxGain: 15.3,
      maxLoss: -6.7,
      volatility: 10.8,
      industry: "科技硬體"
    },
    {
      symbol: "NVDA",
      name: "NVIDIA Corp",
      price: 290.23,
      averageReturn: 7.89,
      winRate: 81,
      maxGain: 13.6,
      maxLoss: -7.2,
      volatility: 12.4,
      industry: "半導體"
    },
    {
      symbol: "AMD", 
      name: "Advanced Micro Devices",
      price: 142.78,
      averageReturn: 6.45,
      winRate: 78,
      maxGain: 11.8,
      maxLoss: -8.1,
      volatility: 16.7,
      industry: "半導體"
    }
  ],
  12: [ // December
    {
      symbol: "CRM",
      name: "Salesforce Inc",
      price: 268.45,
      averageReturn: 10.34,
      winRate: 89,
      maxGain: 16.8,
      maxLoss: -5.9,
      volatility: 11.7,
      industry: "軟體服務"
    },
    {
      symbol: "ORCL",
      name: "Oracle Corp",
      price: 118.92,
      averageReturn: 8.67,
      winRate: 85,
      maxGain: 14.2,
      maxLoss: -6.3,
      volatility: 10.9,
      industry: "企業軟體"
    },
    {
      symbol: "ADBE",
      name: "Adobe Inc",
      price: 558.73,
      averageReturn: 7.23,
      winRate: 82,
      maxGain: 12.6,
      maxLoss: -5.7,
      volatility: 9.8,
      industry: "創意軟體"
    },
    {
      symbol: "NOW",
      name: "ServiceNow Inc",
      price: 724.56,
      averageReturn: 5.89,
      winRate: 76,
      maxGain: 10.4,
      maxLoss: -6.8,
      volatility: 13.2,
      industry: "雲端服務"
    }
  ]
};