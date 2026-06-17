/**
 * 股票搜尋 Service
 * 負責處理股票搜尋相關的 API 請求
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * FMP v3 Search API 回應格式
 */
interface FMPSearchResult {
  symbol: string;
  name: string;
  currency: string;
  stockExchange: string;
  exchangeShortName: string;
}

/**
 * 應用程式內部使用的搜尋結果格式
 */
export interface SearchResult {
  symbol: string;
  name: string;
  currency: string;
  exchange: string;
  exchangeFullName: string;
}

/**
 * 轉換 FMP API 回應為應用程式格式
 */
function transformSearchResult(fmpResult: FMPSearchResult): SearchResult {
  return {
    symbol: fmpResult.symbol,
    name: fmpResult.name,
    currency: fmpResult.currency,
    exchange: fmpResult.exchangeShortName,
    exchangeFullName: fmpResult.stockExchange,
  };
}

/**
 * 美國主要交易所列表及其完整名稱
 * 涵蓋 FMP API 返回的所有美股交易所變體
 */
const US_EXCHANGES = [
  // NASDAQ 變體
  'NASDAQ',
  'NASDAQ GLOBAL SELECT',
  'NASDAQ GLOBAL MARKET',
  'NASDAQ CAPITAL MARKET',
  // NYSE 變體
  'NYSE',
  'NEW YORK STOCK EXCHANGE',
  'NYSE AMERICAN',
  'NYSE ARCA',
  'NEW YORK STOCK EXCHANGE ARCA',
  // AMEX
  'AMEX',
  'AMERICAN STOCK EXCHANGE',
  // OTC 市場
  'OTC',
  'OTHER OTC',
  'OTCBB',
  'OTC MARKETS',
  // Pink Sheets
  'PINK',
  'PINK SHEETS',
  // 其他
  'BATS',
  'CCC' // Cryptocurrency, 但有些美股也使用
];

/**
 * 檢查是否為美股交易所
 */
function isUSExchange(exchange: string): boolean {
  const upperExchange = exchange.toUpperCase();
  return US_EXCHANGES.some(usExchange => 
    upperExchange.includes(usExchange) || usExchange.includes(upperExchange)
  );
}

/**
 * 搜尋股票
 * 使用 FMP v3 API 的 search 端點,支援股票代號和公司名稱搜尋
 * 預設只返回美股(NASDAQ、NYSE 等美國交易所)
 * @param query 搜尋關鍵字(股票代號或公司名稱)
 * @param limit 返回結果數量限制(預設 10)
 * @param usStocksOnly 是否只顯示美股(預設 true)
 * @returns 搜尋結果陣列
 */
export async function searchStock(
  query: string,
  limit: number = 10,
  usStocksOnly: boolean = true
): Promise<SearchResult[]> {
  // 如果查詢字串為空,返回空陣列
  if (!query || query.trim() === '') {
    return [];
  }

  try {
    // 建立查詢參數 - 請求更多結果以便篩選後仍有足夠數量
    const params: Record<string, string | number> = {
      query: query.trim(),
      limit: usStocksOnly ? limit * 3 : limit // 請求 3 倍數量以確保篩選後有足夠結果
    };

    // 使用 v3 API 端點 (支援公司名稱搜尋)
    const url = buildApiUrl('/search', params);
    const data = await fetchApi<FMPSearchResult[]>(url);
    
    // 轉換為應用程式格式
    let results = (data || []).map(transformSearchResult);
    
    // 如果只要美股,進行篩選
    if (usStocksOnly) {
      results = results.filter(result => isUSExchange(result.exchangeFullName));
    }
    
    // 限制返回數量
    return results.slice(0, limit);
  } catch (error) {
    console.error('Error searching stocks:', error);
    return [];
  }
}

/**
 * 獲取熱門搜尋股票列表
 * 返回預定義的熱門股票列表
 * @returns 熱門股票陣列
 */
export function getPopularSearches(): SearchResult[] {
  return [
    { symbol: 'AAPL', name: 'Apple Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
    { symbol: 'MSFT', name: 'Microsoft Corp.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
    { symbol: 'TSLA', name: 'Tesla Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
    { symbol: 'NVDA', name: 'NVIDIA Corp.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.', currency: 'USD', exchange: 'NASDAQ', exchangeFullName: 'NASDAQ Global Select' },
  ];
}

