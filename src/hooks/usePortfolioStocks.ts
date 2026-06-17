/**
 * 股票庫存管理 Hook
 * 使用 localStorage 儲存數據，直接管理價格狀態
 */

import { useState, useEffect } from 'react';
import { getStockLogoUrl } from '@/utils/logoUtils';

const STORAGE_KEY = 'portfolio_stocks';
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

// 買進明細
export interface PurchaseDetail {
  id: string;
  date: string;          // 買進日期
  shares: number;        // 數量
  costPrice: number;     // 成本
  fee: number;           // 手續費
}

export interface PortfolioStock {
  symbol: string;
  details: PurchaseDetail[];  // 買進明細列表
}

// 帶盈虧的買進明細
export interface PurchaseDetailWithGain extends PurchaseDetail {
  currentGain: number;        // 當前盈虧
  currentGainPercent: number; // 當前盈虧百分比
}

export interface PortfolioStockWithPrice extends PortfolioStock {
  shares: number;          // 從明細計算得出的總股數
  costPrice: number;       // 從明細計算得出的平均成本
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  marketValue: number;
  costValue: number;
  gain: number;
  gainPercent: number;
  logo: string;
  detailsWithGain: PurchaseDetailWithGain[]; // 改為必填
}

interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changesPercentage: number;
}

/**
 * 從 FMP API 獲取股票報價
 */
async function fetchStockPrices(symbols: string[]): Promise<Map<string, StockQuote>> {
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
    
    const data: StockQuote[] = await response.json();
    const priceMap = new Map<string, StockQuote>();
    
    data.forEach(quote => {
      priceMap.set(quote.symbol, quote);
    });
    
    return priceMap;
  } catch (error) {
    console.error('[Portfolio] Error fetching stock prices:', error);
    return new Map();
  }
}

/**
 * 從 localStorage 載入股票數據
 */
function loadStocksFromStorage(): PortfolioStock[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    
    const stocks = JSON.parse(stored) as PortfolioStock[];
    return stocks;
  } catch (error) {
    console.error('[Portfolio] Error loading from localStorage:', error);
    return [];
  }
}

/**
 * 儲存股票數據到 localStorage
 */
function saveStocksToStorage(stocks: PortfolioStock[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stocks));
  } catch (error) {
    console.error('[Portfolio] Error saving to localStorage:', error);
  }
}

