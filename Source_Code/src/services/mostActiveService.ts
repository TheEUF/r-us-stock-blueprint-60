/**
 * 交易熱門股票 Service
 * 負責處理最活躍股票(成交量最高)相關的 API 請求
 */

import { buildApiUrl, fetchApi } from './apiConfig';
import { getStockLogoUrl } from '@/utils/logoUtils';

/**
 * FMP Most Active Stocks API 回應格式
 */
interface FMPMostActiveStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changesPercentage: number;
  exchange: string;
}

/**
 * FMP Quote API 回應格式
 */
interface FMPQuote {
  symbol: string;
  name: string;
  price: number;
  changesPercentage: number;
  change: number;
  volume: number;
  avgVolume: number;
  marketCap: number;
  pe?: number;
  eps?: number;
  exchange: string;
}

/**
 * 應用程式內部使用的交易熱門股票格式
 */
export interface MostActiveStock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  exchange: string;
  volume: number;
  avgVolume: number;
  turnoverRate?: number; // 換手率(如果有的話)
  logo?: string;
}

/**
 * 轉換 FMP Quote API 回應為應用程式格式
 */
function transformQuoteToMostActive(quote: FMPQuote): MostActiveStock {
  return {
    symbol: quote.symbol,
    name: quote.name,
    price: quote.price,
    change: quote.change,
    changePercent: quote.changesPercentage,
    exchange: quote.exchange,
    volume: quote.volume,
    avgVolume: quote.avgVolume,
    // Logo URL 優先使用本地靜態資源
    logo: getStockLogoUrl(quote.symbol)
  };
}

/**
 * 獲取交易最活躍的股票列表(包含成交量資訊)
 * 1. 先從 /stable/most-actives 取得交易最活躍的股票列表(已按成交量 DESC 排序)
 * 2. 再從 /api/v3/quote 批次取得詳細報價資訊(包含成交量)
 * @param limit 返回結果數量限制(預設 10)
 * @returns 交易熱門股票陣列(按成交量從大到小排序)
 */
export async function getMostActiveStocks(limit: number = 10): Promise<MostActiveStock[]> {
  try {
    // Step 1: 取得交易最活躍的股票列表
    const mostActivesUrl = buildApiUrl('/most-actives', {}, true); // true 表示使用 stable 端點
    const mostActives = await fetchApi<FMPMostActiveStock[]>(mostActivesUrl);
    
    if (!mostActives || mostActives.length === 0) {
      return [];
    }
    
    // 取前 N 筆
    const topStocks = mostActives.slice(0, limit);
    
    // Step 2: 批次取得這些股票的詳細報價資訊(包含成交量)
    const symbols = topStocks.map(stock => stock.symbol).join(',');
    const quotesUrl = buildApiUrl(`/quote/${symbols}`, {}, false); // 使用 v3 API
    const quotes = await fetchApi<FMPQuote[]>(quotesUrl);
    
    if (!quotes || quotes.length === 0) {
      // 如果無法取得 quote 資訊,返回基本資訊(不含成交量)
      return topStocks.map(stock => ({
        symbol: stock.symbol,
        name: stock.name,
        price: stock.price,
        change: stock.change,
        changePercent: stock.changesPercentage,
        exchange: stock.exchange,
        volume: 0,
        avgVolume: 0,
        logo: getStockLogoUrl(stock.symbol)
      }));
    }
    
    // Step 3: 轉換為應用程式格式並按成交量排序(DESC)
    const result = quotes
      .map(transformQuoteToMostActive)
      .sort((a, b) => b.volume - a.volume); // 按成交量從大到小排序
    
    return result;
  } catch (error) {
    console.error('Error fetching most active stocks:', error);
    return [];
  }
}

