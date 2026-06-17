/**
 * 交易熱門股票自訂 Hook
 * 使用 TanStack Query 管理交易熱門股票狀態
 */

import { useQuery } from '@tanstack/react-query';
import { getMostActiveStocks, MostActiveStock } from '@/services/mostActiveService';

/**
 * 使用交易熱門股票 Hook
 * @param limit 返回結果數量限制(預設 10)
 * @returns TanStack Query 結果
 */
export function useMostActiveStocks(limit: number = 10) {
  return useQuery<MostActiveStock[], Error>({
    queryKey: ['mostActiveStocks', limit],
    queryFn: () => getMostActiveStocks(limit),
    staleTime: 5 * 60 * 1000, // 5 分鐘後資料視為過期
    refetchInterval: 5 * 60 * 1000, // 每 5 分鐘自動重新取得
  });
}

