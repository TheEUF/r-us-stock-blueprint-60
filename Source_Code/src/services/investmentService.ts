/**
 * 投資管理服務
 * 整合 localStorage 存儲和 API 資料獲取
 */

import type { 
  Investment, 
  StockInvestment, 
  BondInvestment, 
  StructuredInvestment,
  AssetType 
} from '@/types/investment';

// Storage Keys
const STORAGE_KEYS = {
  stocks: 'portfolio_stocks',           // 保持與原系統相容
  bonds: 'portfolio_bonds',
  structuredNotes: 'portfolio_structured_notes',
  settings: 'portfolio_settings',
} as const;

// FMP API Key
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

/**
 * 從 localStorage 載入資料
 */
function loadFromStorage<T>(key: string): T[] {
  try {
    const stored = localStorage.getItem(key);
    if (!stored) return [];
    return JSON.parse(stored) as T[];
  } catch (error) {
    console.error(`[InvestmentService] Error loading from ${key}:`, error);
    return [];
  }
}

/**
 * 儲存資料到 localStorage
 */
function saveToStorage<T>(key: string, data: T[]) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`[InvestmentService] Error saving to ${key}:`, error);
  }
}

/**
 * 投資管理服務類別
 */
export class InvestmentService {
  /**
   * 載入所有投資
   */
  static loadAll(): Investment[] {
    const stocks = loadFromStorage<StockInvestment>(STORAGE_KEYS.stocks);
    const bonds = loadFromStorage<BondInvestment>(STORAGE_KEYS.bonds);
    const structuredNotes = loadFromStorage<StructuredInvestment>(STORAGE_KEYS.structuredNotes);
    
    return [...stocks, ...bonds, ...structuredNotes];
  }

  /**
   * 依類型載入投資
   */
  static loadByType(type: AssetType): Investment[] {
    switch (type) {
      case 'stock':
        return loadFromStorage<StockInvestment>(STORAGE_KEYS.stocks);
      case 'bond':
        return loadFromStorage<BondInvestment>(STORAGE_KEYS.bonds);
      case 'structured':
        return loadFromStorage<StructuredInvestment>(STORAGE_KEYS.structuredNotes);
      default:
        return [];
    }
  }

  /**
   * 新增投資
   */
  static add(investment: Investment) {
    const key = this.getStorageKey(investment.type);
    const investments = loadFromStorage<Investment>(key);
    investments.push(investment);
    saveToStorage(key, investments);
    console.log(`[InvestmentService] Added ${investment.type}:`, investment.id);
  }

  /**
   * 更新投資
   */
  static update(id: string, type: AssetType, updates: Partial<Investment>) {
    const key = this.getStorageKey(type);
    const investments = loadFromStorage<Investment>(key);
    const index = investments.findIndex(inv => inv.id === id);
    
    if (index !== -1) {
      investments[index] = { ...investments[index], ...updates };
      saveToStorage(key, investments);
      console.log(`[InvestmentService] Updated ${type}:`, id);
    }
  }

  /**
   * 刪除投資
   */
  static remove(id: string, type: AssetType) {
    const key = this.getStorageKey(type);
    const investments = loadFromStorage<Investment>(key);
    const filtered = investments.filter(inv => inv.id !== id);
    saveToStorage(key, filtered);
    console.log(`[InvestmentService] Removed ${type}:`, id);
  }

  /**
   * 清空所有投資
   */
  static clearAll() {
    Object.values(STORAGE_KEYS).forEach(key => {
      localStorage.removeItem(key);
    });
    console.log('[InvestmentService] Cleared all investments');
  }

  /**
   * 取得 Storage Key
   */
  private static getStorageKey(type: AssetType): string {
    switch (type) {
      case 'stock':
        return STORAGE_KEYS.stocks;
      case 'bond':
        return STORAGE_KEYS.bonds;
      case 'structured':
        return STORAGE_KEYS.structuredNotes;
      default:
        throw new Error(`Unknown asset type: ${type}`);
    }
  }

