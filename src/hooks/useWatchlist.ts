import { useState, useEffect } from 'react';
import { getStockLogoUrlWithFallback } from '@/utils/logoUtils';

export interface WatchlistStock {
  symbol: string;
  name: string;
  group: number; // 1-5
  addedAt: string;
  price?: number;
  change?: number;
  changePercent?: number;
  logo: string; // 與庫存股票一致
}

const STORAGE_KEY = 'watchlist_stocks';
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

export function useWatchlist() {
  const [stocks, setStocks] = useState<WatchlistStock[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // 從 localStorage 載入資料
  useEffect(() => {
    const loadStocks = async () => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsedStocks = JSON.parse(stored);
          // 自動更新所有股票的 logo，優先使用本地，找不到則使用 FMP API
          const updatedStocks = await Promise.all(
            parsedStocks.map(async (stock: WatchlistStock) => ({
              ...stock,
              logo: await getStockLogoUrlWithFallback(stock.symbol),
            }))
          );
          setStocks(updatedStocks);
          console.log('[Watchlist] Loaded stocks from localStorage with updated logos:', updatedStocks);
        }
      } catch (error) {
        console.error('[Watchlist] Error loading from localStorage:', error);
      }
    };

    loadStocks();
  }, []);

  // 儲存到 localStorage
  const saveToStorage = (updatedStocks: WatchlistStock[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedStocks));
      console.log('[Watchlist] Saved to localStorage:', updatedStocks);
    } catch (error) {
      console.error('[Watchlist] Error saving to localStorage:', error);
    }
  };

  // 獲取股票即時價格
  const fetchStockPrice = async (symbol: string): Promise<Partial<WatchlistStock>> => {
    try {
      const response = await fetch(
        `https://financialmodelingprep.com/api/v3/quote/${symbol}?apikey=${FMP_API_KEY}`
      );
      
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
      
      return {};
    } catch (error) {
      console.error(`[Watchlist] Error fetching price for ${symbol}:`, error);
      return {};
    }
  };


  // 更新所有股票的即時價格
  const updatePrices = async () => {
    if (stocks.length === 0) return;

    setIsLoading(true);
    console.log('[Watchlist] Updating prices for', stocks.length, 'stocks');

    try {
      const updatedStocks = await Promise.all(
        stocks.map(async (stock) => {
          const priceData = await fetchStockPrice(stock.symbol);
          return {
            ...stock,
            ...priceData,
          };
        })
      );

      setStocks(updatedStocks);
      saveToStorage(updatedStocks);
      console.log('[Watchlist] Prices updated:', updatedStocks);
    } catch (error) {
      console.error('[Watchlist] Error updating prices:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // 新增股票到自選股
  const addStock = async (symbol: string, group: number) => {
    console.log(`[Watchlist] Adding stock: ${symbol} to group ${group}`);

    // 檢查是否已存在於該群組
    const existingStock = stocks.find(
      (s) => s.symbol === symbol && s.group === group
    );

    if (existingStock) {
      console.log('[Watchlist] Stock already exists in this group');
      return false;
    }

    setIsLoading(true);

    try {
      // 獲取股票資訊
      const [priceData, logo] = await Promise.all([
        fetchStockPrice(symbol),
        getStockLogoUrlWithFallback(symbol.toUpperCase()),
      ]);

      const newStock: WatchlistStock = {
        symbol: symbol.toUpperCase(),
        name: priceData.name || symbol,
        group,
        addedAt: new Date().toISOString(),
        price: priceData.price,
        change: priceData.change,
        changePercent: priceData.changePercent,
        logo,
      };

      const updatedStocks = [...stocks, newStock];
      setStocks(updatedStocks);
      saveToStorage(updatedStocks);

      console.log('[Watchlist] Stock added:', newStock);
      return true;
    } catch (error) {
      console.error('[Watchlist] Error adding stock:', error);
      return false;
    } finally {
      setIsLoading(false);
    }
  };

  // 刪除股票
  const deleteStock = (symbol: string, group: number) => {
    console.log(`[Watchlist] Deleting stock: ${symbol} from group ${group}`);

    const updatedStocks = stocks.filter(
      (s) => !(s.symbol === symbol && s.group === group)
    );

    setStocks(updatedStocks);
    saveToStorage(updatedStocks);

    console.log('[Watchlist] Stock deleted');
  };

  // 根據群組獲取股票
  const getStocksByGroup = (group: number): WatchlistStock[] => {
    return stocks.filter((s) => s.group === group);
  };

  // 頁面載入時自動更新股價
  useEffect(() => {
    if (stocks.length === 0) return;
    
    // 只在頁面載入時更新一次，不設定定時器
    updatePrices();
  }, [stocks.length]);

  return {
    stocks,
    isLoading,
    addStock,
    deleteStock,
    getStocksByGroup,
    updatePrices,
  };
}
