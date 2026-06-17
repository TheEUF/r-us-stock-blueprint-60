/**
 * 目標價格共識 Hook
 * 獲取分析師對股票的目標價格共識
 */

import { useQuery } from '@tanstack/react-query';

/**
 * 目標價格共識數據結構
 */
export interface PriceTargetConsensus {
  symbol: string;
  targetHigh: number;
  targetLow: number;
  targetConsensus: number;
  targetMedian: number;
}

/**
 * 獲取目標價格共識數據
 */
async function fetchPriceTarget(symbol: string): Promise<PriceTargetConsensus | null> {
  const apiKey = import.meta.env.VITE_FMP_API_KEY;
  const url = `https://financialmodelingprep.com/api/v4/price-target-consensus?symbol=${symbol}&apikey=${apiKey}`;
  
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Failed to fetch price target');
  }
  
  const data: PriceTargetConsensus[] = await response.json();
  
  return data && data.length > 0 ? data[0] : null;
}

/**
 * 使用目標價格共識 Hook
 */
export function usePriceTarget(symbol: string) {
  return useQuery({
    queryKey: ['priceTarget', symbol],
    queryFn: () => fetchPriceTarget(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: !!symbol,
  });
}

