/**
 * 投資組合示例數據
 * 用於展示批次明細和預估股息功能
 */

import { PortfolioStock } from '@/hooks/usePortfolioStocks';

export const samplePortfolioStocks: PortfolioStock[] = [
  {
    symbol: 'AAPL',
    shares: 100,
    costPrice: 157.80,
    addedAt: '2023-01-15T00:00:00.000Z',
    batches: [
      {
        date: '2023-01-15',
        quantity: 50,
        cost: 150.00,
        fees: 7.50,
      },
      {
        date: '2023-06-20',
        quantity: 50,
        cost: 165.60,
        fees: 8.28,
      },
    ],
    dividends: [
      {
        exDate: '2024-02-09',
        payDate: '2024-02-15',
        amount: 0.24,
        totalAmount: 24.00, // 100 shares * $0.24
      },
    ],
  },
  {
    symbol: 'MSFT',
    shares: 50,
    costPrice: 404.00,
    addedAt: '2023-03-10T00:00:00.000Z',
    batches: [
      {
        date: '2023-03-10',
        quantity: 50,
        cost: 404.00,
        fees: 20.20,
      },
    ],
    dividends: [
      {
        exDate: '2024-03-08',
        payDate: '2024-03-14',
        amount: 0.75,
        totalAmount: 37.50, // 50 shares * $0.75
      },
    ],
  },
  {
    symbol: 'GOOGL',
    shares: 30,
    costPrice: 140.00,
    addedAt: '2023-05-20T00:00:00.000Z',
    batches: [
      {
        date: '2023-05-20',
        quantity: 20,
        cost: 135.00,
        fees: 13.50,
      },
      {
        date: '2023-08-15',
        quantity: 10,
        cost: 150.00,
        fees: 7.50,
      },
    ],
    dividends: [],
  },
];

/**
 * 初始化示例數據到 localStorage
 */
export function initializeSampleData() {
  const STORAGE_KEY = 'portfolio_stocks';
  
  try {
    // 檢查是否已有數據
    const existing = localStorage.getItem(STORAGE_KEY);
    if (existing) {
      console.log('[Sample Data] Portfolio data already exists, skipping initialization');
      return false;
    }

    // 儲存示例數據
    localStorage.setItem(STORAGE_KEY, JSON.stringify(samplePortfolioStocks));
    console.log('[Sample Data] Initialized portfolio with sample data');
    return true;
  } catch (error) {
    console.error('[Sample Data] Error initializing sample data:', error);
    return false;
  }
}

/**
 * 清除所有投資組合數據
 */
export function clearPortfolioData() {
  const STORAGE_KEY = 'portfolio_stocks';
  
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[Sample Data] Cleared portfolio data');
    return true;
  } catch (error) {
    console.error('[Sample Data] Error clearing portfolio data:', error);
    return false;
  }
}
