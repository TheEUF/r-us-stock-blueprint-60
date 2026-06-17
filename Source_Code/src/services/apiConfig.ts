/**
 * FMP API 配置
 */

// API Base URLs
export const FMP_API_BASE_URL = import.meta.env.VITE_FMP_API_BASE_URL || 'https://financialmodelingprep.com/api/v3';
export const FMP_STABLE_BASE_URL = 'https://financialmodelingprep.com/stable';

// API Key
export const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY || '';

/**
 * 構建完整的 API URL
 * @param endpoint API 端點
 * @param params 查詢參數
 * @param useStable 是否使用 stable 路徑
 * @returns 完整的 API URL
 */
export function buildApiUrl(
  endpoint: string,
  params: Record<string, string | number | boolean> = {},
  useStable: boolean = false
): string {
  const baseUrl = useStable ? FMP_STABLE_BASE_URL : FMP_API_BASE_URL;
  const url = new URL(`${baseUrl}${endpoint}`);
  
  // 添加 API Key
  url.searchParams.append('apikey', FMP_API_KEY);
  
  // 添加其他參數
  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.append(key, String(value));
  });
  
  return url.toString();
}

/**
 * 通用的 API 請求函數
 * @param url API URL
 * @returns API 回應數據
 */
export async function fetchApi<T>(url: string): Promise<T> {
  try {
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`API request failed: ${response.status} ${response.statusText}`);
    }
    
    const data = await response.json();
    return data as T;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
}

