/**
 * Logo 工具函數
 * 優先使用本地靜態資源，如果找不到才使用 FMP API 的圖片
 */

/**
 * 獲取股票 logo 的 URL（同步版本，僅返回本地路徑）
 * @param symbol 股票代碼
 * @returns logo 的本地 URL
 */
export function getStockLogoUrl(symbol: string): string {
  const baseUrl = import.meta.env.BASE_URL || '/';
  return `${baseUrl}images/logo/${symbol}.png`;
}

/**
 * 獲取股票 logo 的 URL（async 版本，自動檢查並回退）
 * 優先使用本地靜態資源，如果找不到則使用 FMP API
 * @param symbol 股票代碼
 * @returns Promise<logo 的 URL>
 */
export async function getStockLogoUrlWithFallback(symbol: string): Promise<string> {
  const baseUrl = import.meta.env.BASE_URL || '/';
  const localLogoPath = `${baseUrl}images/logo/${symbol}.png`;
  
  try {
    // 檢查本地圖片是否存在
    const response = await fetch(localLogoPath, { method: 'HEAD' });
    if (response.ok) {
      return localLogoPath;
    }
  } catch (error) {
    console.log(`[Logo] Local logo not found for ${symbol}, using FMP API`);
  }
  
  // 如果本地圖片不存在，使用 FMP API
  return getFmpLogoUrl(symbol);
}

/**
 * 獲取 FMP API 的 logo URL（作為 fallback）
 * @param symbol 股票代碼
 * @returns FMP API 的 logo URL
 */
export function getFmpLogoUrl(symbol: string): string {
  return `https://images.financialmodelingprep.com/symbol/${symbol}.png`;
}

/**
 * 檢查本地 logo 是否存在
 * @param symbol 股票代碼
 * @returns Promise<boolean> 是否存在
 */
export async function checkLocalLogoExists(symbol: string): Promise<boolean> {
  try {
    const baseUrl = import.meta.env.BASE_URL || '/';
    const response = await fetch(`${baseUrl}images/logo/${symbol}.png`, { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
}
