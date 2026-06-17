export interface AnalystStock {
  symbol: string;
  name: string;
  price: number;
  changePercent: number;
  analystScore: number;
  recommendation: string;
  targetPrice?: number;
}

export const analystStocks: Record<string, AnalystStock[]> = {
  buy: [
    {
      symbol: "NVDA",
      name: "NVIDIA Corp",
      price: 290.23,
      changePercent: 2.45,
      analystScore: 92.6,
      recommendation: "買進",
      targetPrice: 320.00
    },
    {
      symbol: "AAPL",
      name: "Apple Inc",
      price: 185.42,
      changePercent: 1.23,
      analystScore: 88.4,
      recommendation: "買進",
      targetPrice: 200.00
    },
    {
      symbol: "MSFT",
      name: "Microsoft Corp",
      price: 378.91,
      changePercent: 0.89,
      analystScore: 91.2,
      recommendation: "買進",
      targetPrice: 400.00
    },
    {
      symbol: "GOOGL",
      name: "Alphabet Inc",
      price: 142.56,
      changePercent: 1.67,
      analystScore: 87.8,
      recommendation: "買進",
      targetPrice: 160.00
    },
    {
      symbol: "AMZN",
      name: "Amazon.com Inc",
      price: 156.78,
      changePercent: 2.11,
      analystScore: 85.9,
      recommendation: "買進",
      targetPrice: 180.00
    }
  ],
  outperform: [
    {
      symbol: "TSLA",
      name: "Tesla Inc",
      price: 248.42,
      changePercent: 3.24,
      analystScore: 82.7,
      recommendation: "表現佳",
      targetPrice: 280.00
    },
    {
      symbol: "META",
      name: "Meta Platforms",
      price: 512.73,
      changePercent: 1.45,
      analystScore: 84.3,
      recommendation: "表現佳",
      targetPrice: 550.00
    },
    {
      symbol: "NFLX",
      name: "Netflix Inc",
      price: 485.61,
      changePercent: 0.92,
      analystScore: 80.5,
      recommendation: "表現佳",
      targetPrice: 520.00
    },
    {
      symbol: "AMD",
      name: "Advanced Micro Devices",
      price: 142.78,
      changePercent: 4.23,
      analystScore: 89.1,
      recommendation: "表現佳",
      targetPrice: 160.00
    },
    {
      symbol: "CRM",
      name: "Salesforce Inc",
      price: 268.45,
      changePercent: 2.67,
      analystScore: 83.7,
      recommendation: "表現佳",
      targetPrice: 300.00
    }
  ],
  hold: [
    {
      symbol: "ORCL",
      name: "Oracle Corp",
      price: 118.92,
      changePercent: 1.89,
      analystScore: 79.4,
      recommendation: "持有",
      targetPrice: 125.00
    },
    {
      symbol: "ADBE",
      name: "Adobe Inc",
      price: 558.73,
      changePercent: 1.34,
      analystScore: 86.2,
      recommendation: "持有",
      targetPrice: 580.00
    },
    {
      symbol: "NOW",
      name: "ServiceNow Inc",
      price: 724.56,
      changePercent: 2.98,
      analystScore: 88.9,
      recommendation: "持有",
      targetPrice: 750.00
    },
    {
      symbol: "PLTR",
      name: "Palantir Technologies",
      price: 28.67,
      changePercent: 5.67,
      analystScore: 75.8,
      recommendation: "持有",
      targetPrice: 32.00
    },
    {
      symbol: "SNOW",
      name: "Snowflake Inc",
      price: 165.43,
      changePercent: 3.45,
      analystScore: 77.6,
      recommendation: "持有",
      targetPrice: 175.00
    }
  ],
  underperform: [
    {
      symbol: "INTC",
      name: "Intel Corp",
      price: 24.67,
      changePercent: -2.14,
      analystScore: 65.4,
      recommendation: "表現差",
      targetPrice: 22.00
    },
    {
      symbol: "IBM",
      name: "IBM Corp",
      price: 178.23,
      changePercent: -1.56,
      analystScore: 62.8,
      recommendation: "表現差",
      targetPrice: 170.00
    },
    {
      symbol: "GE",
      name: "General Electric",
      price: 112.45,
      changePercent: -0.89,
      analystScore: 58.9,
      recommendation: "表現差",
      targetPrice: 105.00
    },
    {
      symbol: "F",
      name: "Ford Motor Co",
      price: 10.87,
      changePercent: -3.24,
      analystScore: 55.2,
      recommendation: "表現差",
      targetPrice: 9.50
    }
  ],
  sell: [
    {
      symbol: "T",
      name: "AT&T Inc",
      price: 18.94,
      changePercent: -1.78,
      analystScore: 52.6,
      recommendation: "賣出",
      targetPrice: 16.00
    },
    {
      symbol: "VZ",
      name: "Verizon Communications",
      price: 40.23,
      changePercent: -0.67,
      analystScore: 57.3,
      recommendation: "賣出",
      targetPrice: 35.00
    },
    {
      symbol: "WBA",
      name: "Walgreens Boots Alliance",
      price: 22.45,
      changePercent: -2.34,
      analystScore: 48.7,
      recommendation: "賣出",
      targetPrice: 18.00
    },
    {
      symbol: "DIS",
      name: "Walt Disney Co",
      price: 95.67,
      changePercent: -1.23,
      analystScore: 51.2,
      recommendation: "賣出",
      targetPrice: 85.00
    }
  ]
};