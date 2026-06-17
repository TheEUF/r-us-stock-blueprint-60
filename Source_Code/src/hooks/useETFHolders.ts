/**
 * ETF 持股資料 React Query Hook
 */

import { useQuery } from '@tanstack/react-query';
import { getETFHoldersWithQuotes, type ETFHolderWithQuote } from '../services/etfService';

/**
 * 取得持有特定股票的 ETF 列表（包含報價資訊）
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @returns React Query 結果
 * 
 * @example
 * const { data, isLoading, error } = useETFHolders('AAPL', 10);
 */
export function useETFHolders(symbol: string, limit: number = 20) {
  return useQuery<ETFHolderWithQuote[], Error>({
    queryKey: ['etfHolders', symbol, limit],
    queryFn: () => getETFHoldersWithQuotes(symbol, limit),
    staleTime: 5 * 60 * 1000, // 5 分鐘
    gcTime: 10 * 60 * 1000, // 10 分鐘 (原 cacheTime)
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    enabled: !!symbol, // 只有在有 symbol 時才執行查詢
  });
}

