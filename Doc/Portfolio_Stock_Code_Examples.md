# 股票庫存管理功能 - 程式碼範例集

本文件提供股票庫存管理功能的關鍵程式碼範例，方便開發者快速參考和學習。

---

## 目錄

1. [問題範例：錯誤的實作方式](#問題範例錯誤的實作方式)
2. [解決方案：正確的實作方式](#解決方案正確的實作方式)
3. [usePortfolioStocks Hook 完整實作](#useportfoliostocks-hook-完整實作)
4. [PortfolioEnhanced 父組件](#portfolioenhanced-父組件)
5. [PortfolioStocksList 子組件](#portfoliostockslist-子組件)
6. [AddStockDialog 對話框組件](#addstockdialog-對話框組件)
7. [localStorage 操作](#localstorage-操作)
8. [FMP API 整合](#fmp-api-整合)
9. [TypeScript 類型定義](#typescript-類型定義)

---

## 問題範例：錯誤的實作方式

### ❌ 在多個組件中重複呼叫同一個 Hook

這是導致狀態不同步的根本原因：

```tsx
// ❌ 錯誤做法：PortfolioEnhanced.tsx
export default function PortfolioEnhanced() {
  // 實例 A - 父組件的 Hook 實例
  const { addStock } = usePortfolioStocks();
  
  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);  // 更新實例 A 的狀態
  };
  
  return (
    <div>
      {/* 沒有傳遞狀態給子組件 */}
      <PortfolioStocksList />
      <AddStockDialog onAdd={handleAddStock} />
    </div>
  );
}

// ❌ 錯誤做法：PortfolioStocksList.tsx
export function PortfolioStocksList() {
  // 實例 B - 子組件的 Hook 實例（獨立的！）
  const { stocks, removeStock } = usePortfolioStocks();
  
  // 顯示的是實例 B 的 stocks，不會收到實例 A 的更新
  return (
    <div>
      {stocks.map(stock => (
        <div key={stock.symbol}>{stock.symbol}</div>
      ))}
    </div>
  );
}
```

**問題說明**：
- `PortfolioEnhanced` 和 `PortfolioStocksList` 各自呼叫 `usePortfolioStocks()`
- React 會為每次呼叫創建獨立的狀態實例
- 實例 A 的 `addStock` 只更新實例 A 的 `stocks`
- 實例 B 的 `stocks` 保持不變，導致 UI 不更新

---

## 解決方案：正確的實作方式

### ✅ 狀態提升到父組件，透過 Props 傳遞

```tsx
// ✅ 正確做法：PortfolioEnhanced.tsx
export default function PortfolioEnhanced() {
  // 唯一的 Hook 實例，在父組件中創建
  const portfolioStocks = usePortfolioStocks();
  const { addStock } = portfolioStocks;
  
  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);  // 更新共享狀態
    setActiveSegment("stocks");  // 自動切換到股票分頁
  };
  
  return (
    <div>
      {/* 透過 props 傳遞整個 Hook 結果 */}
      <PortfolioStocksList 
        portfolioStocks={portfolioStocks}
        onEditStock={handleEditStock}
      />
      <AddStockDialog onAdd={handleAddStock} />
    </div>
  );
}

// ✅ 正確做法：PortfolioStocksList.tsx
interface PortfolioStocksListProps {
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
}

export function PortfolioStocksList({ 
  portfolioStocks,
  onEditStock 
}: PortfolioStocksListProps) {
  // 從 props 解構，使用共享狀態
  const {
    stocks,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    removeStock,
  } = portfolioStocks;
  
  // 現在 stocks 會即時更新！
  return (
    <div>
      {stocks.map(stock => (
        <div key={stock.symbol}>
          {stock.symbol} - ${stock.currentPrice}
          <button onClick={() => removeStock(stock.symbol)}>刪除</button>
        </div>
      ))}
    </div>
  );
}
```

**關鍵改進**：
1. 只在父組件呼叫一次 `usePortfolioStocks()`
2. 將完整的 Hook 返回值作為 prop 傳遞
3. 子組件從 props 接收狀態，不自己創建
4. 所有組件共享同一個狀態實例

---

## usePortfolioStocks Hook 完整實作

```typescript
// src/hooks/usePortfolioStocks.ts
import { useState, useEffect } from 'react';

const STORAGE_KEY = 'portfolio_stocks';
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;

// 基礎股票資料類型
export interface PortfolioStock {
  symbol: string;
  shares: number;
  costPrice: number;
  addedAt: string;
}

// 帶市價的股票資料類型
export interface PortfolioStockWithPrice extends PortfolioStock {
  name: string;
  currentPrice: number;
  change: number;
  changePercent: number;
  marketValue: number;
  costValue: number;
  gain: number;
  gainPercent: number;
  logo: string;
}

// API 回應類型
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

/**
 * 股票庫存管理 Hook
 */
export function usePortfolioStocks() {
  const [stocks, setStocks] = useState<PortfolioStock[]>([]);
  const [priceMap, setPriceMap] = useState<Map<string, StockQuote>>(new Map());
  const [isLoading, setIsLoading] = useState(false);

  // 初始載入 localStorage 資料
  useEffect(() => {
    const loadedStocks = loadStocksFromStorage();
    setStocks(loadedStocks);
    console.log('[Portfolio] Loaded', loadedStocks.length, 'stocks from localStorage');
  }, []);

  // 當 stocks 改變時，獲取最新價格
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
  }, [stocks]);  // 依賴 stocks，確保新增股票後自動獲取價格

  // 計算帶市價的股票資料
  const stocksWithPrice: PortfolioStockWithPrice[] = stocks.map(stock => {
    const quote = priceMap.get(stock.symbol);

    if (!quote) {
      // 如果沒有市價數據，使用成本價作為當前價
      return {
        ...stock,
        name: stock.symbol,
        currentPrice: stock.costPrice,
        change: 0,
        changePercent: 0,
        marketValue: stock.shares * stock.costPrice,
        costValue: stock.shares * stock.costPrice,
        gain: 0,
        gainPercent: 0,
        logo: `https://financialmodelingprep.com/image-stock/${stock.symbol}.png`,
      };
    }

    const marketValue = stock.shares * quote.price;
    const costValue = stock.shares * stock.costPrice;
    const gain = marketValue - costValue;
    const gainPercent = (gain / costValue) * 100;

    return {
      ...stock,
      name: quote.name,
      currentPrice: quote.price,
      change: quote.change,
      changePercent: quote.changesPercentage,
      marketValue,
      costValue,
      gain,
      gainPercent,
      logo: `https://financialmodelingprep.com/image-stock/${stock.symbol}.png`,
    };
  });

  // 計算總計
  const totalMarketValue = stocksWithPrice.reduce((sum, stock) => sum + stock.marketValue, 0);
  const totalCostValue = stocksWithPrice.reduce((sum, stock) => sum + stock.costValue, 0);
  const totalGain = totalMarketValue - totalCostValue;
  const totalGainPercent = totalCostValue > 0 ? (totalGain / totalCostValue) * 100 : 0;

  /**
   * 新增股票
   * 使用函數式更新確保基於最新狀態
   */
  const addStock = (symbol: string, shares: number, costPrice: number) => {
    setStocks(prevStocks => {
      // 檢查是否已存在
      const existingIndex = prevStocks.findIndex(
        s => s.symbol.toUpperCase() === symbol.toUpperCase()
      );
      
      if (existingIndex !== -1) {
        // 更新現有股票
        console.log('[Portfolio] Stock already exists, updating:', symbol);
        const updatedStocks = [...prevStocks];
        updatedStocks[existingIndex] = {
          ...updatedStocks[existingIndex],
          shares,
          costPrice,
        };
        saveStocksToStorage(updatedStocks);
        console.log('[Portfolio] Updated stock:', symbol);
        return updatedStocks;
      } else {
        // 新增股票
        const newStock: PortfolioStock = {
          symbol: symbol.toUpperCase(),
          shares,
          costPrice,
          addedAt: new Date().toISOString(),
        };
        const updatedStocks = [...prevStocks, newStock];
        saveStocksToStorage(updatedStocks);
        console.log('[Portfolio] Added stock:', newStock);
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
  };
}
```

**關鍵設計要點**：

1. **函數式更新**: `setStocks(prevStocks => ...)` 確保基於最新狀態
2. **useEffect 依賴**: 價格更新依賴 `stocks`，新增後自動獲取價格
3. **localStorage 同步**: 每次狀態更新都同步寫入
4. **錯誤處理**: API 失敗返回空 Map，不中斷 UI
5. **類型安全**: 完整的 TypeScript 類型定義

---

## PortfolioEnhanced 父組件

```tsx
// src/components/PortfolioEnhanced.tsx
import { useState } from "react";
import { PortfolioStocksList } from "./PortfolioStocksList";
import { AddStockDialog } from "./AddStockDialog";
import { usePortfolioStocks } from "@/hooks/usePortfolioStocks";

export default function PortfolioEnhanced() {
  const [activeSegment, setActiveSegment] = useState("overview");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingStock, setEditingStock] = useState<{
    symbol: string;
    shares: number;
    costPrice: number;
  } | null>(null);
  
  // ✅ 在父組件中使用 Hook，創建唯一的狀態實例
  const portfolioStocks = usePortfolioStocks();
  const { addStock } = portfolioStocks;

  /**
   * 處理新增股票
   * 新增後自動切換到股票分頁
   */
  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);
    setActiveSegment("stocks");  // 切換到股票標籤頁
  };

  /**
   * 處理編輯股票
   * 開啟對話框並填充現有資料
   */
  const handleEditStock = (stock: { symbol: string; shares: number; costPrice: number }) => {
    setEditingStock(stock);
    setShowAddDialog(true);
  };

  /**
   * 處理對話框關閉
   * 清空編輯狀態
   */
  const handleDialogClose = (open: boolean) => {
    setShowAddDialog(open);
    if (!open) {
      setEditingStock(null);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 分頁標籤 */}
      <div className="flex border-b">
        <button
          className={activeSegment === "overview" ? "active" : ""}
          onClick={() => setActiveSegment("overview")}
        >
          總覽
        </button>
        <button
          className={activeSegment === "stocks" ? "active" : ""}
          onClick={() => setActiveSegment("stocks")}
        >
          股票
        </button>
        <button
          className={activeSegment === "bonds" ? "active" : ""}
          onClick={() => setActiveSegment("bonds")}
        >
          債券
        </button>
        <button
          className={activeSegment === "structured" ? "active" : ""}
          onClick={() => setActiveSegment("structured")}
        >
          結構債
        </button>
      </div>
      
      {/* 內容區域 */}
      <div className="p-4">
        {activeSegment === "overview" && <OverviewCard />}
        
        {/* ✅ 將 portfolioStocks 傳遞給子組件 */}
        {activeSegment === "stocks" && (
          <PortfolioStocksList 
            onEditStock={handleEditStock}
            portfolioStocks={portfolioStocks}
          />
        )}
        
        {activeSegment === "bonds" && <BondsList />}
        {activeSegment === "structured" && <StructuredList />}
      </div>
      
      {/* 新增庫存按鈕 */}
      <button
        className="fixed bottom-4 right-4 bg-blue-500 text-white rounded-full p-4"
        onClick={() => setShowAddDialog(true)}
      >
        新增庫存
      </button>
      
      {/* 新增/編輯股票對話框 */}
      <AddStockDialog
        open={showAddDialog}
        onOpenChange={handleDialogClose}
        onAdd={handleAddStock}
        editingStock={editingStock}
      />
    </div>
  );
}
```

---

## PortfolioStocksList 子組件

```tsx
// src/components/PortfolioStocksList.tsx
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Edit } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { usePortfolioStocks } from '@/hooks/usePortfolioStocks';

// 顏色規則
const colors = {
  primary: "#1A1A1A",
  secondary: "#666666",
  gain: "#E74C3C",    // 獲利紅
  loss: "#27AE60",    // 虧損綠
};

interface PortfolioStocksListProps {
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;  // ✅ 接收 Hook 結果
}

export function PortfolioStocksList({ 
  onEditStock,
  portfolioStocks  // ✅ 從 props 接收
}: PortfolioStocksListProps) {
  const navigate = useNavigate();
  
  // ✅ 從 props 解構，使用共享狀態
  const {
    stocks,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    removeStock,
  } = portfolioStocks;
  
  // 除錯日誌
  console.log('[PortfolioStocksList] Rendering with', stocks.length, 'stocks');
  console.log('[PortfolioStocksList] Stock symbols:', stocks.map(s => s.symbol).join(', '));

  /**
   * 格式化貨幣
   */
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  /**
   * 格式化百分比
   */
  const formatPercent = (percent: number) => {
    return `${percent >= 0 ? '+' : ''}${percent.toFixed(2)}%`;
  };

  /**
   * 取得損益顏色
   */
  const getGainColor = (gain: number) => {
    return gain >= 0 ? colors.gain : colors.loss;
  };

  /**
   * 點擊股票卡片，導航到個股頁面
   */
  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  /**
   * 刪除股票
   */
  const handleDeleteStock = (symbol: string, e: React.MouseEvent) => {
    console.log('[Delete] Button clicked for:', symbol);
    e.stopPropagation();  // 防止觸發 handleStockClick
    
    removeStock(symbol);
    console.log('[Delete] removeStock called');
  };

  /**
   * 編輯股票
   */
  const handleEditStock = (stock: typeof stocks[0], e: React.MouseEvent) => {
    e.stopPropagation();  // 防止觸發 handleStockClick
    
    if (onEditStock) {
      onEditStock({
        symbol: stock.symbol,
        shares: stock.shares,
        costPrice: stock.costPrice,
      });
    }
  };

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="space-y-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="text-center">載入中...</div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // 空狀態
  if (stocks.length === 0) {
    return (
      <div className="space-y-4">
        <Card className="bg-blue-50 border-blue-200">
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="text-center">
                <div className="text-gray-600 mb-1">總市值</div>
                <div className="font-bold text-lg">$0</div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總成本</div>
                <div className="font-bold text-lg">$0</div>
              </div>
              <div className="text-center">
                <div className="text-gray-600 mb-1">總損益</div>
                <div className="font-bold text-lg">$0</div>
                <div className="text-xs">(+0.00%)</div>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <div className="text-center text-gray-500 py-8">
          尚未新增任何股票，請點擊「新增庫存」按鈕開始
        </div>
      </div>
    );
  }

  // 股票列表
  return (
    <div className="space-y-4">
      {/* 總計卡片 */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="text-gray-600 mb-1">總市值</div>
              <div className="font-bold text-lg" style={{ color: colors.primary }}>
                {formatCurrency(totalMarketValue)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-600 mb-1">總成本</div>
              <div className="font-bold text-lg" style={{ color: colors.primary }}>
                {formatCurrency(totalCostValue)}
              </div>
            </div>
            <div className="text-center">
              <div className="text-gray-600 mb-1">總損益</div>
              <div className="font-bold text-lg" style={{ color: getGainColor(totalGain) }}>
                {formatCurrency(totalGain)}
              </div>
              <div className="text-xs" style={{ color: getGainColor(totalGain) }}>
                ({formatPercent(totalGainPercent)})
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* 股票列表 */}
      <div className="space-y-3">
        {stocks.map((stock) => (
          <Card 
            key={stock.symbol}
            className="cursor-pointer hover:shadow-md transition-shadow"
            onClick={() => handleStockClick(stock.symbol)}
          >
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                {/* 左側：Logo 和資訊 */}
                <div className="flex items-center gap-3 flex-1">
                  <img
                    src={stock.logo}
                    alt={stock.symbol}
                    className="w-10 h-10 rounded-full"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder-stock.png';
                    }}
                  />
                  <div className="flex-1">
                    <div className="font-bold" style={{ color: colors.primary }}>
                      {stock.symbol}
                    </div>
                    <div className="text-sm" style={{ color: colors.secondary }}>
                      {stock.name}
                    </div>
                  </div>
                </div>

                {/* 中間：數據 */}
                <div className="grid grid-cols-3 gap-4 text-sm flex-1">
                  <div className="text-center">
                    <div className="text-gray-600">股數</div>
                    <div className="font-bold">{stock.shares}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600">市價均</div>
                    <div className="font-bold">${stock.currentPrice.toFixed(2)}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-gray-600">成本均</div>
                    <div className="font-bold">${stock.costPrice.toFixed(2)}</div>
                  </div>
                </div>

                {/* 右側：損益和操作 */}
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div 
                      className="font-bold text-lg"
                      style={{ color: getGainColor(stock.gain) }}
                    >
                      {formatCurrency(stock.gain)}
                    </div>
                    <div 
                      className="text-sm"
                      style={{ color: getGainColor(stock.gain) }}
                    >
                      ({formatPercent(stock.gainPercent)})
                    </div>
                  </div>
                  
                  {/* 操作按鈕 */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => handleEditStock(stock, e)}
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => handleDeleteStock(stock.symbol, e)}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
```

---

## AddStockDialog 對話框組件

```tsx
// src/components/AddStockDialog.tsx
import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

interface AddStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (symbol: string, shares: number, costPrice: number) => void;
  editingStock?: { symbol: string; shares: number; costPrice: number } | null;
}

export function AddStockDialog({ 
  open, 
  onOpenChange, 
  onAdd,
  editingStock 
}: AddStockDialogProps) {
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [costPrice, setCostPrice] = useState("");

  // 編輯模式：填充現有資料
  useEffect(() => {
    if (editingStock) {
      setSymbol(editingStock.symbol);
      setShares(editingStock.shares.toString());
      setCostPrice(editingStock.costPrice.toString());
    } else {
      // 新增模式：清空表單
      setSymbol("");
      setShares("");
      setCostPrice("");
    }
  }, [editingStock, open]);

  /**
   * 處理表單提交
   */
  const handleSubmit = () => {
    // 驗證必填欄位
    if (!symbol.trim() || !shares || !costPrice) {
      toast.error("請填寫所有欄位");
      return;
    }

    // 轉換數值
    const sharesNum = parseFloat(shares);
    const costPriceNum = parseFloat(costPrice);

    // 驗證數值範圍
    if (isNaN(sharesNum) || isNaN(costPriceNum)) {
      toast.error("請輸入有效的數字");
      return;
    }

    if (sharesNum <= 0 || costPriceNum <= 0) {
      toast.error("股數和成本價必須大於 0");
      return;
    }

    // 呼叫父組件的 callback
    onAdd(symbol.trim().toUpperCase(), sharesNum, costPriceNum);
    
    // 清空表單
    setSymbol("");
    setShares("");
    setCostPrice("");
    
    // 關閉對話框
    onOpenChange(false);
    
    // 顯示成功訊息
    toast.success(
      editingStock 
        ? `成功更新股票 ${symbol.toUpperCase()}` 
        : `成功新增股票 ${symbol.toUpperCase()}`
    );
  };

  /**
   * 處理取消
   */
  const handleCancel = () => {
    setSymbol("");
    setShares("");
    setCostPrice("");
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>
            {editingStock ? "編輯股票" : "新增股票"}
          </DialogTitle>
        </DialogHeader>
        
        <div className="grid gap-4 py-4">
          {/* 股票代碼 */}
          <div className="grid gap-2">
            <Label htmlFor="symbol">股票代碼</Label>
            <Input
              id="symbol"
              placeholder="例如：AAPL"
              value={symbol}
              onChange={(e) => setSymbol(e.target.value.toUpperCase())}
              disabled={!!editingStock}  // 編輯模式不可修改代碼
            />
          </div>

          {/* 股數 */}
          <div className="grid gap-2">
            <Label htmlFor="shares">股數</Label>
            <Input
              id="shares"
              type="number"
              placeholder="例如：100"
              value={shares}
              onChange={(e) => setShares(e.target.value)}
              min="0"
              step="1"
            />
          </div>

          {/* 成本價 */}
          <div className="grid gap-2">
            <Label htmlFor="costPrice">成本價</Label>
            <Input
              id="costPrice"
              type="number"
              placeholder="例如：150.00"
              value={costPrice}
              onChange={(e) => setCostPrice(e.target.value)}
              min="0"
              step="0.01"
            />
          </div>
        </div>

        {/* 按鈕 */}
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={handleCancel}>
            取消
          </Button>
          <Button onClick={handleSubmit}>
            {editingStock ? "更新" : "新增"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
```

---

## localStorage 操作

```typescript
// localStorage 相關函數
const STORAGE_KEY = 'portfolio_stocks';

/**
 * 從 localStorage 載入股票數據
 * 包含錯誤處理，確保不會因為解析錯誤而崩潰
 */
function loadStocksFromStorage(): PortfolioStock[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    
    // 檢查是否有資料
    if (!stored) {
      console.log('[Portfolio] No data in localStorage');
      return [];
    }
    
    // 解析 JSON
    const stocks = JSON.parse(stored) as PortfolioStock[];
    console.log('[Portfolio] Loaded', stocks.length, 'stocks from localStorage');
    
    return stocks;
  } catch (error) {
    console.error('[Portfolio] Error loading from localStorage:', error);
    return [];
  }
}

/**
 * 儲存股票數據到 localStorage
 * 包含錯誤處理，確保不會因為儲存失敗而崩潰
 */
function saveStocksToStorage(stocks: PortfolioStock[]) {
  try {
    const json = JSON.stringify(stocks);
    localStorage.setItem(STORAGE_KEY, json);
    console.log('[Portfolio] Saved', stocks.length, 'stocks to localStorage');
  } catch (error) {
    console.error('[Portfolio] Error saving to localStorage:', error);
    
    // 可能是 quota 超出限制
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.error('[Portfolio] localStorage quota exceeded');
      // 可以在這裡通知使用者或清理舊資料
    }
  }
}

/**
 * 清空 localStorage 中的股票數據
 */
function clearStocksFromStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    console.log('[Portfolio] Cleared localStorage');
  } catch (error) {
    console.error('[Portfolio] Error clearing localStorage:', error);
  }
}

/**
 * 檢查 localStorage 是否可用
 */
function isLocalStorageAvailable(): boolean {
  try {
    const testKey = '__localStorage_test__';
    localStorage.setItem(testKey, 'test');
    localStorage.removeItem(testKey);
    return true;
  } catch (error) {
    console.error('[Portfolio] localStorage is not available:', error);
    return false;
  }
}
```

**localStorage 資料結構範例**：

```json
{
  "portfolio_stocks": [
    {
      "symbol": "AAPL",
      "shares": 100,
      "costPrice": 150,
      "addedAt": "2025-10-28T07:15:09.535Z"
    },
    {
      "symbol": "NVDA",
      "shares": 60,
      "costPrice": 136,
      "addedAt": "2025-10-28T07:20:15.123Z"
    },
    {
      "symbol": "TSLA",
      "shares": 50,
      "costPrice": 200,
      "addedAt": "2025-10-28T07:25:30.456Z"
    }
  ]
}
```

---

## FMP API 整合

```typescript
// FMP API 相關函數
const FMP_API_KEY = import.meta.env.VITE_FMP_API_KEY;
const FMP_BASE_URL = 'https://financialmodelingprep.com/api/v3';

/**
 * 從 FMP API 獲取股票報價
 * 支援批量查詢，一次可查詢多支股票
 * 
 * @param symbols 股票代碼陣列
 * @returns Map<symbol, StockQuote>
 */
async function fetchStockPrices(symbols: string[]): Promise<Map<string, StockQuote>> {
  // 空陣列直接返回
  if (symbols.length === 0) {
    return new Map();
  }

  try {
    // 組合 API URL
    const symbolsParam = symbols.join(',');
    const url = `${FMP_BASE_URL}/quote/${symbolsParam}?apikey=${FMP_API_KEY}`;
    
    console.log('[Portfolio] Fetching prices for:', symbolsParam);
    
    // 發送請求
    const response = await fetch(url);
    
    // 檢查 HTTP 狀態
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    // 解析 JSON
    const data: StockQuote[] = await response.json();
    console.log('[Portfolio] Received', data.length, 'quotes');
    
    // 轉換為 Map 方便查找
    const priceMap = new Map<string, StockQuote>();
    data.forEach(quote => {
      priceMap.set(quote.symbol, quote);
    });
    
    return priceMap;
  } catch (error) {
    console.error('[Portfolio] Error fetching stock prices:', error);
    
    // 返回空 Map，不中斷 UI
    return new Map();
  }
}

/**
 * 獲取單一股票報價
 * 
 * @param symbol 股票代碼
 * @returns StockQuote | null
 */
async function fetchSingleStockPrice(symbol: string): Promise<StockQuote | null> {
  try {
    const url = `${FMP_BASE_URL}/quote/${symbol}?apikey=${FMP_API_KEY}`;
    
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data: StockQuote[] = await response.json();
    
    // API 返回陣列，取第一個
    return data.length > 0 ? data[0] : null;
  } catch (error) {
    console.error('[Portfolio] Error fetching single stock price:', error);
    return null;
  }
}

/**
 * 檢查股票代碼是否有效
 * 
 * @param symbol 股票代碼
 * @returns boolean
 */
async function isValidStockSymbol(symbol: string): Promise<boolean> {
  try {
    const quote = await fetchSingleStockPrice(symbol);
    return quote !== null;
  } catch (error) {
    return false;
  }
}
```

**FMP API 回應範例**：

```json
[
  {
    "symbol": "AAPL",
    "name": "Apple Inc.",
    "price": 268.81,
    "changesPercentage": 2.27913,
    "change": 5.99,
    "dayLow": 262.5,
    "dayHigh": 269.5,
    "yearHigh": 275.0,
    "yearLow": 164.08,
    "marketCap": 4200000000000,
    "priceAvg50": 250.5,
    "priceAvg200": 230.2,
    "volume": 45678900,
    "avgVolume": 50000000,
    "exchange": "NASDAQ",
    "open": 263.0,
    "previousClose": 262.82,
    "eps": 6.42,
    "pe": 41.87,
    "earningsAnnouncement": "2025-01-30T21:00:00.000+0000",
    "sharesOutstanding": 15634200000,
    "timestamp": 1730131200
  }
]
```

---

## TypeScript 類型定義

```typescript
// src/types/portfolio.ts

/**
 * 基礎股票資料
 * 儲存在 localStorage 的資料結構
 */
export interface PortfolioStock {
  symbol: string;        // 股票代碼（大寫）
  shares: number;        // 持有股數
  costPrice: number;     // 成本價（平均買入價）
  addedAt: string;       // 新增時間（ISO 8601 格式）
}

/**
 * 帶市價的股票資料
 * 包含即時市價和計算後的損益資訊
 */
export interface PortfolioStockWithPrice extends PortfolioStock {
  name: string;          // 公司名稱
  currentPrice: number;  // 當前市價
  change: number;        // 當日漲跌金額
  changePercent: number; // 當日漲跌百分比
  marketValue: number;   // 市值（股數 × 當前市價）
  costValue: number;     // 成本（股數 × 成本價）
  gain: number;          // 損益金額（市值 - 成本）
  gainPercent: number;   // 損益百分比
  logo: string;          // 公司 Logo URL
}

/**
 * FMP API 股票報價回應
 */
export interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  changesPercentage: number;
  change: number;
  dayLow: number;
  dayHigh: number;
  yearHigh: number;
  yearLow: number;
  marketCap: number;
  priceAvg50: number;
  priceAvg200: number;
  volume: number;
  avgVolume: number;
  exchange: string;
  open: number;
  previousClose: number;
  eps: number;
  pe: number;
  earningsAnnouncement: string;
  sharesOutstanding: number;
  timestamp: number;
}

/**
 * usePortfolioStocks Hook 返回類型
 */
export interface UsePortfolioStocksReturn {
  stocks: PortfolioStockWithPrice[];
  isLoading: boolean;
  totalMarketValue: number;
  totalCostValue: number;
  totalGain: number;
  totalGainPercent: number;
  addStock: (symbol: string, shares: number, costPrice: number) => void;
  removeStock: (symbol: string) => void;
  updateStock: (symbol: string, shares: number, costPrice: number) => void;
  clearAllStocks: () => void;
}

/**
 * 組件 Props 類型
 */
export interface PortfolioStocksListProps {
  portfolioStocks: UsePortfolioStocksReturn;
  onEditStock?: (stock: {
    symbol: string;
    shares: number;
    costPrice: number;
  }) => void;
}

export interface AddStockDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd: (symbol: string, shares: number, costPrice: number) => void;
  editingStock?: {
    symbol: string;
    shares: number;
    costPrice: number;
  } | null;
}
```

---

## 最佳實踐總結

### ✅ 應該做的事

```typescript
// 1. 狀態提升到父組件
const sharedState = useCustomHook();
<ChildComponent sharedState={sharedState} />

// 2. 函數式更新
setStocks(prevStocks => [...prevStocks, newStock]);

// 3. 明確的 useEffect 依賴
useEffect(() => {
  fetchData(id);
}, [id]);

// 4. 錯誤處理
try {
  const data = await fetchAPI();
  return data;
} catch (error) {
  console.error('Error:', error);
  return fallbackValue;
}

// 5. 類型安全
interface Props {
  data: DataType;
  onUpdate: (newData: DataType) => void;
}

// 6. 有意義的日誌
console.log('[Module] Action:', details);
```

### ❌ 應該避免的事

```typescript
// 1. 在多個組件中重複呼叫同一個 Hook
function ComponentA() {
  const { data } = useSharedData();  // 實例 A
}
function ComponentB() {
  const { data } = useSharedData();  // 實例 B（錯誤！）
}

// 2. 直接修改狀態
setStocks([...stocks, newStock]);  // 可能基於舊狀態

// 3. 缺少或錯誤的依賴
useEffect(() => {
  fetchData(id);
}, []);  // 缺少 id 依賴

// 4. 忽略錯誤
const data = await fetchAPI();  // 沒有錯誤處理

// 5. 使用 any 類型
const data: any = fetchData();  // 失去類型安全

// 6. 沒有日誌或過多無用日誌
// 沒有日誌，難以除錯
// console.log(data);  // 無意義的日誌
```

---

## 結論

本文件提供了股票庫存管理功能的完整程式碼範例，涵蓋了從問題診斷到解決方案的所有關鍵程式碼。

**關鍵要點**：

1. **避免重複呼叫 Hook**: 在父組件中創建唯一實例，透過 props 傳遞
2. **函數式更新**: 使用 `setState(prev => ...)` 確保基於最新狀態
3. **明確的依賴**: useEffect 依賴陣列要完整且正確
4. **錯誤處理**: 所有 API 呼叫和 localStorage 操作都要有錯誤處理
5. **類型安全**: 使用 TypeScript 定義清晰的類型
6. **有效的日誌**: 使用有意義的日誌幫助除錯

希望這些程式碼範例能幫助開發者快速理解和實作類似功能！

---

**文件結束**

