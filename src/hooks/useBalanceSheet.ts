import { useQuery } from '@tanstack/react-query';
import { getBalanceSheet } from '../services/financialService';

/**
 * 取得資產負債表資料的 React Query hook
 * @param symbol 股票代號
 * @param period 期間類型（quarter 或 annual）
 * @param limit 返回數量
 */
export function useBalanceSheet(symbol: string, period: 'quarter' | 'annual' = 'quarter', limit: number = 20) {
  return useQuery({
    queryKey: ['balanceSheet', symbol, period, limit],
    queryFn: () => getBalanceSheet(symbol, period, limit),
    staleTime: 24 * 60 * 60 * 1000, // 24 hours
    gcTime: 48 * 60 * 60 * 1000, // 48 hours
    enabled: !!symbol,
  });
}

