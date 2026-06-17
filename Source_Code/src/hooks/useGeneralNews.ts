import { useQuery } from '@tanstack/react-query';
import { getLatestStockNews, type StockNews } from '../services/newsService';

/**
 * 使用最新市場新聞的 React Query hook
 * @param limit 限制筆數（預設 50）
 * @param page 頁碼（預設 0）
 * @returns React Query 結果
 */
export function useGeneralNews(limit: number = 50, page: number = 0) {
  return useQuery<StockNews[], Error>({
    queryKey: ['generalNews', limit, page],
    queryFn: () => getLatestStockNews(limit, page),
    staleTime: 5 * 60 * 1000, // 5 分鐘
    gcTime: 10 * 60 * 1000, // 10 分鐘（原 cacheTime）
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  });
}
