// API 配置檔案

export const API_CONFIG = {
  // 開發模式：'mock' 或 'api'
  mode: (import.meta.env.VITE_API_MODE || 'mock') as 'mock' | 'api',
  
  // API 基礎 URL（API 模式使用）
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  
  // 超時設定（毫秒）
  timeout: 10000,
  
  // Mock 延遲（毫秒，模擬網路延遲）
  mockDelay: 500,
};

// 判斷是否為 Mock 模式
export const isMockMode = () => API_CONFIG.mode === 'mock';