  /**
   * 從 FMP API 獲取股票報價
   */
  static async fetchStockPrice(symbol: string): Promise<{
    price: number;
    change: number;
    changePercent: number;
    name: string;
  } | null> {
    try {
      const url = `https://financialmodelingprep.com/api/v3/quote/${symbol}?apikey=${FMP_API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      
      if (data && data.length > 0) {
        const quote = data[0];
        return {
          price: quote.price,
          change: quote.change,
          changePercent: quote.changesPercentage,
          name: quote.name,
        };
      }
      
      return null;
    } catch (error) {
      console.error('[InvestmentService] Error fetching stock price:', error);
      return null;
    }
  }

  /**
   * 批次獲取股票報價
   */
  static async fetchStockPrices(symbols: string[]): Promise<Map<string, {
    price: number;
    change: number;
    changePercent: number;
    name: string;
  }>> {
    if (symbols.length === 0) {
      return new Map();
    }

    try {
      const symbolsParam = symbols.join(',');
      const url = `https://financialmodelingprep.com/api/v3/quote/${symbolsParam}?apikey=${FMP_API_KEY}`;
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      const priceMap = new Map();
      
      data.forEach((quote: any) => {
        priceMap.set(quote.symbol, {
          price: quote.price,
          change: quote.change,
          changePercent: quote.changesPercentage,
          name: quote.name,
        });
      });
      
      return priceMap;
    } catch (error) {
      console.error('[InvestmentService] Error fetching stock prices:', error);
      return new Map();
    }
  }

  /**
   * 計算投資組合摘要
   */
  static calculatePortfolioSummary(investments: Investment[]) {
    const totalValue = investments.reduce((sum, inv) => sum + inv.currentValue, 0);
    const totalCost = investments.reduce((sum, inv) => sum + inv.initialInvestment, 0);
    const totalPnL = totalValue - totalCost;
    const totalPnLPercent = totalCost > 0 ? (totalPnL / totalCost) * 100 : 0;

    // 資產配置
    const stockValue = investments
      .filter(inv => inv.type === 'stock')
      .reduce((sum, inv) => sum + inv.currentValue, 0);
    
    const bondValue = investments
      .filter(inv => inv.type === 'bond')
      .reduce((sum, inv) => sum + inv.currentValue, 0);
    
    const structuredValue = investments
      .filter(inv => inv.type === 'structured')
      .reduce((sum, inv) => sum + inv.currentValue, 0);

    return {
      totalValue,
      totalCost,
      totalPnL,
      totalPnLPercent,
      assetAllocation: {
        stock: {
          value: stockValue,
          percentage: totalValue > 0 ? (stockValue / totalValue) * 100 : 0,
        },
        bond: {
          value: bondValue,
          percentage: totalValue > 0 ? (bondValue / totalValue) * 100 : 0,
        },
        structured: {
          value: structuredValue,
          percentage: totalValue > 0 ? (structuredValue / totalValue) * 100 : 0,
        },
      },
    };
  }
}

/**
 * 資料遷移：從舊格式轉換到新格式
 */
export function migrateOldPortfolioData() {
  try {
    const oldData = localStorage.getItem('portfolio_stocks');
    if (!oldData) {
      console.log('[Migration] No old data found');
      return;
    }

    const oldStocks = JSON.parse(oldData);
    console.log('[Migration] Found old portfolio data:', oldStocks.length, 'stocks');

    // 檢查是否已經是新格式
    if (oldStocks.length > 0 && oldStocks[0].type === 'stock') {
      console.log('[Migration] Data already in new format');
      return;
    }

    // 轉換舊格式到新格式
    const newStocks: StockInvestment[] = oldStocks.map((oldStock: any) => {
      const totalShares = (oldStock.details || []).reduce((sum: number, detail: any) => sum + detail.shares, 0);
      const totalCost = (oldStock.details || []).reduce((sum: number, detail: any) => sum + (detail.shares * detail.costPrice), 0);
      const avgCostPrice = totalShares > 0 ? totalCost / totalShares : 0;

      return {
        id: `stock_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
        clientId: 'default',
        clientName: 'Default User',
        name: oldStock.symbol,
        ticker: oldStock.symbol,
        type: 'stock' as const,
        currency: 'USD',
        market: 'US' as const,
        shares: totalShares,
        currentPrice: avgCostPrice,
        averageCost: avgCostPrice,
        initialInvestment: totalCost,
        currentValue: totalShares * avgCostPrice,
        unrealizedPnL: 0,
        unrealizedPnLPercent: 0,
        status: 'active' as const,
        entryDate: oldStock.details?.[0]?.date || new Date().toISOString().split('T')[0],
        holdingDays: 0,
        lastUpdated: new Date().toISOString(),
        institution: 'Unknown',
      };
    });

    // 儲存新格式
    saveToStorage(STORAGE_KEYS.stocks, newStocks);
    console.log('[Migration] Successfully migrated', newStocks.length, 'stocks');

    // 備份舊資料
    localStorage.setItem('portfolio_stocks_backup', oldData);
    console.log('[Migration] Old data backed up to portfolio_stocks_backup');
  } catch (error) {
    console.error('[Migration] Error during migration:', error);
  }
}
