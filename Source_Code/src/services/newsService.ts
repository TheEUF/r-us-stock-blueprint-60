import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * 新聞資料介面
 */
export interface StockNews {
  symbol: string;
  publishedDate: string;
  publisher: string;
  title: string;
  image: string;
  site: string;
  text: string;
  url: string;
}

/**
 * 取得股票新聞
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20，最大 250）
 * @param page 頁碼（預設 0，最大 100）
 * @returns 新聞列表
 */
export async function getStockNews(
  symbol: string,
  limit: number = 20,
  page: number = 0
): Promise<StockNews[]> {
  try {
    // FMP Stock News API 需要 from 和 to 日期參數
    // 預設取得最近 30 天的新聞
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);
    
    const toDate = today.toISOString().split('T')[0];
    const fromDate = thirtyDaysAgo.toISOString().split('T')[0];
    
    const url = buildApiUrl('/stock_news', {
      tickers: symbol,
      limit,
      page,
      from: fromDate,
      to: toDate
    });
    
    const data = await fetchApi<StockNews[]>(url);
    return data;
  } catch (error) {
    console.error('Error fetching stock news:', error);
    throw error;
  }
}

/**
 * 取得最新市場新聞（不限定股票）
 * @param limit 限制筆數（預設 20，最大 250）
 * @param page 頁碼（預設 0，最大 100）
 * @returns 新聞列表
 */
export async function getLatestStockNews(
  limit: number = 20,
  page: number = 0
): Promise<StockNews[]> {
  try {
    const url = buildApiUrl('/news/stock-latest', {
      limit,
      page
    }, true); // 使用 stable 路徑
    
    const data = await fetchApi<StockNews[]>(url);
    return data;
  } catch (error) {
    console.error('Error fetching latest stock news:', error);
    throw error;
  }
}

/**
 * 公司公告資料介面
 */
export interface PressRelease {
  symbol: string;
  date: string;
  title: string;
  text: string;
}

/**
 * 取得公司公告
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @param page 頁碼（預設 0）
 * @returns 公司公告列表
 */
export async function getPressReleases(
  symbol: string,
  limit: number = 20,
  page: number = 0
): Promise<PressRelease[]> {
  try {
    const url = buildApiUrl(`/press-releases/${symbol}`, {
      limit,
      page
    });
    
    const data = await fetchApi<PressRelease[]>(url);
    return data;
  } catch (error) {
    console.error('Error fetching press releases:', error);
    throw error;
  }
}

/**
 * FMP 文章資料介面
 */
export interface FMPArticle {
  title: string;
  date: string;
  content: string;
  tickers: string;
  image: string;
  link: string;
  author: string;
  site: string;
}

/**
 * 取得 FMP 文章
 * @param limit 限制筆數（預設 20）
 * @param page 頁碼（預設 0）
 * @returns FMP 文章列表
 */
export async function getFMPArticles(
  limit: number = 20,
  page: number = 0
): Promise<FMPArticle[]> {
  try {
    const url = buildApiUrl('/fmp/articles', {
      limit,
      page
    });
    
    const data = await fetchApi<FMPArticle[]>(url);
    return data;
  } catch (error) {
    console.error('Error fetching FMP articles:', error);
    throw error;
  }
}