export function usePortfolioStocks() {
  const [stocks, setStocks] = useState<PortfolioStock[]>([]);
  const [priceMap, setPriceMap] = useState<Map<string, StockQuote>>(new Map());
  const [isLoading, setIsLoading] = useState(false);

  // 初始載入
  useEffect(() => {
    const loadedStocks = loadStocksFromStorage();
    setStocks(loadedStocks);
    console.log('[Portfolio] Loaded', loadedStocks.length, 'stocks from localStorage');
  }, []);

  // 當 stocks 改變時，獲取價格數據
  useEffect(() => {
    const symbols = stocks.map(s => s.symbol);
    
    if (symbols.length === 0) {
      setPriceMap(new Map());
      return;
    }

    setIsLoading(true);
    fetchStockPrices(symbols)
      .then(newPriceMap => {
        setPriceMap(newPriceMap);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('[Portfolio] Error fetching prices:', error);
        setIsLoading(false);
      });
  }, [stocks]);

  // 計算帶市價的股票數據
  const stocksWithPrice: PortfolioStockWithPrice[] = stocks.map(stock => {
    const quote = priceMap.get(stock.symbol);
    // 先計算平均成本價作為預設值
    const tempTotalShares = (stock.details || []).reduce((sum, detail) => sum + detail.shares, 0);
    const tempTotalCost = (stock.details || []).reduce((sum, detail) => sum + (detail.shares * detail.costPrice), 0);
    const tempAvgCostPrice = tempTotalShares > 0 ? tempTotalCost / tempTotalShares : 0;
    const currentPrice = quote?.price || tempAvgCostPrice;

    // 計算明細盈虧
    const detailsWithGain: PurchaseDetailWithGain[] = (stock.details || []).map(detail => {
      const detailMarketValue = detail.shares * currentPrice;
      const detailCostValue = detail.shares * detail.costPrice + detail.fee;
      const currentGain = detailMarketValue - detailCostValue;
      const currentGainPercent = detailCostValue > 0 ? (currentGain / detailCostValue) * 100 : 0;

      return {
        ...detail,
        currentGain,
        currentGainPercent,
      };
    });

    // 從明細計算股數和成本均
    const totalShares = detailsWithGain.reduce((sum, detail) => sum + detail.shares, 0);
    const totalCost = detailsWithGain.reduce((sum, detail) => sum + (detail.shares * detail.costPrice), 0);
    const avgCostPrice = totalShares > 0 ? totalCost / totalShares : 0;

    if (!quote) {
      // 如果沒有市價數據，使用成本均作為當前價
      const marketValue = totalShares * avgCostPrice;
      const costValue = totalCost;
      const gain = marketValue - costValue;
      const gainPercent = costValue > 0 ? (gain / costValue) * 100 : 0;

      return {
        ...stock,
        shares: totalShares,
        costPrice: avgCostPrice,
        name: stock.symbol,
        currentPrice: stock.costPrice,
        change: 0,
        changePercent: 0,
        marketValue,
        costValue,
        gain,
        gainPercent,
        logo: getStockLogoUrl(stock.symbol),
        detailsWithGain,
      };
    }

    const marketValue = totalShares * quote.price;
    const costValue = totalCost;
    const gain = marketValue - costValue;
    const gainPercent = costValue > 0 ? (gain / costValue) * 100 : 0;

    return {
      ...stock,
      shares: totalShares,
      costPrice: avgCostPrice,
      name: quote.name,
      currentPrice: quote.price,
      change: quote.change,
      changePercent: quote.changesPercentage,
      marketValue,
      costValue,
      gain,
      gainPercent,
      logo: getStockLogoUrl(stock.symbol),
      detailsWithGain,
    };
  });

  // 計算總計
  const totalMarketValue = stocksWithPrice.reduce((sum, stock) => sum + stock.marketValue, 0);
  const totalCostValue = stocksWithPrice.reduce((sum, stock) => sum + stock.costValue, 0);
  const totalGain = totalMarketValue - totalCostValue;
  const totalGainPercent = totalCostValue > 0 ? (totalGain / totalCostValue) * 100 : 0;

  /**
   * 新增股票
   */
  const addStock = (symbol: string, shares: number, costPrice: number, date: string, fee: number) => {
    setStocks(prevStocks => {
      // 檢查是否已存在
      const existingIndex = prevStocks.findIndex(s => s.symbol.toUpperCase() === symbol.toUpperCase());
      
      if (existingIndex !== -1) {
        // 股票已存在，新增一筆明細
        console.log('[Portfolio] Stock already exists, adding detail:', symbol);
        const updatedStocks = [...prevStocks];
        const newDetail: PurchaseDetail = {
          id: `detail_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
          date,
          shares,
          costPrice,
          fee,
        };
        updatedStocks[existingIndex] = {
          ...updatedStocks[existingIndex],
          details: [...updatedStocks[existingIndex].details, newDetail],
        };
        saveStocksToStorage(updatedStocks);
        console.log('[Portfolio] Added detail to stock:', symbol);
        return updatedStocks;
      } else {
        // 新增股票，同時新增第一筆明細
        const newDetail: PurchaseDetail = {
          id: `detail_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
          date,
          shares,
          costPrice,
          fee,
        };
        const newStock: PortfolioStock = {
          symbol: symbol.toUpperCase(),
          details: [newDetail],
        };
        const updatedStocks = [...prevStocks, newStock];
        saveStocksToStorage(updatedStocks);
        console.log('[Portfolio] Added stock with first detail:', newStock);
        return updatedStocks;
      }
    });
  };

  /**
   * 刪除股票
   */
  const removeStock = (symbol: string) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks.filter(s => s.symbol !== symbol);
      saveStocksToStorage(updatedStocks);
      console.log('[Portfolio] Removed stock:', symbol);
      return updatedStocks;
    });
  };

  /**
   * 更新股票
   */
  const updateStock = (symbol: string, shares: number, costPrice: number) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks.map(stock =>
        stock.symbol === symbol
          ? { ...stock, shares, costPrice }
          : stock
      );
      saveStocksToStorage(updatedStocks);
      console.log('[Portfolio] Updated stock:', symbol);
      return updatedStocks;
    });
  };

  /**
   * 清空所有股票
   */
  const clearAllStocks = () => {
    setStocks([]);
    saveStocksToStorage([]);
    console.log('[Portfolio] Cleared all stocks');
  };

  /**
   * 新增買進明細
   */
  const addDetail = (symbol: string, detail: Omit<PurchaseDetail, 'id'>) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks.map(stock => {
        if (stock.symbol === symbol) {
          const newDetail: PurchaseDetail = {
            ...detail,
            id: `detail_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
          };
          const details = stock.details || [];
          return {
            ...stock,
            details: [...details, newDetail],
          };
        }
        return stock;
      });
      saveStocksToStorage(updatedStocks);
      console.log('[Portfolio] Added detail to stock:', symbol);
      return updatedStocks;
    });
  };

  /**
   * 更新買進明細
   */
  const updateDetail = (symbol: string, detailId: string, updatedDetail: Partial<Omit<PurchaseDetail, 'id'>>) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks.map(stock => {
        if (stock.symbol === symbol && stock.details) {
          const details = stock.details.map(detail =>
            detail.id === detailId
              ? { ...detail, ...updatedDetail }
              : detail
          );
          return { ...stock, details };
        }
        return stock;
      });
      saveStocksToStorage(updatedStocks);
      console.log('[Portfolio] Updated detail:', detailId, 'in stock:', symbol);
      return updatedStocks;
    });
  };

  /**
   * 刪除買進明細
   * 如果刪除後 details 為空陣列，則連同股票一併刪除
   */
  const removeDetail = (symbol: string, detailId: string) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks
        .map(stock => {
          if (stock.symbol === symbol && stock.details) {
            const details = stock.details.filter(detail => detail.id !== detailId);
            return { ...stock, details };
          }
          return stock;
        })
        .filter(stock => {
          // 如果 details 為空陣列，則過濾掉該股票
          if (stock.details && stock.details.length === 0) {
            console.log('[Portfolio] Removing stock with empty details:', stock.symbol);
            return false;
          }
          return true;
        });
      saveStocksToStorage(updatedStocks);
      console.log('[Portfolio] Removed detail:', detailId, 'from stock:', symbol);
      return updatedStocks;
    });
  };

  return {
    stocks: stocksWithPrice,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    addStock,
    removeStock,
    updateStock,
    clearAllStocks,
    addDetail,
    updateDetail,
    removeDetail,
  };
}

