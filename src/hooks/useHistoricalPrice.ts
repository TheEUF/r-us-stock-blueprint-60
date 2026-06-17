import { useQuery } from '@tanstack/react-query';

const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;
const FMP_BASE_URL = 'https://financialmodelingprep.com/api/v3';

interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  adjClose: number;
  volume: number;
  unadjustedVolume: number;
  change: number;
  changePercent: number;
  vwap: number;
  label: string;
  changeOverTime: number;
}

interface HistoricalPriceResponse {
  symbol: string;
  historical: HistoricalPrice[];
}

export const useHistoricalPrice = (symbol: string) => {
  return useQuery({
    queryKey: ['historicalPrice', symbol],
    queryFn: async () => {
      const response = await fetch(
        `${FMP_BASE_URL}/historical-price-full/${symbol}?apikey=${FMP_API_KEY}`
      );
      
      if (!response.ok) {
        throw new Error('Failed to fetch historical price data');
      }
      
      const data: HistoricalPriceResponse = await response.json();
      
      // 返回所有可用的历史数据
      return {
        symbol: data.symbol,
        historical: data.historical || []
      };
    },
    enabled: !!symbol,
    staleTime: 1000 * 60 * 60, // 1 hour
  });
};

