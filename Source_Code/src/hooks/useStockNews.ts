import { useQuery } from '@tanstack/react-query';
import { getStockNews, type StockNews } from '../services/newsService';

/**
 * 使用股票新聞的 React Query hook
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @param page 頁碼（預設 0）
 * @returns React Query 結果
 */
export function useStockNews(symbol: string, limit: number = 20, page: number = 0) {
  return useQuery<StockNews[], Error>({
    queryKey: ['stockNews', symbol, limit, page],
    queryFn: () => getStockNews(symbol, limit, page),
    staleTime: 5 * 60 * 1000, // 5 分鐘
    gcTime: 10 * 60 * 1000, // 10 分鐘（原 cacheTime）
    refetchOnWindowFocus: true,
    refetchOnMount: true,
    enabled: !!symbol, // 只有當 symbol 存在時才執行查詢
  });
}

