/**
 * Key Metrics Service
 * 提供股票關鍵財務指標資料
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * 關鍵財務指標介面
 */
export interface KeyMetrics {
  symbol: string;
  date: string;
  calendarYear: string;
  period: string;
  
  // 估值指標
  revenuePerShare: number;
  netIncomePerShare: number;
  operatingCashFlowPerShare: number;
  freeCashFlowPerShare: number;
  cashPerShare: number;
  bookValuePerShare: number;
  tangibleBookValuePerShare: number;
  shareholdersEquityPerShare: number;
  interestDebtPerShare: number;
  marketCap: number;
  enterpriseValue: number;
  peRatio: number;
  priceToSalesRatio: number;
  pocfratio: number;
  pfcfRatio: number;
  pbRatio: number;  // 市淨率
  ptbRatio: number;
  evToSales: number;
  enterpriseValueOverEBITDA: number;
  evToOperatingCashFlow: number;
  evToFreeCashFlow: number;
  earningsYield: number;
  freeCashFlowYield: number;
  debtToEquity: number;
  debtToAssets: number;
  netDebtToEBITDA: number;
  currentRatio: number;
  interestCoverage: number;
  incomeQuality: number;
  dividendYield: number;  // 股息率
  payoutRatio: number;
  salesGeneralAndAdministrativeToRevenue: number;
  researchAndDdevelopementToRevenue: number;
  intangiblesToTotalAssets: number;
  capexToOperatingCashFlow: number;
  capexToRevenue: number;
  capexToDepreciation: number;
  stockBasedCompensationToRevenue: number;
  grahamNumber: number;
  roic: number;
  returnOnTangibleAssets: number;
  grahamNetNet: number;
  workingCapital: number;
  tangibleAssetValue: number;
  netCurrentAssetValue: number;
  investedCapital: number;
  averageReceivables: number;
  averagePayables: number;
  averageInventory: number;
  daysSalesOutstanding: number;
  daysPayablesOutstanding: number;
  daysOfInventoryOnHand: number;
  receivablesTurnover: number;
  payablesTurnover: number;
  inventoryTurnover: number;
  roe: number;
  capexPerShare: number;
}

/**
 * 取得股票的關鍵財務指標
 * @param symbol 股票代號
 * @param limit 返回筆數,預設為 1 (最新一筆)
 * @returns 關鍵財務指標陣列
 */
export async function getKeyMetrics(
  symbol: string,
  limit: number = 1
): Promise<KeyMetrics[]> {
  try {
    const url = buildApiUrl(`/key-metrics/${symbol}`, {
      limit: limit.toString()
    });
    
    const data = await fetchApi<KeyMetrics[]>(url);
    
    if (!data || data.length === 0) {
      console.warn(`No key metrics data found for ${symbol}`);
      return [];
    }
    
    return data;
  } catch (error) {
    console.error('Error fetching key metrics:', error);
    throw error;
  }
}

/**
 * 取得股票的最新關鍵財務指標
 * @param symbol 股票代號
 * @returns 最新的關鍵財務指標,如果沒有資料則返回 null
 */
export async function getLatestKeyMetrics(
  symbol: string
): Promise<KeyMetrics | null> {
  try {
    const data = await getKeyMetrics(symbol, 1);
    return data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error('Error fetching latest key metrics:', error);
    return null;
  }
}

