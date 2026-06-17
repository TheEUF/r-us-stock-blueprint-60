/**
 * 財務成長數據 Hook
 * 獲取公司的營收成長率、EPS 成長率等成長指標
 */

import { useQuery } from '@tanstack/react-query';

/**
 * 財務成長數據接口
 */
export interface FinancialGrowth {
  symbol: string;
  date: string;
  calendarYear: string;
  period: string;
  revenueGrowth: number;
  grossProfitGrowth: number;
  ebitgrowth: number;
  operatingIncomeGrowth: number;
  netIncomeGrowth: number;
  epsgrowth: number;
  epsdilutedGrowth: number;
  weightedAverageSharesGrowth: number;
  weightedAverageSharesDilutedGrowth: number;
  dividendsperShareGrowth: number;
  operatingCashFlowGrowth: number;
  freeCashFlowGrowth: number;
  tenYRevenueGrowthPerShare: number;
  fiveYRevenueGrowthPerShare: number;
  threeYRevenueGrowthPerShare: number;
  tenYOperatingCFGrowthPerShare: number;
  fiveYOperatingCFGrowthPerShare: number;
  threeYOperatingCFGrowthPerShare: number;
  tenYNetIncomeGrowthPerShare: number;
  fiveYNetIncomeGrowthPerShare: number;
  threeYNetIncomeGrowthPerShare: number;
  tenYShareholdersEquityGrowthPerShare: number;
  fiveYShareholdersEquityGrowthPerShare: number;
  threeYShareholdersEquityGrowthPerShare: number;
  tenYDividendperShareGrowthPerShare: number;
  fiveYDividendperShareGrowthPerShare: number;
  threeYDividendperShareGrowthPerShare: number;
  receivablesGrowth: number;
  inventoryGrowth: number;
  assetGrowth: number;
  bookValueperShareGrowth: number;
  debtGrowth: number;
  rdexpenseGrowth: number;
  sgaexpensesGrowth: number;
}

/**
 * 獲取財務成長數據
 */
async function fetchFinancialGrowth(symbol: string): Promise<FinancialGrowth | null> {
  const apiKey = import.meta.env.VITE_FMP_API_KEY;
  const url = `https://financialmodelingprep.com/api/v3/financial-growth/${symbol}?apikey=${apiKey}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    
    // 返回最新的財務成長數據（通常是第一筆）
    return data && data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error(`Error fetching financial growth for ${symbol}:`, error);
    return null;
  }
}

/**
 * 使用財務成長數據 Hook
 */
export function useFinancialGrowth(symbol: string) {
  return useQuery<FinancialGrowth | null, Error>({
    queryKey: ['financialGrowth', symbol],
    queryFn: () => fetchFinancialGrowth(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: !!symbol,
  });
}

