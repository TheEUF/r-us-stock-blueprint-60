/**
 * 財務報表 Service
 * 負責獲取公司的財務報表數據，包括資產負債表、損益表、現金流量表
 */

import { buildApiUrl, fetchApi } from './apiConfig';
import { BalanceSheet, IncomeStatement, CashFlowStatement } from '../models/financial';

/**
 * 獲取資產負債表
 * @param symbol 股票代號
 * @param period 期間類型（annual 或 quarter）
 * @param limit 返回數量限制
 * @returns 資產負債表數據陣列
 */
export async function getBalanceSheet(
  symbol: string,
  period: 'annual' | 'quarter' = 'quarter',
  limit: number = 10
): Promise<BalanceSheet[]> {
  const url = buildApiUrl(`/balance-sheet-statement/${symbol}`, { period, limit });
  const data = await fetchApi<BalanceSheet[]>(url);
  
  return data;
}

/**
 * 獲取損益表
 * @param symbol 股票代號
 * @param period 期間類型（annual 或 quarter）
 * @param limit 返回數量限制
 * @returns 損益表數據陣列
 */
export async function getIncomeStatement(
  symbol: string,
  period: 'annual' | 'quarter' = 'quarter',
  limit: number = 10
): Promise<IncomeStatement[]> {
  const url = buildApiUrl(`/income-statement/${symbol}`, { period, limit });
  const data = await fetchApi<IncomeStatement[]>(url);
  
  return data;
}

/**
 * 獲取現金流量表
 * @param symbol 股票代號
 * @param period 期間類型（annual 或 quarter）
 * @param limit 返回數量限制
 * @returns 現金流量表數據陣列
 */
export async function getCashFlowStatement(
  symbol: string,
  period: 'annual' | 'quarter' = 'quarter',
  limit: number = 10
): Promise<CashFlowStatement[]> {
  const url = buildApiUrl(`/cash-flow-statement/${symbol}`, { period, limit });
  const data = await fetchApi<CashFlowStatement[]>(url);
  
  return data;
}

/**
 * 計算 QoQ（Quarter over Quarter）增長率
 * @param current 當前季度數值
 * @param previous 前一季度數值
 * @returns 增長率（百分比）
 */
export function calculateQoQGrowth(current: number, previous: number): number {
  if (previous === 0) return 0;
  return ((current - previous) / Math.abs(previous)) * 100;
}

/**
 * 計算財務報表的 QoQ 增長率
 * @param data 財務報表數據陣列（按時間降序排列）
 * @param field 要計算增長率的欄位名稱
 * @returns 包含增長率的數據陣列
 */
export function calculateFinancialQoQ<T extends Record<string, any>>(
  data: T[],
  field: keyof T
): Array<T & { qoqGrowth: number }> {
  return data.map((item, index) => {
    if (index === data.length - 1) {
      // 最後一筆數據沒有前一季度可比較
      return { ...item, qoqGrowth: 0 };
    }
    
    const current = item[field] as number;
    const previous = data[index + 1][field] as number;
    const qoqGrowth = calculateQoQGrowth(current, previous);
    
    return { ...item, qoqGrowth };
  });
}

