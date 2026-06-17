export const marketIndices = [
  {
    name: "道瓊工業",
    symbol: "DJIA",
    price: "39,475.90",
    change: 123.45,
    changePercent: 0.31,
    chartData: [39200, 39350, 39280, 39420, 39475]
  },
  {
    name: "標普500",
    symbol: "S&P 500",
    price: "5,021.84",
    change: -15.22,
    changePercent: -0.30,
    chartData: [5050, 5040, 5020, 5035, 5022]
  },
  {
    name: "那斯達克",
    symbol: "NASDAQ",
    price: "15,781.25",
    change: 89.33,
    changePercent: 0.57,
    chartData: [15700, 15750, 15720, 15780, 15781]
  },
  {
    name: "費城半導體",
    symbol: "SOX",
    price: "4,982.17",
    change: -67.82,
    changePercent: -1.34,
    chartData: [5080, 5020, 4980, 5010, 4982]
  }
];

export const stockCategories = [
  { id: "hot", name: "交易熱門" },
  { id: "analyst", name: "分析師排行" },
  { id: "strength", name: "五力排行" },
  { id: "momentum", name: "動能排行" }
];

export const stockData = {
  hot: [
    { symbol: "AAPL", name: "Apple Inc.", price: 181.52, change: 2.34, changePercent: 1.31, turnover: 8.5, logo: "https://logo.clearbit.com/apple.com" },
    { symbol: "NVDA", name: "NVIDIA Corp", price: 878.45, change: -12.67, changePercent: -1.42, turnover: 12.3, logo: "https://logo.clearbit.com/nvidia.com" },
    { symbol: "MSFT", name: "Microsoft Corp", price: 411.23, change: 5.78, changePercent: 1.43, turnover: 5.7, logo: "https://logo.clearbit.com/microsoft.com" },
    { symbol: "GOOGL", name: "Alphabet Inc", price: 142.89, change: 1.45, changePercent: 1.02, turnover: 7.2, logo: "https://logo.clearbit.com/google.com" },
    { symbol: "AMZN", name: "Amazon.com Inc", price: 159.87, change: -2.11, changePercent: -1.30, turnover: 9.8, logo: "https://logo.clearbit.com/amazon.com" },
    { symbol: "TSLA", name: "Tesla Inc", price: 208.91, change: 8.45, changePercent: 4.22, turnover: 15.6, logo: "https://logo.clearbit.com/tesla.com" },
    { symbol: "META", name: "Meta Platforms", price: 488.72, change: 7.23, changePercent: 1.50, turnover: 6.9, logo: "https://logo.clearbit.com/meta.com" },
    { symbol: "AMD", name: "Advanced Micro Dev", price: 152.34, change: -3.45, changePercent: -2.21, turnover: 11.2, logo: "https://logo.clearbit.com/amd.com" }
  ],
  analyst: [
    { symbol: "NVDA", name: "NVIDIA Corp", price: 878.45, change: -12.67, changePercent: -1.42, analystScore: 95, logo: "https://logo.clearbit.com/nvidia.com" },
    { symbol: "AAPL", name: "Apple Inc.", price: 181.52, change: 2.34, changePercent: 1.31, analystScore: 92, logo: "https://logo.clearbit.com/apple.com" },
    { symbol: "MSFT", name: "Microsoft Corp", price: 411.23, change: 5.78, changePercent: 1.43, analystScore: 88, logo: "https://logo.clearbit.com/microsoft.com" },
    { symbol: "GOOGL", name: "Alphabet Inc", price: 142.89, change: 1.45, changePercent: 1.02, analystScore: 85, logo: "https://logo.clearbit.com/google.com" },
    { symbol: "META", name: "Meta Platforms", price: 488.72, change: 7.23, changePercent: 1.50, analystScore: 82, logo: "https://logo.clearbit.com/meta.com" },
    { symbol: "AMZN", name: "Amazon.com Inc", price: 159.87, change: -2.11, changePercent: -1.30, analystScore: 79, logo: "https://logo.clearbit.com/amazon.com" },
    { symbol: "TSLA", name: "Tesla Inc", price: 208.91, change: 8.45, changePercent: 4.22, analystScore: 76, logo: "https://logo.clearbit.com/tesla.com" },
    { symbol: "AMD", name: "Advanced Micro Dev", price: 152.34, change: -3.45, changePercent: -2.21, analystScore: 73, logo: "https://logo.clearbit.com/amd.com" }
  ],
  strength: [
    { symbol: "TSLA", name: "Tesla Inc", price: 208.91, change: 8.45, changePercent: 4.22, fiveForcesScore: 89, logo: "https://logo.clearbit.com/tesla.com" },
    { symbol: "META", name: "Meta Platforms", price: 488.72, change: 7.23, changePercent: 1.50, fiveForcesScore: 86, logo: "https://logo.clearbit.com/meta.com" },
    { symbol: "AAPL", name: "Apple Inc.", price: 181.52, change: 2.34, changePercent: 1.31, fiveForcesScore: 84, logo: "https://logo.clearbit.com/apple.com" },
    { symbol: "MSFT", name: "Microsoft Corp", price: 411.23, change: 5.78, changePercent: 1.43, fiveForcesScore: 81, logo: "https://logo.clearbit.com/microsoft.com" },
    { symbol: "GOOGL", name: "Alphabet Inc", price: 142.89, change: 1.45, changePercent: 1.02, fiveForcesScore: 78, logo: "https://logo.clearbit.com/google.com" },
    { symbol: "NVDA", name: "NVIDIA Corp", price: 878.45, change: -12.67, changePercent: -1.42, fiveForcesScore: 75, logo: "https://logo.clearbit.com/nvidia.com" },
    { symbol: "AMZN", name: "Amazon.com Inc", price: 159.87, change: -2.11, changePercent: -1.30, fiveForcesScore: 72, logo: "https://logo.clearbit.com/amazon.com" },
    { symbol: "AMD", name: "Advanced Micro Dev", price: 152.34, change: -3.45, changePercent: -2.21, fiveForcesScore: 69, logo: "https://logo.clearbit.com/amd.com" }
  ],
  momentum: [
    { symbol: "TSLA", name: "Tesla Inc", price: 208.91, change: 8.45, changePercent: 4.22, sharpeRatio: 1.85, weeklyChangePercent: 12.4, logo: "https://logo.clearbit.com/tesla.com" },
    { symbol: "NVDA", name: "NVIDIA Corp", price: 878.45, change: -12.67, changePercent: -1.42, sharpeRatio: 1.72, weeklyChangePercent: -5.8, logo: "https://logo.clearbit.com/nvidia.com" },
    { symbol: "AMD", name: "Advanced Micro Dev", price: 152.34, change: -3.45, changePercent: -2.21, sharpeRatio: 1.58, weeklyChangePercent: -8.2, logo: "https://logo.clearbit.com/amd.com" },
    { symbol: "META", name: "Meta Platforms", price: 488.72, change: 7.23, changePercent: 1.50, sharpeRatio: 1.45, weeklyChangePercent: 6.9, logo: "https://logo.clearbit.com/meta.com" },
    { symbol: "AAPL", name: "Apple Inc.", price: 181.52, change: 2.34, changePercent: 1.31, sharpeRatio: 1.38, weeklyChangePercent: 3.2, logo: "https://logo.clearbit.com/apple.com" },
    { symbol: "MSFT", name: "Microsoft Corp", price: 411.23, change: 5.78, changePercent: 1.43, sharpeRatio: 1.25, weeklyChangePercent: 4.1, logo: "https://logo.clearbit.com/microsoft.com" },
    { symbol: "GOOGL", name: "Alphabet Inc", price: 142.89, change: 1.45, changePercent: 1.02, sharpeRatio: 1.12, weeklyChangePercent: 2.8, logo: "https://logo.clearbit.com/google.com" },
    { symbol: "AMZN", name: "Amazon.com Inc", price: 159.87, change: -2.11, changePercent: -1.30, sharpeRatio: 0.98, weeklyChangePercent: -3.5, logo: "https://logo.clearbit.com/amazon.com" }
  ]
};