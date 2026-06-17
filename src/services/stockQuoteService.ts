/**
 * 股票報價 Service
 * 負責處理股票即時報價和詳細資訊相關的 API 請求
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * FMP Quote API 回應格式
 */
export interface StockQuote {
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
  exchange: string;
  volume: number;
  avgVolume: number;
  open: number;
  previousClose: number;
  eps: number;
  pe: number;
  earningsAnnouncement?: string;
  sharesOutstanding: number;
  timestamp: number;
}

/**
 * FMP Profile API 回應格式
 */
export interface StockProfile {
  symbol: string;
  price: number;
  beta: number;
  volAvg: number;
  mktCap: number;
  lastDiv: number;
  range: string;
  changes: number;
  companyName: string;
  currency: string;
  cik: string;
  isin: string;
  cusip: string;
  exchange: string;
  exchangeShortName: string;
  industry: string;
  website: string;
  description: string;
  ceo: string;
  sector: string;
  country: string;
  fullTimeEmployees: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  dcfDiff: number;
  dcf: number;
  image: string;
  ipoDate: string;
  defaultImage: boolean;
  isEtf: boolean;
  isActivelyTrading: boolean;
  isAdr: boolean;
  isFund: boolean;
}

/**
 * 應用程式內部使用的股票詳情格式
 */
export interface StockDetail {
  // 基本資訊
  symbol: string;
  name: string;
  companyNameCn?: string;
  
  // 價格資訊
  price: number;
  change: number;
  changePercent: number;
  isUp: boolean;
  open: number;
  previousClose: number;
  
  // 成交資訊
  volume: number;
  avgVolume: number;
  turnoverRate?: number;
  
  // 市場資訊
  marketCap: string;
  marketCapRaw: number;
  pe: string;
  eps: number;
  beta: number;
  sharesOutstanding: number;
  
  // 價格區間
  dayLow: number;
  dayHigh: number;
  yearHigh: number;
  yearLow: number;
  week52High: string;
  week52Low: string;
  
  // 公司資訊
  exchange: string;
  industry?: string;
  sector?: string;
  description?: string;
  website?: string;
  ceo?: string;
  employees?: string;
  founded?: string;
  ipoDate?: string;
  
  // 股息資訊
  lastDiv: number;
  
  // 其他
  logo?: string;
  updateTime: string;
}

/**
 * 格式化市值
 */
function formatMarketCap(marketCap: number): string {
  if (marketCap >= 1_000_000_000_000) {
    return `$${(marketCap / 1_000_000_000_000).toFixed(2)}T`;
  } else if (marketCap >= 1_000_000_000) {
    return `$${(marketCap / 1_000_000_000).toFixed(2)}B`;
  } else if (marketCap >= 1_000_000) {
    return `$${(marketCap / 1_000_000).toFixed(2)}M`;
  }
  return `$${marketCap.toFixed(2)}`;
}

/**
 * 格式化更新時間
 */
function formatUpdateTime(timestamp: number): string {
  const date = new Date(timestamp * 1000);
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  const weekdays = ['日', '一', '二', '三', '四', '五', '六'];
  const weekday = weekdays[date.getDay()];
  return `${month}/${day}(${weekday})`;
}

/**
 * 獲取股票即時報價
 */
export async function getStockQuote(symbol: string): Promise<StockQuote | null> {
  try {
    const url = buildApiUrl(`/quote/${symbol}`, {}, false); // 使用 v3 API
    const quotes = await fetchApi<StockQuote[]>(url);
    
    if (!quotes || quotes.length === 0) {
      return null;
    }
    
    return quotes[0];
  } catch (error) {
    console.error('Error fetching stock quote:', error);
    return null;
  }
}

/**
 * 獲取股票公司資料
 */
export async function getStockProfile(symbol: string): Promise<StockProfile | null> {
  try {
    const url = buildApiUrl(`/profile/${symbol}`, {}, false); // 使用 v3 API
    const profiles = await fetchApi<StockProfile[]>(url);
    
    if (!profiles || profiles.length === 0) {
      return null;
    }
    
    return profiles[0];
  } catch (error) {
    console.error('Error fetching stock profile:', error);
    return null;
  }
}

/**
 * 獲取股票完整詳情(合併 Quote 和 Profile 資料)
 */
export async function getStockDetail(symbol: string): Promise<StockDetail | null> {
  try {
    // 並行請求 Quote 和 Profile
    const [quote, profile] = await Promise.all([
      getStockQuote(symbol),
      getStockProfile(symbol)
    ]);
    
    if (!quote) {
      return null;
    }
    
    // 合併資料
    const detail: StockDetail = {
      // 基本資訊
      symbol: quote.symbol,
      name: quote.name,
      
      // 價格資訊
      price: quote.price,
      change: quote.change,
      changePercent: quote.changesPercentage,
      isUp: quote.change >= 0,
      open: quote.open,
      previousClose: quote.previousClose,
      
      // 成交資訊
      volume: quote.volume,
      avgVolume: quote.avgVolume,
      turnoverRate: quote.sharesOutstanding > 0 
        ? (quote.volume / quote.sharesOutstanding) * 100 
        : undefined,
      
      // 市場資訊
      marketCap: formatMarketCap(quote.marketCap),
      marketCapRaw: quote.marketCap,
      pe: quote.pe.toFixed(2),
      eps: quote.eps,
      beta: profile?.beta || 0,
      sharesOutstanding: quote.sharesOutstanding,
      
      // 價格區間
      dayLow: quote.dayLow,
      dayHigh: quote.dayHigh,
      yearHigh: quote.yearHigh,
      yearLow: quote.yearLow,
      week52High: quote.yearHigh.toFixed(2),
      week52Low: quote.yearLow.toFixed(2),
      
      // 公司資訊
      exchange: quote.exchange,
      industry: profile?.industry,
      sector: profile?.sector,
      description: profile?.description,
      website: profile?.website,
      ceo: profile?.ceo,
      employees: profile?.fullTimeEmployees,
      ipoDate: profile?.ipoDate,
      
      // 股息資訊
      lastDiv: profile?.lastDiv || 0,
      
      // Logo
      logo: profile?.image || `https://financialmodelingprep.com/image-stock/${symbol}.png`,
      
      // 更新時間
      updateTime: formatUpdateTime(quote.timestamp)
    };
    
    return detail;
  } catch (error) {
    console.error('Error fetching stock detail:', error);
    return null;
  }
}

