/**
 * useStockDetail Hook
 * 使用 React Query 管理股票詳情資料的狀態
 */

import { useQuery } from '@tanstack/react-query';
import { getStockDetail, type StockDetail } from '@/services/stockQuoteService';
import { getLatestKeyMetrics, type KeyMetrics } from '@/services/keyMetricsService';

/**
 * 使用股票詳情資料的 Hook
 * @param symbol 股票代號
 * @param enabled 是否啟用查詢(預設為 true)
 * @returns React Query 查詢結果
 */
export function useStockDetail(symbol: string, enabled: boolean = true) {
  return useQuery<StockDetail | null>({
    queryKey: ['stockDetail', symbol],
    queryFn: () => getStockDetail(symbol),
    enabled: enabled && !!symbol,
    staleTime: Infinity, // 資料永不過期
    gcTime: Infinity, // 快取永不清除
    refetchInterval: false, // 關閉自動更新
    refetchOnWindowFocus: false, // 關閉視窗聚焦時更新
  });
}

/**
 * 使用股票關鍵財務指標的 Hook
 * @param symbol 股票代號
 * @param enabled 是否啟用查詢(預設為 true)
 * @returns React Query 查詢結果
 */
export function useKeyMetrics(symbol: string, enabled: boolean = true) {
  return useQuery<KeyMetrics | null>({
    queryKey: ['keyMetrics', symbol],
    queryFn: () => getLatestKeyMetrics(symbol),
    enabled: enabled && !!symbol,
    staleTime: 300000, // 5 分鐘內的資料視為新鮮
    gcTime: 600000, // 10 分鐘後清除快取
    refetchOnWindowFocus: false, // 財務指標不需要頻繁更新
  });
}

