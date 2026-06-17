import { useQuery } from '@tanstack/react-query';
import { FinancialRatios } from '../models/financial';

const API_KEY = import.meta.env.VITE_FMP_API_KEY;
const BASE_URL = 'https://financialmodelingprep.com/api/v3';

export const useFinancialRatios = (symbol: string) => {
  return useQuery<FinancialRatios[]>({
    queryKey: ['financialRatios', symbol],
    queryFn: async () => {
      const response = await fetch(
        `${BASE_URL}/ratios/${symbol}?period=quarter&limit=40&apikey=${API_KEY}`
      );
      if (!response.ok) {
        throw new Error('Failed to fetch financial ratios');
      }
      return response.json();
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

