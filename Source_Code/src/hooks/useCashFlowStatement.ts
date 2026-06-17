import { useQuery } from '@tanstack/react-query';
import { getCashFlowStatement } from '../services/financialService';

/**
 * React Query hook for fetching cash flow statement data
 * @param symbol - Stock symbol
 * @param period - 'annual' or 'quarter'
 * @param limit - Number of records to fetch
 */
export const useCashFlowStatement = (
  symbol: string,
  period: 'annual' | 'quarter' = 'quarter',
  limit: number = 20
) => {
  return useQuery({
    queryKey: ['cashFlowStatement', symbol, period, limit],
    queryFn: () => getCashFlowStatement(symbol, period, limit),
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
    gcTime: 1000 * 60 * 60 * 48, // 48 hours
    enabled: !!symbol,
  });
};

