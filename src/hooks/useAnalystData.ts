/**
 * 分析師資料 React Query Hook
 */

import { useQuery } from '@tanstack/react-query';
import {
  getAnalystEstimates,
  getAnalystGrades,
  type AnalystEstimate,
  type AnalystGrade,
} from '../services/analystService';

/**
 * 取得分析師預估資料
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 5）
 * @returns React Query 結果
 * 
 * @example
 * const { data, isLoading, error } = useAnalystEstimates('AAPL', 5);
 */
export function useAnalystEstimates(symbol: string, limit: number = 5) {
  return useQuery<AnalystEstimate[], Error>({
    queryKey: ['analystEstimates', symbol, limit],
    queryFn: () => getAnalystEstimates(symbol, limit),
    staleTime: 24 * 60 * 60 * 1000, // 24 小時
    gcTime: 48 * 60 * 60 * 1000, // 48 小時 (原 cacheTime)
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    enabled: !!symbol, // 只有在有 symbol 時才執行查詢
  });
}

/**
 * 取得分析師評級資料
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @returns React Query 結果
 * 
 * @example
 * const { data, isLoading, error } = useAnalystGrades('AAPL', 20);
 */
export function useAnalystGrades(symbol: string, limit: number = 20) {
  return useQuery<AnalystGrade[], Error>({
    queryKey: ['analystGrades', symbol, limit],
    queryFn: () => getAnalystGrades(symbol, limit),
    staleTime: 24 * 60 * 60 * 1000, // 24 小時
    gcTime: 48 * 60 * 60 * 1000, // 48 小時 (原 cacheTime)
    refetchOnWindowFocus: false,
    refetchOnMount: true,
    enabled: !!symbol, // 只有在有 symbol 時才執行查詢
  });
}

