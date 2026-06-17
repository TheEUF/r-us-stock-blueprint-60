/**
 * ETF 相關 API 服務
 * 提供 ETF 持股、股票曝險等資料
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * ETF 持有股票的資訊
 */
export interface ETFStockExposure {
  etfSymbol: string;           // ETF 代號
  assetExposure: string;        // 持有的股票代號
  sharesNumber: number;         // 持有股數
  weightPercentage: number;     // 持有佔比 (%)
  marketValue: number;          // 市值
}

/**
 * ETF 報價資訊
 */
export interface ETFQuote {
  symbol: string;
  name: string;
  price: number;
  changesPercentage: number;
  change: number;
  dayLow: number;
  dayHigh: number;
  yearHigh: number;
  yearLow: number;
  marketCap: number;
  priceAvg50: number;
  priceAvg200: number;
  volume: number;
  avgVolume: number;
  exchange: string;
  open: number;
  previousClose: number;
  eps: number;
  pe: number;
  earningsAnnouncement: string;
  sharesOutstanding: number;
  timestamp: number;
}

/**
 * 整合後的 ETF 持股資訊（包含報價）
 */
export interface ETFHolderWithQuote extends ETFStockExposure {
  etfName?: string;
  etfPrice?: number;
  etfChange?: number;
  etfChangesPercentage?: number;
}

/**
 * 取得持有特定股票的 ETF 列表
 * 
 * @param symbol 股票代號
 * @returns ETF 持股列表
 * 
 * @example
 * const etfHolders = await getETFStockExposure('AAPL');
 */
export async function getETFStockExposure(symbol: string): Promise<ETFStockExposure[]> {
  const url = buildApiUrl(`/etf-stock-exposure/${symbol}`);
  const data = await fetchApi<ETFStockExposure[]>(url);
  return data;
}

/**
 * 批次取得 ETF 報價
 * 
 * @param symbols ETF 代號陣列
 * @returns ETF 報價列表
 * 
 * @example
 * const quotes = await getETFQuotes(['SPY', 'QQQ', 'VTI']);
 */
export async function getETFQuotes(symbols: string[]): Promise<ETFQuote[]> {
  if (symbols.length === 0) return [];
  
  const symbolsParam = symbols.join(',');
  const url = buildApiUrl(`/quote/${symbolsParam}`);
  const data = await fetchApi<ETFQuote[]>(url);
  return data;
}

/**
 * 取得持有特定股票的 ETF 列表（包含 ETF 報價資訊）
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @returns 整合後的 ETF 持股列表
 * 
 * @example
 * const etfHolders = await getETFHoldersWithQuotes('AAPL', 10);
 */
export async function getETFHoldersWithQuotes(
  symbol: string,
  limit: number = 20
): Promise<ETFHolderWithQuote[]> {
  try {
    // 1. 取得 ETF 持股列表
    const exposures = await getETFStockExposure(symbol);
    
    if (!exposures || exposures.length === 0) {
      return [];
    }
    
    // 2. 依持有佔比排序並取前 N 筆
    const sortedExposures = exposures
      .sort((a, b) => b.weightPercentage - a.weightPercentage)
      .slice(0, limit);
    
    // 3. 取得 ETF 代號列表
    const etfSymbols = sortedExposures.map(e => e.etfSymbol);
    
    // 4. 批次取得 ETF 報價
    const quotes = await getETFQuotes(etfSymbols);
    
    // 5. 建立 ETF 代號到報價的映射
    const quoteMap = new Map<string, ETFQuote>();
    quotes.forEach(quote => {
      quoteMap.set(quote.symbol, quote);
    });
    
    // 6. 整合資料
    const result: ETFHolderWithQuote[] = sortedExposures.map(exposure => {
      const quote = quoteMap.get(exposure.etfSymbol);
      return {
        ...exposure,
        etfName: quote?.name,
        etfPrice: quote?.price,
        etfChange: quote?.change,
        etfChangesPercentage: quote?.changesPercentage,
      };
    });
    
    return result;
  } catch (error) {
    console.error('Error fetching ETF holders with quotes:', error);
    throw error;
  }
}

