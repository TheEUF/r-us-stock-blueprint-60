/**
 * 投資組合管理 Hook（擴展版）
 * 支援股票、債券、結構型商品
 * 使用 localStorage 儲存數據，保持向後相容性
 */

import { useState, useEffect } from 'react';
import { getStockLogoUrl } from '@/utils/logoUtils';
import type { PurchaseDetail, PortfolioStock } from './usePortfolioStocks';

const STORAGE_KEY = 'portfolio_stocks';  // 舊格式相容性
const INVESTMENTS_STORAGE_KEY = 'portfolio_stocks';  // 使用 portfolio_stocks 作為主要儲存鍵
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

// 投資類型
export type InvestmentType = 'stock' | 'bond' | 'structured';

// 擴展的投資項目（向後相容）
export interface PortfolioInvestment {
  symbol: string;
  type: InvestmentType;  // 新增：投資類型
  details: PurchaseDetail[];
  // 債券特定欄位
  bondData?: {
    isin: string;
    issuer: string;
    couponRate: number;
    maturityDate: string;
    paymentFrequency: string;
  };
  // 結構型商品特定欄位
  structuredData?: {
    isin: string;
    issuer: string;
    linkedAsset: string;
    protectionLevel: number;
    maturityDate: string;
    participationRate: number;
  };
}

// 帶價格的投資項目
export interface PortfolioInvestmentWithPrice extends PortfolioInvestment {
  shares: number;
  costPrice: number;
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  marketValue: number;
  costValue: number;
  gain: number;
  gainPercent: number;
  logo: string;
  detailsWithGain: Array<PurchaseDetail & {
    currentGain: number;
    currentGainPercent: number;
  }>;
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
    console.error('[PortfolioInvestments] Error fetching stock prices:', error);
    return new Map();
  }
}

/**
 * 從 localStorage 載入投資數據
 * 支援舊格式（PortfolioStock）和新格式（PortfolioInvestment）
 */
function loadInvestmentsFromStorage(): PortfolioInvestment[] {
  try {
    // 先嘗試載入新格式
    const newFormatData = localStorage.getItem(INVESTMENTS_STORAGE_KEY);
    if (newFormatData) {
      const investments = JSON.parse(newFormatData) as PortfolioInvestment[];
      console.log('[PortfolioInvestments] Loaded', investments.length, 'investments from new format');
      return investments;
    }

    // 如果沒有新格式，嘗試載入舊格式並轉換
    const oldFormatData = localStorage.getItem(STORAGE_KEY);
    if (oldFormatData) {
      const oldStocks = JSON.parse(oldFormatData) as PortfolioStock[];
      const migratedInvestments: PortfolioInvestment[] = oldStocks.map(stock => ({
        symbol: stock.symbol,
        type: 'stock' as const,
        details: stock.details,
      }));
      
      // 自動遷移到新格式
      saveInvestmentsToStorage(migratedInvestments);
      console.log('[PortfolioInvestments] Migrated', migratedInvestments.length, 'stocks from old format');
      return migratedInvestments;
    }

    return [];
  } catch (error) {
    console.error('[PortfolioInvestments] Error loading from localStorage:', error);
    return [];
  }
}

/**
 * 儲存投資數據到 localStorage
 */
function saveInvestmentsToStorage(investments: PortfolioInvestment[]) {
  try {
    localStorage.setItem(INVESTMENTS_STORAGE_KEY, JSON.stringify(investments));
    console.log('[PortfolioInvestments] Saved', investments.length, 'investments to localStorage');
  } catch (error) {
    console.error('[PortfolioInvestments] Error saving to localStorage:', error);
  }
}

