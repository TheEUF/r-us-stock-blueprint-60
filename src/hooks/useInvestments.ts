/**
 * 投資管理 Hook
 * 整合原系統的 usePortfolioStocks 和新系統的功能
 */

import { useState, useEffect } from 'react';
import type { Investment, StockInvestment, BondInvestment, StructuredInvestment, AssetType } from '@/types/investment';
import { InvestmentService } from '@/services/investmentService';

export function useInvestments() {
  const [investments, setInvestments] = useState<Investment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 初始載入
  useEffect(() => {
    loadInvestments();
  }, []);

  // 載入所有投資
  const loadInvestments = () => {
    try {
      const data = InvestmentService.loadAll();
      setInvestments(data);
      console.log('[useInvestments] Loaded', data.length, 'investments');
    } catch (err) {
      console.error('[useInvestments] Error loading investments:', err);
      setError('載入投資資料失敗');
    }
  };

  // 新增投資
  const addInvestment = (investment: Investment) => {
    try {
      InvestmentService.add(investment);
      loadInvestments();
    } catch (err) {
      console.error('[useInvestments] Error adding investment:', err);
      setError('新增投資失敗');
    }
  };

  // 更新投資
  const updateInvestment = (id: string, type: AssetType, updates: Partial<Investment>) => {
    try {
      InvestmentService.update(id, type, updates);
      loadInvestments();
    } catch (err) {
      console.error('[useInvestments] Error updating investment:', err);
      setError('更新投資失敗');
    }
  };

  // 刪除投資
  const removeInvestment = (id: string, type: AssetType) => {
    try {
      InvestmentService.remove(id, type);
      loadInvestments();
    } catch (err) {
      console.error('[useInvestments] Error removing investment:', err);
      setError('刪除投資失敗');
    }
  };

  // 清空所有投資
  const clearAll = () => {
    try {
      InvestmentService.clearAll();
      loadInvestments();
    } catch (err) {
      console.error('[useInvestments] Error clearing investments:', err);
      setError('清空投資失敗');
    }
  };

  // 依類型篩選
  const stocks = investments.filter(inv => inv.type === 'stock') as StockInvestment[];
  const bonds = investments.filter(inv => inv.type === 'bond') as BondInvestment[];
  const structuredNotes = investments.filter(inv => inv.type === 'structured') as StructuredInvestment[];

  // 計算摘要
  const summary = InvestmentService.calculatePortfolioSummary(investments);

  return {
    // 資料
    investments,
    stocks,
    bonds,
    structuredNotes,
    summary,
    
    // 狀態
    isLoading,
    error,
    
    // 操作
    addInvestment,
    updateInvestment,
    removeInvestment,
    clearAll,
    reload: loadInvestments,
  };
}

/**
 * 股票投資 Hook（與原系統相容）
 */
export function useStockInvestments() {
  const { stocks, summary, addInvestment, updateInvestment, removeInvestment, isLoading } = useInvestments();
  const [priceMap, setPriceMap] = useState<Map<string, any>>(new Map());

  // 獲取股票價格
  useEffect(() => {
    if (stocks.length === 0) {
      setPriceMap(new Map());
      return;
    }

    const symbols = stocks.map(stock => stock.ticker).filter(Boolean) as string[];
    
    if (symbols.length === 0) return;

    InvestmentService.fetchStockPrices(symbols)
      .then(prices => {
        setPriceMap(prices);
        
        // 更新股票價格
        stocks.forEach(stock => {
          if (stock.ticker) {
            const quote = prices.get(stock.ticker);
            if (quote) {
              const newValue = stock.shares * quote.price;
              const newPnL = newValue - stock.initialInvestment;
              const newPnLPercent = stock.initialInvestment > 0 
                ? (newPnL / stock.initialInvestment) * 100 
                : 0;

              updateInvestment(stock.id, 'stock', {
                currentPrice: quote.price,
                currentValue: newValue,
                unrealizedPnL: newPnL,
                unrealizedPnLPercent: newPnLPercent,
                name: quote.name,
                lastUpdated: new Date().toISOString(),
              });
            }
          }
        });
      })
      .catch(err => {
        console.error('[useStockInvestments] Error fetching prices:', err);
      });
  }, [stocks.length]);

  return {
    stocks,
    priceMap,
    isLoading,
    totalMarketValue: summary.assetAllocation.stock.value,
    totalCostValue: stocks.reduce((sum, stock) => sum + stock.initialInvestment, 0),
    totalGain: stocks.reduce((sum, stock) => sum + stock.unrealizedPnL, 0),
    totalGainPercent: summary.assetAllocation.stock.percentage,
    addStock: addInvestment,
    updateStock: updateInvestment,
    removeStock: removeInvestment,
  };
}
