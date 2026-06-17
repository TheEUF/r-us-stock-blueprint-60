export interface EarningsCall {
  id: string;
  symbol: string;
  companyName: string;
  date: string;
  quarter: string;
  year: number;
  country: string;
  industry: string;
  summary: {
    oneLine: string;
    keyPoints: string[];
    opportunities: string[];
    risks: string[];
  };
  financialMetrics: {
    revenue: number;
    revenueYoY: number;
    revenueQoQ: number;
    grossMargin: number;
    operatingMargin: number;
    eps: number;
  };
  transcript: string;
  stockPrice: number;
  priceChange: number;
  priceChangePercent: number;
}

export interface EarningsCallFilters {
  country: string;
  dateRange: string;
  industry: string;
  sortBy: string;
}
