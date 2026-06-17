import { Stock } from "@/components/PortfolioContent";

export const portfolioStocks: Stock[] = [
  {
    id: "1",
    symbol: "AAPL",
    name: "Apple Inc.",
    quantity: 100,
    costPrice: 150.00,
    currentPrice: 182.31,
    marketValue: 18231.00,
    unrealizedGain: 3231.00,
    unrealizedGainPct: 21.54,
  },
  {
    id: "2", 
    symbol: "NVDA",
    name: "NVIDIA Corporation",
    quantity: 50,
    costPrice: 220.50,
    currentPrice: 481.23,
    marketValue: 24061.50,
    unrealizedGain: 13036.50,
    unrealizedGainPct: 118.17,
  },
  {
    id: "3",
    symbol: "MSFT", 
    name: "Microsoft Corporation",
    quantity: 75,
    costPrice: 320.00,
    currentPrice: 378.85,
    marketValue: 28413.75,
    unrealizedGain: 4413.75,
    unrealizedGainPct: 18.39,
  },
];