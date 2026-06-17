/**
 * 簡化版投資組合股票管理 Hook
 * 專門用於 Portfolio 頁面的股票 CRUD 操作
 * 儲存到 localStorage (portfolio_stocks)
 */

import { useState, useEffect } from 'react';
import { Investment, StockInvestment } from '@/types/investment';

const STORAGE_KEY = 'portfolio_stocks';
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changesPercentage: number;
}

/**
 * 從 localStorage 載入股票資料
 */
function loadStocksFromStorage(): Investment[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      console.log('[PortfolioStocksSimple] Loaded', data.length, 'stocks from localStorage');
      return data;
    }
    return [];
  } catch (error) {
    console.error('[PortfolioStocksSimple] Error loading from localStorage:', error);
    return [];
  }
}

/**
 * 儲存股票資料到 localStorage
 */
function saveStocksToStorage(stocks: Investment[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stocks));
    console.log('[PortfolioStocksSimple] Saved', stocks.length, 'stocks to localStorage');
  } catch (error) {
    console.error('[PortfolioStocksSimple] Error saving to localStorage:', error);
  }
}

/**
 * 從 FMP API 獲取股票即時價格
 */
async function fetchStockPrice(symbol: string): Promise<StockQuote | null> {
  try {
    const url = `https://financialmodelingprep.com/api/v3/quote/${symbol}?apikey=${FMP_API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    
    if (data && data.length > 0) {
      return data[0];
    }
    
    return null;
  } catch (error) {
    console.error(`[PortfolioStocksSimple] Error fetching price for ${symbol}:`, error);
    return null;
  }
}

/**
 * 更新股票的即時價格
 */
async function updateStockPrices(stocks: Investment[]): Promise<Investment[]> {
  const stockInvestments = stocks.filter(inv => inv.type === 'stock') as StockInvestment[];
  
  if (stockInvestments.length === 0) {
    return stocks;
  }

  try {
    // 批次獲取所有股票價格
    const symbols = stockInvestments.map(s => s.ticker).join(',');
    const url = `https://financialmodelingprep.com/api/v3/quote/${symbols}?apikey=${FMP_API_KEY}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const quotes: StockQuote[] = await response.json();
    const quoteMap = new Map(quotes.map(q => [q.symbol, q]));

    // 更新股票價格
    return stocks.map(inv => {
      if (inv.type === 'stock') {
        const stock = inv as StockInvestment;
        const quote = quoteMap.get(stock.ticker);
        
        // 計算基本數值（無論是否有報價）
        const currentPrice = quote?.price ?? stock.currentPrice ?? stock.costPrice ?? 0;
        const currentValue = stock.shares * currentPrice;
        const totalCost = stock.shares * stock.costPrice;
        const gain = currentValue - totalCost;
        const gainPercent = totalCost > 0 ? (gain / totalCost) * 100 : 0;

        return {
          ...stock,
          currentPrice,
          currentValue,
          gain,
          gainPercent,
          unrealizedPnL: gain,
          unrealizedPnLPercent: gainPercent,
          lastUpdated: quote ? new Date().toISOString() : stock.lastUpdated,
        };
      }
      return inv;
    });
  } catch (error) {
    console.error('[PortfolioStocksSimple] Error updating stock prices:', error);
    return stocks;
  }
}

export function usePortfolioStocksSimple() {
  const [stocks, setStocks] = useState<Investment[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 初始載入
  useEffect(() => {
    const loadedStocks = loadStocksFromStorage();
    setStocks(loadedStocks);
    
    // 載入後自動更新價格
    if (loadedStocks.length > 0) {
      setIsLoading(true);
      updateStockPrices(loadedStocks).then(updatedStocks => {
        setStocks(updatedStocks);
        saveStocksToStorage(updatedStocks);
        setIsLoading(false);
      });
    }
  }, []);

  /**
   * 新增股票
   */
  const addStock = async (newStock: Investment) => {
    setIsLoading(true);
    
    try {
      // 如果是股票，獲取即時價格
      let stockToAdd = newStock;
      
      if (newStock.type === 'stock') {
        const stock = newStock as StockInvestment;
        const quote = await fetchStockPrice(stock.ticker);
        
        if (quote) {
          const currentValue = stock.shares * quote.price;
          const totalCost = stock.shares * stock.costPrice;
          const gain = currentValue - totalCost;
          const gainPercent = totalCost > 0 ? (gain / totalCost) * 100 : 0;

          stockToAdd = {
            ...stock,
            name: quote.name,
            currentPrice: quote.price,
            currentValue,
            gain,
            gainPercent,
            lastUpdated: new Date().toISOString(),
          };
        }
      }

      const updatedStocks = [stockToAdd, ...stocks];
      setStocks(updatedStocks);
      saveStocksToStorage(updatedStocks);
      
      console.log('[PortfolioStocksSimple] Stock added:', stockToAdd);
      return true;
    } catch (error) {
      console.error('[PortfolioStocksSimple] Error adding stock:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 更新股票
   */
  const updateStock = async (updatedStock: Investment) => {
    setIsLoading(true);
    
    try {
      // 如果是股票，更新即時價格
      let stockToUpdate = updatedStock;
      
      if (updatedStock.type === 'stock') {
        const stock = updatedStock as StockInvestment;
        const quote = await fetchStockPrice(stock.ticker);
        
        if (quote) {
          const currentValue = stock.shares * quote.price;
          const totalCost = stock.shares * stock.costPrice;
          const gain = currentValue - totalCost;
          const gainPercent = totalCost > 0 ? (gain / totalCost) * 100 : 0;

          stockToUpdate = {
            ...stock,
            currentPrice: quote.price,
            currentValue,
            gain,
            gainPercent,
            lastUpdated: new Date().toISOString(),
          };
        }
      }

      const updatedStocks = stocks.map(s => 
        s.id === stockToUpdate.id ? stockToUpdate : s
      );
      
      setStocks(updatedStocks);
      saveStocksToStorage(updatedStocks);
      
      console.log('[PortfolioStocksSimple] Stock updated:', stockToUpdate);
      return true;
    } catch (error) {
      console.error('[PortfolioStocksSimple] Error updating stock:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * 刪除股票
   */
  const deleteStock = (stockId: string) => {
    const updatedStocks = stocks.filter(s => s.id !== stockId);
    setStocks(updatedStocks);
    saveStocksToStorage(updatedStocks);
    
    console.log('[PortfolioStocksSimple] Stock deleted:', stockId);
  };

  /**
   * 手動重新整理價格
   */
  const refreshPrices = async () => {
    setIsLoading(true);
    const updatedStocks = await updateStockPrices(stocks);
    setStocks(updatedStocks);
    saveStocksToStorage(updatedStocks);
    setIsLoading(false);
  };

  return {
    stocks,
    isLoading,
    addStock,
    updateStock,
    deleteStock,
    refreshPrices,
  };
}
