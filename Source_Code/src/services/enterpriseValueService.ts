/**
 * 企業價值和機構持股 Service
 * 負責處理企業價值和機構投資人持股相關的 API 請求
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * FMP Enterprise Value API 回應格式
 */
export interface EnterpriseValue {
  symbol: string;
  date: string;
  stockPrice: number;
  numberOfShares: number;
  marketCapitalization: number;
  minusCashAndCashEquivalents: number;
  addTotalDebt: number;
  enterpriseValue: number;
}

/**
 * FMP Institutional Holder API 回應格式
 */
export interface InstitutionalHolder {
  holder: string;
  shares: number;
  dateReported: string;
  change: number;
}

/**
 * 獲取企業價值
 */
export async function getEnterpriseValue(symbol: string): Promise<EnterpriseValue | null> {
  try {
    const url = buildApiUrl(`/enterprise-values/${symbol}`, { limit: 1 }, false);
    const values = await fetchApi<EnterpriseValue[]>(url);
    
    if (!values || values.length === 0) {
      return null;
    }
    
    return values[0];
  } catch (error) {
    console.error('Error fetching enterprise value:', error);
    return null;
  }
}

/**
 * 獲取機構投資人持股
 */
export async function getInstitutionalHolders(symbol: string): Promise<InstitutionalHolder[]> {
  try {
    const url = buildApiUrl(`/institutional-holder/${symbol}`, {}, false);
    const holders = await fetchApi<InstitutionalHolder[]>(url);
    
    return holders || [];
  } catch (error) {
    console.error('Error fetching institutional holders:', error);
    return [];
  }
}

/**
 * 計算機構投資人持股比例
 */
export async function getInstitutionalOwnershipPercentage(
  symbol: string,
  sharesOutstanding: number
): Promise<number> {
  try {
    const holders = await getInstitutionalHolders(symbol);
    
    if (holders.length === 0 || sharesOutstanding === 0) {
      return 0;
    }
    
    // 加總所有機構持股
    const totalInstitutionalShares = holders.reduce((sum, holder) => sum + holder.shares, 0);
    
    // 計算百分比
    const percentage = (totalInstitutionalShares / sharesOutstanding) * 100;
    
    return percentage;
  } catch (error) {
    console.error('Error calculating institutional ownership percentage:', error);
    return 0;
  }
}

/**
 * 獲取歷史價格資料（用於計算 3 個月平均成交量）
 */
export interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
  vwap: number;
}

export async function getHistoricalPrices(
  symbol: string,
  from: string,
  to: string
): Promise<HistoricalPrice[]> {
  try {
    const url = buildApiUrl(`/historical-price-full/${symbol}`, { from, to }, false);
    const response = await fetchApi<{ symbol: string; historical: HistoricalPrice[] }>(url);
    
    return response?.historical || [];
  } catch (error) {
    console.error('Error fetching historical prices:', error);
    return [];
  }
}

/**
 * 計算 3 個月平均日均量
 */
export async function getThreeMonthAvgVolume(symbol: string): Promise<number> {
  try {
    // 計算 3 個月前的日期
    const to = new Date();
    const from = new Date();
    from.setMonth(from.getMonth() - 3);
    
    const fromStr = from.toISOString().split('T')[0];
    const toStr = to.toISOString().split('T')[0];
    
    const historicalPrices = await getHistoricalPrices(symbol, fromStr, toStr);
    
    if (historicalPrices.length === 0) {
      return 0;
    }
    
    // 計算平均成交量
    const totalVolume = historicalPrices.reduce((sum, day) => sum + day.volume, 0);
    const avgVolume = totalVolume / historicalPrices.length;
    
    return Math.round(avgVolume);
  } catch (error) {
    console.error('Error calculating 3-month average volume:', error);
    return 0;
  }
}

