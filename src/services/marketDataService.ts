/**
 * 市場數據 Service
 * 負責獲取市場相關的數據，包括指數報價、活躍股票、漲跌幅排行等
 */

import { buildApiUrl, fetchApi } from './apiConfig';
import { StockQuote, ActiveStock } from '../models/stock';

/**
 * 獲取指數報價
 * @param symbol 指數代號（如 ^DJI, ^GSPC, ^IXIC, ^SOX）
 * @returns 指數報價資訊
 */
export async function getIndexQuote(symbol: string): Promise<StockQuote> {
  const url = buildApiUrl(`/quote/${symbol}`);
  const data = await fetchApi<StockQuote[]>(url);
  
  if (!data || data.length === 0) {
    throw new Error(`No data found for symbol: ${symbol}`);
  }
  
  return data[0];
}

/**
 * 批次獲取多個指數報價
 * @param symbols 指數代號陣列
 * @returns 指數報價資訊陣列
 */
export async function getBatchIndexQuotes(symbols: string[]): Promise<StockQuote[]> {
  const symbolsParam = symbols.join(',');
  const url = buildApiUrl(`/quote/${symbolsParam}`);
  const data = await fetchApi<StockQuote[]>(url);
  
  return data;
}

/**
 * 獲取成交量最大的股票
 * @returns 活躍股票列表
 */
export async function getMostActiveStocks(): Promise<ActiveStock[]> {
  const url = buildApiUrl('/stock_market/actives');
  const data = await fetchApi<ActiveStock[]>(url);
  
  return data;
}

/**
 * 獲取漲幅最大的股票
 * @returns 漲幅最大股票列表
 */
export async function getGainerStocks(): Promise<ActiveStock[]> {
  const url = buildApiUrl('/stock_market/gainers');
  const data = await fetchApi<ActiveStock[]>(url);
  
  return data;
}

/**
 * 獲取跌幅最大的股票
 * @returns 跌幅最大股票列表
 */
export async function getLoserStocks(): Promise<ActiveStock[]> {
  const url = buildApiUrl('/stock_market/losers');
  const data = await fetchApi<ActiveStock[]>(url);
  
  return data;
}

/**
 * 歷史價格資料格式
 */
interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

/**
 * 獲取指數的歷史價格（近5日）
 * @param symbol 指數代號（如 ^DJI, ^GSPC, ^IXIC, ^SOX）
 * @returns 歷史價格資料陣列（最近5筆）
 */
export async function getIndexHistoricalPrices(symbol: string): Promise<number[]> {
  try {
    const url = buildApiUrl(`/historical-chart/1day/${symbol}`, {}, false); // 使用 v3 API
    const data = await fetchApi<HistoricalPrice[]>(url);
    
    if (!data || data.length === 0) {
      return [];
    }
    
    // 取最近 5 筆資料的收盤價
    const prices = data
      .slice(0, 5)
      .reverse() // 反轉以便最舊的在前
      .map(item => item.close);
    
    return prices;
  } catch (error) {
    console.error('Error fetching historical prices:', error);
    return [];
  }
}

