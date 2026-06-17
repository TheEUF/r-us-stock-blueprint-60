/**
 * 股票搜尋自訂 Hook
 * 使用 TanStack Query 管理股票搜尋狀態
 */

import { useQuery } from '@tanstack/react-query';
import { searchStock, getPopularSearches, SearchResult } from '@/services/searchService';

/**
 * 使用股票搜尋 Hook
 * @param query 搜尋關鍵字
 * @param enabled 是否啟用查詢（預設為 true）
 * @returns TanStack Query 查詢結果
 */
export function useStockSearch(query: string, enabled: boolean = true) {
  return useQuery<SearchResult[], Error>({
    queryKey: ['stockSearch', query],
    queryFn: () => searchStock(query, 10),
    enabled: enabled && query.trim().length > 0, // 只有在有查詢字串時才執行
    staleTime: 5 * 60 * 1000, // 5 分鐘內的資料視為新鮮
    gcTime: 10 * 60 * 1000, // 10 分鐘後清除快取
  });
}

/**
 * 使用熱門搜尋 Hook
 * @returns 熱門搜尋股票列表
 */
export function usePopularSearches() {
  return useQuery<SearchResult[], Error>({
    queryKey: ['popularSearches'],
    queryFn: () => Promise.resolve(getPopularSearches()),
    staleTime: Infinity, // 熱門搜尋不會過期
    gcTime: Infinity,
  });
}

