import { useQuery } from '@tanstack/react-query';
import { getFMPArticles, type FMPArticle } from '../services/newsService';

/**
 * 使用 FMP 文章的 React Query hook
 * @param limit 限制筆數（預設 20）
 * @param page 頁碼（預設 0）
 * @returns React Query 結果
 */
export function useFMPArticles(limit: number = 20, page: number = 0) {
  return useQuery<FMPArticle[], Error>({
    queryKey: ['fmpArticles', limit, page],
    queryFn: () => getFMPArticles(limit, page),
    staleTime: 5 * 60 * 1000, // 5 分鐘
    gcTime: 10 * 60 * 1000, // 10 分鐘（原 cacheTime）
    refetchOnWindowFocus: false,
    refetchOnMount: true,
  });
}
