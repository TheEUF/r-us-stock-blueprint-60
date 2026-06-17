/**
 * useIncomeStatement Hook
 * 使用 React Query 管理損益表資料的狀態
 */

import { useQuery } from '@tanstack/react-query';
import { getIncomeStatement } from '../services/financialService';
import type { IncomeStatement } from '../models/financial';

/**
 * 使用損益表資料的 Hook
 * @param symbol 股票代號
 * @param period 期間類型（annual 或 quarter）
 * @param limit 返回數量限制
 * @returns React Query 的查詢結果
 */
export function useIncomeStatement(
  symbol: string,
  period: 'annual' | 'quarter' = 'annual',
  limit: number = 5
) {
  return useQuery<IncomeStatement[], Error>({
    queryKey: ['incomeStatement', symbol, period, limit],
    queryFn: () => getIncomeStatement(symbol, period, limit),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    gcTime: 1000 * 60 * 60 * 48, // 48 小時
    enabled: !!symbol, // 只有當 symbol 存在時才執行查詢
  });
}