export function usePortfolioInvestments() {
  const [investments, setInvestments] = useState<PortfolioInvestment[]>([]);
  const [priceMap, setPriceMap] = useState<Map<string, StockQuote>>(new Map());
  const [isLoading, setIsLoading] = useState(false);

  // 初始載入
  useEffect(() => {
    const loadedInvestments = loadInvestmentsFromStorage();
    setInvestments(loadedInvestments);
  }, []);

  // 當 investments 改變時，獲取股票價格數據
  useEffect(() => {
    const stockSymbols = investments
      .filter(inv => inv.type === 'stock')
      .map(inv => inv.symbol);
    
    if (stockSymbols.length === 0) {
      setPriceMap(new Map());
      return;
    }

    setIsLoading(true);
    fetchStockPrices(stockSymbols)
      .then(newPriceMap => {
        setPriceMap(newPriceMap);
        setIsLoading(false);
      })
      .catch(error => {
        console.error('[PortfolioInvestments] Error fetching prices:', error);
        setIsLoading(false);
      });
  }, [investments]);

  // 計算帶市價的投資數據
  const investmentsWithPrice: PortfolioInvestmentWithPrice[] = investments.map(investment => {
    // 計算總股數和平均成本
    const totalShares = investment.details.reduce((sum, detail) => sum + detail.shares, 0);
    const totalCost = investment.details.reduce((sum, detail) => sum + (detail.shares * detail.costPrice), 0);
    const avgCostPrice = totalShares > 0 ? totalCost / totalShares : 0;

    // 根據投資類型獲取當前價格
    let currentPrice = avgCostPrice;
    let name = investment.symbol;
    let change = 0;
    let changePercent = 0;

    if (investment.type === 'stock') {
      const quote = priceMap.get(investment.symbol);
      if (quote) {
        currentPrice = quote.price;
        name = quote.name;
        change = quote.change;
        changePercent = quote.changesPercentage;
      }
    } else if (investment.type === 'bond' && investment.bondData) {
      name = `${investment.bondData.issuer} ${investment.bondData.couponRate}%`;
      // 債券價格暫時使用成本價（未來可以整合債券價格 API）
    } else if (investment.type === 'structured' && investment.structuredData) {
      name = `${investment.structuredData.issuer} ${investment.structuredData.linkedAsset}`;
      // 結構型商品價格暫時使用成本價
    }

    // 計算明細盈虧
    const detailsWithGain = investment.details.map(detail => {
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

    // 計算總市值和盈虧
    const marketValue = totalShares * currentPrice;
    const costValue = totalCost;
    const gain = marketValue - costValue;
    const gainPercent = costValue > 0 ? (gain / costValue) * 100 : 0;

    return {
      ...investment,
      shares: totalShares,
      costPrice: avgCostPrice,
      name,
      currentPrice,
      change,
      changePercent,
      marketValue,
      costValue,
      gain,
      gainPercent,
      logo: investment.type === 'stock' ? getStockLogoUrl(investment.symbol) : '',
      detailsWithGain,
    };
  });

  // 計算總計
  const totalMarketValue = investmentsWithPrice.reduce((sum, inv) => sum + inv.marketValue, 0);
  const totalCostValue = investmentsWithPrice.reduce((sum, inv) => sum + inv.costValue, 0);
  const totalGain = totalMarketValue - totalCostValue;
  const totalGainPercent = totalCostValue > 0 ? (totalGain / totalCostValue) * 100 : 0;

  // 按投資類型分組統計
  const statsByType = {
    stock: {
      count: 0,
      marketValue: 0,
      costValue: 0,
      gain: 0,
      gainPercent: 0,
    },
    bond: {
      count: 0,
      marketValue: 0,
      costValue: 0,
      gain: 0,
      gainPercent: 0,
    },
    structured: {
      count: 0,
      marketValue: 0,
      costValue: 0,
      gain: 0,
      gainPercent: 0,
    },
  };

  investmentsWithPrice.forEach(inv => {
    const stats = statsByType[inv.type];
    stats.count++;
    stats.marketValue += inv.marketValue;
    stats.costValue += inv.costValue;
    stats.gain += inv.gain;
    stats.gainPercent = stats.costValue > 0 ? (stats.gain / stats.costValue) * 100 : 0;
  });

  /**
   * 新增投資
   */
  const addInvestment = (investment: Omit<PortfolioInvestment, 'details'>, detail: Omit<PurchaseDetail, 'id'>) => {
    setInvestments(prevInvestments => {
      const existingIndex = prevInvestments.findIndex(
        inv => inv.symbol.toUpperCase() === investment.symbol.toUpperCase() && inv.type === investment.type
      );

      const newDetail: PurchaseDetail = {
        ...detail,
        id: `detail_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      };

      if (existingIndex !== -1) {
        // 投資已存在，新增一筆明細
        const updatedInvestments = [...prevInvestments];
        updatedInvestments[existingIndex] = {
          ...updatedInvestments[existingIndex],
          details: [...updatedInvestments[existingIndex].details, newDetail],
        };
        saveInvestmentsToStorage(updatedInvestments);
        return updatedInvestments;
      } else {
        // 新增投資
        const newInvestment: PortfolioInvestment = {
          ...investment,
          symbol: investment.symbol.toUpperCase(),
          details: [newDetail],
        };
        const updatedInvestments = [...prevInvestments, newInvestment];
        saveInvestmentsToStorage(updatedInvestments);
        return updatedInvestments;
      }
    });
  };

  /**
   * 刪除投資
   */
  const removeInvestment = (symbol: string, type: InvestmentType) => {
    setInvestments(prevInvestments => {
      const updatedInvestments = prevInvestments.filter(
        inv => !(inv.symbol === symbol && inv.type === type)
      );
      saveInvestmentsToStorage(updatedInvestments);
      return updatedInvestments;
    });
  };

  /**
   * 新增買進明細
   */
  const addDetail = (symbol: string, type: InvestmentType, detail: Omit<PurchaseDetail, 'id'>) => {
    setInvestments(prevInvestments => {
      const updatedInvestments = prevInvestments.map(inv => {
        if (inv.symbol === symbol && inv.type === type) {
          const newDetail: PurchaseDetail = {
            ...detail,
            id: `detail_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`,
          };
          return {
            ...inv,
            details: [...inv.details, newDetail],
          };
        }
        return inv;
      });
      saveInvestmentsToStorage(updatedInvestments);
      return updatedInvestments;
    });
  };

  /**
   * 更新買進明細
   */
  const updateDetail = (
    symbol: string,
    type: InvestmentType,
    detailId: string,
    updatedDetail: Partial<Omit<PurchaseDetail, 'id'>>
  ) => {
    setInvestments(prevInvestments => {
      const updatedInvestments = prevInvestments.map(inv => {
        if (inv.symbol === symbol && inv.type === type) {
          const details = inv.details.map(detail =>
            detail.id === detailId ? { ...detail, ...updatedDetail } : detail
          );
          return { ...inv, details };
        }
        return inv;
      });
      saveInvestmentsToStorage(updatedInvestments);
      return updatedInvestments;
    });
  };

  /**
   * 刪除買進明細
   */
  const removeDetail = (symbol: string, type: InvestmentType, detailId: string) => {
    setInvestments(prevInvestments => {
      const updatedInvestments = prevInvestments
        .map(inv => {
          if (inv.symbol === symbol && inv.type === type) {
            const details = inv.details.filter(detail => detail.id !== detailId);
            return { ...inv, details };
          }
          return inv;
        })
        .filter(inv => inv.details.length > 0);  // 移除沒有明細的投資
      
      saveInvestmentsToStorage(updatedInvestments);
      return updatedInvestments;
    });
  };

  /**
   * 清空所有投資
   */
  const clearAllInvestments = () => {
    setInvestments([]);
    saveInvestmentsToStorage([]);
  };

  return {
    investments: investmentsWithPrice,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    statsByType,
    addInvestment,
    removeInvestment,
    addDetail,
    updateDetail,
    removeDetail,
    clearAllInvestments,
  };
}
