/**
 * 股票詳情 Service
 * 負責獲取個股的詳細資訊，包括報價、公司資料、歷史價格等
 */

import { buildApiUrl, fetchApi } from './apiConfig';
import { StockQuote, CompanyProfile, HistoricalPrice, IntradayPrice, KeyMetrics } from '../models/stock';

/**
 * 獲取股票即時報價
 * @param symbol 股票代號
 * @returns 股票報價資訊
 */
export async function getStockQuote(symbol: string): Promise<StockQuote> {
  const url = buildApiUrl(`/quote/${symbol}`);
  const data = await fetchApi<StockQuote[]>(url);
  
  if (!data || data.length === 0) {
    throw new Error(`No data found for symbol: ${symbol}`);
  }
  
  return data[0];
}

/**
 * 獲取公司基本資料
 * @param symbol 股票代號
 * @returns 公司基本資料
 */
export async function getCompanyProfile(symbol: string): Promise<CompanyProfile> {
  const url = buildApiUrl(`/profile/${symbol}`);
  const data = await fetchApi<CompanyProfile[]>(url);
  
  if (!data || data.length === 0) {
    throw new Error(`No data found for symbol: ${symbol}`);
  }
  
  return data[0];
}

/**
 * 獲取關鍵財務指標
 * @param symbol 股票代號
 * @param period 期間類型（annual 或 quarter）
 * @param limit 返回數量限制
 * @returns 關鍵財務指標陣列
 */
export async function getKeyMetrics(
  symbol: string,
  period: 'annual' | 'quarter' = 'annual',
  limit: number = 10
): Promise<KeyMetrics[]> {
  const url = buildApiUrl(`/key-metrics/${symbol}`, { period, limit });
  const data = await fetchApi<KeyMetrics[]>(url);
  
  return data;
}

/**
 * 獲取歷史價格數據（日線）
 * @param symbol 股票代號
 * @param from 開始日期（YYYY-MM-DD）
 * @param to 結束日期（YYYY-MM-DD）
 * @returns 歷史價格數據陣列
 */
export async function getHistoricalPrice(
  symbol: string,
  from?: string,
  to?: string
): Promise<HistoricalPrice[]> {
  const params: Record<string, string> = {};
  if (from) params.from = from;
  if (to) params.to = to;
  
  const url = buildApiUrl(`/historical-price-full/${symbol}`, params);
  const response = await fetchApi<{ symbol: string; historical: HistoricalPrice[] }>(url);
  
  return response.historical || [];
}

/**
 * 獲取盤中價格數據
 * @param symbol 股票代號
 * @param interval 時間間隔（1min, 5min, 15min, 30min, 1hour, 4hour）
 * @param from 開始日期時間
 * @param to 結束日期時間
 * @returns 盤中價格數據陣列
 */
export async function getIntradayPrice(
  symbol: string,
  interval: '1min' | '5min' | '15min' | '30min' | '1hour' | '4hour' = '5min',
  from?: string,
  to?: string
): Promise<IntradayPrice[]> {
  const params: Record<string, string> = {};
  if (from) params.from = from;
  if (to) params.to = to;
  
  const url = buildApiUrl(`/historical-chart/${interval}/${symbol}`, params);
  const data = await fetchApi<IntradayPrice[]>(url);
  
  return data;
}

