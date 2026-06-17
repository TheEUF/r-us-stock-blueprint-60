/**
 * 分析師評級 Hook
 * 獲取股票的分析師評級數據
 */

import { useQuery } from '@tanstack/react-query';

/**
 * 分析師評級數據結構
 */
export interface AnalystRatings {
  symbol: string;
  date: string;
  analystRatingsStrongBuy: number;
  analystRatingsbuy: number;
  analystRatingsHold: number;
  analystRatingsSell: number;
  analystRatingsStrongSell: number;
}

/**
 * 獲取分析師評級數據
 */
async function fetchAnalystRatings(symbol: string): Promise<AnalystRatings | null> {
  const apiKey = import.meta.env.VITE_FMP_API_KEY;
  const url = `https://financialmodelingprep.com/api/v3/analyst-stock-recommendations/${symbol}?apikey=${apiKey}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch analyst ratings');
  }
  
  const data: AnalystRatings[] = await response.json();
  
  // 返回最新的評級數據
  return data && data.length > 0 ? data[0] : null;
}

/**
 * 使用分析師評級 Hook
 */
export function useAnalystRatings(symbol: string) {
  return useQuery({
    queryKey: ['analystRatings', symbol],
    queryFn: () => fetchAnalystRatings(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: !!symbol,
  });
}

