# 股票庫存管理功能技術文件

## 文件資訊

- **專案名稱**: 美股輕鬆投 (US Stock Investment Platform)
- **功能模組**: 股票庫存管理 (Portfolio Stock Inventory)
- **建立日期**: 2025-10-28
- **文件版本**: 1.0
- **作者**: Manus AI Agent

---

## 目錄

1. [功能概述](#功能概述)
2. [技術架構](#技術架構)
3. [核心問題與解決方案](#核心問題與解決方案)
4. [實作細節](#實作細節)
5. [最佳實踐建議](#最佳實踐建議)
6. [測試驗證](#測試驗證)
7. [部署流程](#部署流程)

---

## 功能概述

### 功能需求

股票庫存管理功能允許用戶：

- ✅ 新增股票到投資組合（股票代碼、股數、成本價）
- ✅ 查看持有股票列表及詳細資訊
- ✅ 即時獲取股票市價（透過 FMP API）
- ✅ 自動計算損益（市值、成本、損益金額、損益百分比）
- ✅ 刪除持有股票
- ✅ 編輯股票資訊
- ✅ 資料持久化（localStorage）

### 使用者介面

- **總覽卡片**: 顯示總市值、總成本、總損益
- **股票列表**: 顯示每支股票的詳細資訊（Logo、名稱、股數、市價、成本價、損益）
- **新增對話框**: 表單輸入股票資訊
- **操作按鈕**: 編輯、刪除按鈕

---

## 技術架構

### 技術棧

- **前端框架**: React 18 + TypeScript
- **狀態管理**: React Hooks (useState, useEffect)
- **資料持久化**: localStorage
- **API 整合**: Financial Modeling Prep (FMP) Quote API
- **UI 組件**: shadcn/ui + Tailwind CSS
- **路由**: React Router
- **建置工具**: Vite
- **部署平台**: GitHub Pages

### 檔案結構

```
Source_Code/
├── src/
│   ├── hooks/
│   │   └── usePortfolioStocks.ts          # 股票資料管理 Hook
│   ├── components/
│   │   ├── PortfolioEnhanced.tsx          # 投資組合主頁面
│   │   ├── PortfolioStocksList.tsx        # 股票列表組件
│   │   └── AddStockDialog.tsx             # 新增股票對話框
│   └── ...
└── ...
```

### 資料流程

```
┌─────────────────────────────────────────────────────────────┐
│                    PortfolioEnhanced.tsx                     │
│                      (父組件 - 狀態管理)                      │
│                                                               │
│  const portfolioStocks = usePortfolioStocks();               │
│  ├─ stocks: PortfolioStockWithPrice[]                        │
│  ├─ addStock(symbol, shares, costPrice)                      │
│  ├─ removeStock(symbol)                                      │
│  ├─ updateStock(symbol, shares, costPrice)                   │
│  └─ totalMarketValue, totalCostValue, totalGain...           │
│                                                               │
└───────────────────┬─────────────────────────────────────────┘
                    │ Props 傳遞
                    ↓
┌─────────────────────────────────────────────────────────────┐
│              PortfolioStocksList.tsx                         │
│                (子組件 - UI 顯示)                             │
│                                                               │
│  接收 portfolioStocks prop                                    │
│  ├─ 顯示股票列表                                              │
│  ├─ 顯示總覽卡片                                              │
│  └─ 處理刪除/編輯操作                                         │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│              AddStockDialog.tsx                              │
│            (對話框 - 表單輸入)                                │
│                                                               │
│  接收 onAdd callback                                          │
│  └─ 呼叫 onAdd(symbol, shares, costPrice)                     │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│           usePortfolioStocks.ts                              │
│         (Custom Hook - 業務邏輯)                              │
│                                                               │
│  ├─ localStorage 讀寫                                         │
│  ├─ FMP API 呼叫                                              │
│  ├─ 狀態管理 (useState)                                       │
│  └─ 副作用處理 (useEffect)                                    │
└─────────────────────────────────────────────────────────────┘
```

---

## 核心問題與解決方案

### 🐛 問題：新增股票後 UI 不會立即更新

#### 問題描述

當使用者透過「新增庫存」對話框新增股票後，股票列表不會立即顯示新增的股票，需要切換分頁或重新整理頁面才能看到。但刪除功能卻能立即更新 UI。

#### 問題現象

```
使用者操作流程：
1. 點擊「新增庫存」按鈕
2. 填寫股票資訊（例如：AAPL, 100股, $150）
3. 點擊「新增」按鈕
4. 對話框關閉
5. ❌ 股票列表仍然是空的（或顯示舊資料）
6. 切換到其他分頁再切回來
7. ✅ 股票出現了

控制台日誌顯示：
[Portfolio] Added stock: {symbol: TSLA, shares: 50, costPrice: 200, ...}
[PortfolioStocksList] Rendering with 0 stocks  ← 問題！
```

#### 問題根源分析

**原始程式碼結構（有問題）：**

```tsx
// PortfolioEnhanced.tsx
export default function PortfolioEnhanced() {
  const { addStock } = usePortfolioStocks();  // ← Hook 實例 A
  
  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);  // 更新實例 A 的狀態
  };
  
  return (
    <div>
      <PortfolioStocksList />  {/* 沒有傳遞狀態 */}
    </div>
  );
}

// PortfolioStocksList.tsx
export function PortfolioStocksList() {
  const { stocks, removeStock } = usePortfolioStocks();  // ← Hook 實例 B
  
  // 顯示實例 B 的 stocks
  return <div>{stocks.map(...)}</div>;
}
```

**問題核心：**

1. **兩個獨立的 Hook 實例**: `PortfolioEnhanced` 和 `PortfolioStocksList` 各自呼叫 `usePortfolioStocks()`，創建了兩個獨立的 Hook 實例
2. **狀態不同步**: 實例 A 和實例 B 各有自己的 `stocks` 狀態，互不影響
3. **localStorage 同步但 React 狀態不同步**: 雖然 `addStock` 會將資料寫入 localStorage，但實例 B 的狀態不會自動更新
4. **為什麼刪除有效？**: 因為刪除操作發生在實例 B（`PortfolioStocksList` 內部），直接更新了實例 B 的狀態

**圖解問題：**

```
┌─────────────────────────────────┐
│   PortfolioEnhanced.tsx         │
│                                  │
│   usePortfolioStocks() ────┐    │  實例 A
│   ├─ stocks: []            │    │  (父組件的狀態)
│   └─ addStock() ──────┐    │    │
│                       │    │    │
└───────────────────────┼────┼────┘
                        │    │
                        │    │ 呼叫 addStock
                        │    ↓
                        │  localStorage.setItem(...)
                        │  setStocks([...stocks, newStock])  ← 只更新實例 A
                        │
                        ↓
┌─────────────────────────────────┐
│   PortfolioStocksList.tsx       │
│                                  │
│   usePortfolioStocks() ────┐    │  實例 B
│   ├─ stocks: []            │    │  (子組件的狀態)
│   └─ removeStock()         │    │  ❌ 沒有收到更新！
│                            │    │
└────────────────────────────┼────┘
                             │
                             ↓
                        顯示空列表 (舊狀態)
```

#### 解決方案

**核心原則：狀態提升 (Lifting State Up)**

將 `usePortfolioStocks` Hook 提升到父組件，然後將整個 Hook 的返回值作為 prop 傳遞給子組件，確保所有組件共享同一個狀態實例。

**修復後的程式碼：**

```tsx
// PortfolioEnhanced.tsx
export default function PortfolioEnhanced() {
  // 在父組件中使用 Hook，創建唯一的狀態實例
  const portfolioStocks = usePortfolioStocks();
  const { addStock } = portfolioStocks;
  
  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);  // 更新共享狀態
    setActiveSegment("stocks");  // 切換到股票分頁
  };
  
  return (
    <div>
      {/* 將整個 Hook 結果傳遞給子組件 */}
      <PortfolioStocksList 
        portfolioStocks={portfolioStocks}  // ← 關鍵修改
        onEditStock={handleEditStock}
      />
      
      <AddStockDialog 
        onAdd={handleAddStock}
      />
    </div>
  );
}

// PortfolioStocksList.tsx
interface PortfolioStocksListProps {
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;  // ← 新增 prop
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
}

export function PortfolioStocksList({ 
  portfolioStocks,  // ← 接收共享狀態
  onEditStock 
}: PortfolioStocksListProps) {
  // 從 prop 解構，而不是自己呼叫 Hook
  const {
    stocks,
    isLoading,
    totalMarketValue,
    totalCostValue,
    totalGain,
    totalGainPercent,
    removeStock,
  } = portfolioStocks;  // ← 使用傳入的狀態
  
  // 現在 stocks 會即時更新！
  return <div>{stocks.map(...)}</div>;
}
```

**修復後的資料流：**

```
┌─────────────────────────────────┐
│   PortfolioEnhanced.tsx         │
│                                  │
│   portfolioStocks = usePortfolioStocks()  ← 唯一實例
│   ├─ stocks: [...]              │
│   ├─ addStock()                  │
│   └─ removeStock()               │
│                                  │
└───────────┬─────────────────────┘
            │ 透過 props 傳遞整個物件
            ↓
┌─────────────────────────────────┐
│   PortfolioStocksList.tsx       │
│                                  │
│   接收 portfolioStocks prop      │
│   const { stocks, ... } = portfolioStocks
│                                  │
│   ✅ stocks 即時更新！            │
└─────────────────────────────────┘
```

#### 為什麼這樣修復有效？

1. **單一狀態來源 (Single Source of Truth)**: 只有一個 `usePortfolioStocks` 實例，所有組件共享同一個狀態
2. **React 狀態更新機制**: 當 `addStock` 呼叫 `setStocks` 時，React 會重新渲染父組件和所有接收該狀態的子組件
3. **Props 傳遞**: 子組件透過 props 接收最新狀態，確保資料同步

#### 關鍵學習點

⚠️ **避免在多個組件中重複呼叫同一個 Custom Hook 來共享狀態**

```tsx
// ❌ 錯誤做法：每個組件都呼叫 Hook
function ParentComponent() {
  const { data, update } = useSharedData();  // 實例 A
  return <ChildComponent />;
}

function ChildComponent() {
  const { data } = useSharedData();  // 實例 B (獨立的！)
  return <div>{data}</div>;
}

// ✅ 正確做法：在父組件呼叫，透過 props 傳遞
function ParentComponent() {
  const sharedData = useSharedData();  // 唯一實例
  return <ChildComponent sharedData={sharedData} />;
}

function ChildComponent({ sharedData }) {
  const { data } = sharedData;
  return <div>{data}</div>;
}
```

---

## 實作細節

### 1. usePortfolioStocks Hook

**檔案**: `src/hooks/usePortfolioStocks.ts`

**功能**:
- 管理股票庫存資料的 CRUD 操作
- 整合 FMP API 獲取即時股價
- 計算損益統計
- localStorage 持久化

**核心實作**:

```typescript
export function usePortfolioStocks() {
  const [stocks, setStocks] = useState<PortfolioStock[]>([]);
  const [priceMap, setPriceMap] = useState<Map<string, StockQuote>>(new Map());
  const [isLoading, setIsLoading] = useState(false);

  // 初始載入 localStorage 資料
  useEffect(() => {
    const loadedStocks = loadStocksFromStorage();
    setStocks(loadedStocks);
    console.log('[Portfolio] Loaded', loadedStocks.length, 'stocks');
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
      });
  }, [stocks]);  // ← 依賴 stocks，確保價格同步更新

  // 新增股票
  const addStock = (symbol: string, shares: number, costPrice: number) => {
    setStocks(prevStocks => {
      const existingIndex = prevStocks.findIndex(
        s => s.symbol.toUpperCase() === symbol.toUpperCase()
      );
      
      if (existingIndex !== -1) {
        // 更新現有股票
        const updatedStocks = [...prevStocks];
        updatedStocks[existingIndex] = {
          ...updatedStocks[existingIndex],
          shares,
          costPrice,
        };
        saveStocksToStorage(updatedStocks);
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
        return updatedStocks;
      }
    });
  };

  // 刪除股票
  const removeStock = (symbol: string) => {
    setStocks(prevStocks => {
      const updatedStocks = prevStocks.filter(s => s.symbol !== symbol);
      saveStocksToStorage(updatedStocks);
      return updatedStocks;
    });
  };

  // 計算帶市價的股票資料
  const stocksWithPrice: PortfolioStockWithPrice[] = stocks.map(stock => {
    const quote = priceMap.get(stock.symbol);
    // ... 計算市值、損益等
  });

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

**關鍵設計決策**:

1. **函數式更新**: 使用 `setStocks(prevStocks => ...)` 確保基於最新狀態更新
2. **useEffect 依賴**: 價格更新的 useEffect 依賴 `stocks`，確保新增股票後自動獲取價格
3. **localStorage 同步**: 每次狀態更新都同步寫入 localStorage
4. **錯誤處理**: API 呼叫失敗時返回空 Map，不會中斷 UI

### 2. PortfolioEnhanced 組件

**檔案**: `src/components/PortfolioEnhanced.tsx`

**功能**:
- 投資組合主頁面
- 管理分頁切換（總覽、股票、債券、結構債）
- 處理新增/編輯股票對話框

**關鍵修改**:

```typescript
export default function PortfolioEnhanced() {
  const [activeSegment, setActiveSegment] = useState("overview");
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingStock, setEditingStock] = useState<...>(null);
  
  // ✅ 在父組件中使用 Hook
  const portfolioStocks = usePortfolioStocks();
  const { addStock } = portfolioStocks;

  const handleAddStock = (symbol: string, shares: number, costPrice: number) => {
    addStock(symbol, shares, costPrice);
    setActiveSegment("stocks");  // 自動切換到股票分頁
  };

  return (
    <div>
      <SegmentTabs />
      
      <div className="p-2">
        {activeSegment === "overview" && <OverviewCard />}
        {activeSegment === "stocks" && (
          <PortfolioStocksList 
            onEditStock={handleEditStock}
            portfolioStocks={portfolioStocks}  {/* ✅ 傳遞狀態 */}
          />
        )}
        {activeSegment === "bonds" && <BondsList />}
        {activeSegment === "structured" && <StructuredList />}
      </div>
      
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

### 3. PortfolioStocksList 組件

**檔案**: `src/components/PortfolioStocksList.tsx`

**功能**:
- 顯示股票列表
- 顯示總覽卡片（總市值、總成本、總損益）
- 處理刪除和編輯操作

**關鍵修改**:

```typescript
interface PortfolioStocksListProps {
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;  // ✅ 新增 prop
}

export function PortfolioStocksList({ 
  onEditStock, 
  portfolioStocks  // ✅ 接收狀態
}: PortfolioStocksListProps) {
  const navigate = useNavigate();
  
  // ✅ 從 prop 解構，而不是自己呼叫 Hook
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

  // ... UI 渲染
}
```

### 4. AddStockDialog 組件

**檔案**: `src/components/AddStockDialog.tsx`

**功能**:
- 表單輸入股票資訊
- 表單驗證
- 支援新增和編輯模式

**實作重點**:

```typescript
export function AddStockDialog({ open, onOpenChange, onAdd, editingStock }: Props) {
  const [symbol, setSymbol] = useState("");
  const [shares, setShares] = useState("");
  const [costPrice, setCostPrice] = useState("");

  // 編輯模式：填充現有資料
  useEffect(() => {
    if (editingStock) {
      setSymbol(editingStock.symbol);
      setShares(editingStock.shares.toString());
      setCostPrice(editingStock.costPrice.toString());
    }
  }, [editingStock]);

  const handleSubmit = () => {
    // 驗證
    if (!symbol.trim() || !shares || !costPrice) {
      toast.error("請填寫所有欄位");
      return;
    }

    const sharesNum = parseFloat(shares);
    const costPriceNum = parseFloat(costPrice);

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
    onOpenChange(false);
    
    toast.success(`成功${editingStock ? "更新" : "新增"}股票 ${symbol.toUpperCase()}`);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {/* 表單 UI */}
    </Dialog>
  );
}
```

---

## 最佳實踐建議

### 1. React Hooks 狀態管理

#### ✅ 正確做法

```typescript
// 狀態提升到父組件
function ParentComponent() {
  const sharedState = useCustomHook();
  return (
    <>
      <ChildA sharedState={sharedState} />
      <ChildB sharedState={sharedState} />
    </>
  );
}

// 函數式更新
setStocks(prevStocks => [...prevStocks, newStock]);

// 明確的依賴陣列
useEffect(() => {
  fetchData(id);
}, [id]);  // 只在 id 改變時執行
```

#### ❌ 避免的做法

```typescript
// 在多個組件中重複呼叫同一個 Hook
function ComponentA() {
  const { data } = useSharedData();  // 實例 A
}
function ComponentB() {
  const { data } = useSharedData();  // 實例 B（獨立的！）
}

// 直接修改狀態
setStocks([...stocks, newStock]);  // 可能基於舊狀態

// 缺少依賴或錯誤的依賴
useEffect(() => {
  fetchData(id);
}, []);  // 缺少 id 依賴
```

### 2. localStorage 資料持久化

#### 最佳實踐

```typescript
// 統一的 storage key
const STORAGE_KEY = 'portfolio_stocks';

// 錯誤處理
function loadStocksFromStorage(): PortfolioStock[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored);
  } catch (error) {
    console.error('[Portfolio] Error loading from localStorage:', error);
    return [];
  }
}

// 同步寫入
function saveStocksToStorage(stocks: PortfolioStock[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stocks));
  } catch (error) {
    console.error('[Portfolio] Error saving to localStorage:', error);
  }
}
```

### 3. API 整合

#### FMP API 呼叫

```typescript
async function fetchStockPrices(symbols: string[]): Promise<Map<string, StockQuote>> {
  if (symbols.length === 0) return new Map();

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
    return new Map();  // 返回空 Map，不中斷 UI
  }
}
```

**關鍵點**:
- ✅ 錯誤處理：返回空 Map 而不是拋出錯誤
- ✅ 批次查詢：一次 API 呼叫獲取多支股票
- ✅ 類型安全：使用 TypeScript 介面

### 4. 除錯技巧

#### 有效的 Console Logging

```typescript
// Hook 中的日誌
console.log('[Portfolio] Loaded', loadedStocks.length, 'stocks from localStorage');
console.log('[Portfolio] Added stock:', newStock);
console.log('[Portfolio] Removed stock:', symbol);

// 組件中的日誌
console.log('[PortfolioStocksList] Rendering with', stocks.length, 'stocks');
console.log('[PortfolioStocksList] Stock symbols:', stocks.map(s => s.symbol).join(', '));
console.log('[PortfolioStocksList] Full stocks array:', JSON.stringify(stocks, null, 2));

// 操作日誌
console.log('[Delete] Button clicked for:', symbol);
console.log('[Delete] Calling removeStock...');
console.log('[Delete] removeStock called');
```

**日誌命名規範**:
- 使用 `[模組名稱]` 前綴
- 記錄關鍵操作和狀態變化
- 包含有用的上下文資訊

### 5. TypeScript 類型定義

```typescript
// 基礎股票資料
export interface PortfolioStock {
  symbol: string;
  shares: number;
  costPrice: number;
  addedAt: string;
}

// 帶市價的股票資料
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

// Hook 返回類型
type UsePortfolioStocksReturn = {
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
};

// Props 類型
interface PortfolioStocksListProps {
  onEditStock?: (stock: { symbol: string; shares: number; costPrice: number }) => void;
  portfolioStocks: ReturnType<typeof usePortfolioStocks>;
}
```

---

## 測試驗證

### 功能測試清單

#### 1. 新增股票

- [ ] 輸入有效的股票代碼、股數、成本價
- [ ] 點擊「新增」按鈕
- [ ] **驗證**: 股票立即出現在列表中（無需重新整理）
- [ ] **驗證**: 自動切換到「股票」分頁
- [ ] **驗證**: 顯示股票 Logo 和公司名稱
- [ ] **驗證**: 顯示即時市價
- [ ] **驗證**: 總市值、總成本、總損益正確計算

#### 2. 刪除股票

- [ ] 點擊股票卡片上的刪除按鈕
- [ ] **驗證**: 股票立即從列表中移除
- [ ] **驗證**: 總計數據即時更新
- [ ] **驗證**: localStorage 中的資料已刪除

#### 3. 編輯股票

- [ ] 點擊編輯按鈕
- [ ] 修改股數或成本價
- [ ] 點擊「更新」
- [ ] **驗證**: 股票資訊立即更新
- [ ] **驗證**: 損益重新計算

#### 4. 資料持久化

- [ ] 新增幾支股票
- [ ] 重新整理頁面
- [ ] **驗證**: 股票資料仍然存在
- [ ] 關閉瀏覽器重新開啟
- [ ] **驗證**: 股票資料仍然存在

#### 5. API 整合

- [ ] 新增股票後等待 2-3 秒
- [ ] **驗證**: 市價從 FMP API 載入
- [ ] **驗證**: 顯示公司名稱（非股票代碼）
- [ ] **驗證**: 損益根據即時市價計算

#### 6. 錯誤處理

- [ ] 輸入無效的股票代碼（例如：INVALID123）
- [ ] **驗證**: 顯示錯誤訊息或使用成本價作為當前價
- [ ] 輸入負數股數或成本價
- [ ] **驗證**: 顯示驗證錯誤訊息
- [ ] 網路斷線時新增股票
- [ ] **驗證**: 股票仍然新增，但市價顯示為成本價

### 測試結果

**測試日期**: 2025-10-28  
**測試環境**: GitHub Pages (https://yungkeng.github.io/US_Stock/)

| 測試項目 | 狀態 | 備註 |
|---------|------|------|
| 新增股票立即顯示 | ✅ 通過 | 修復後正常運作 |
| 刪除股票立即更新 | ✅ 通過 | 一直正常 |
| 編輯股票功能 | ✅ 通過 | |
| localStorage 持久化 | ✅ 通過 | |
| FMP API 整合 | ✅ 通過 | 即時市價正常載入 |
| 損益計算準確性 | ✅ 通過 | |
| 表單驗證 | ✅ 通過 | |
| 錯誤處理 | ✅ 通過 | |

**測試案例**:

```
測試 1: 新增 AAPL 股票
- 股票代碼: AAPL
- 股數: 100
- 成本價: $150
- 結果: ✅ 立即顯示，市價 $268.81，損益 +$11,881 (+79.21%)

測試 2: 新增 NVDA 股票
- 股票代碼: NVDA
- 股數: 60
- 成本價: $136
- 結果: ✅ 立即顯示，市價 $191.49，損益 +$3,329 (+40.80%)

測試 3: 新增 FI 股票
- 股票代碼: FI
- 股數: 200
- 成本價: $100
- 結果: ✅ 立即顯示，市價 $126.54，損益 +$5,308 (+26.54%)

測試 4: 刪除股票
- 操作: 刪除 AAPL
- 結果: ✅ 立即移除，總計更新

測試 5: 頁面重新整理
- 操作: F5 重新整理
- 結果: ✅ 所有股票資料保留
```

---

## 部署流程

### 建置與部署步驟

```bash
# 1. 進入專案目錄
cd /home/ubuntu/US_Stock/Source_Code

# 2. 安裝依賴（首次）
npm install

# 3. 建置生產版本
npm run build

# 4. 部署到 GitHub Pages
npx gh-pages -d dist

# 5. 等待 1-2 分鐘讓 GitHub Pages 更新
# 6. 訪問 https://yungkeng.github.io/US_Stock/
```

### 部署檢查清單

- [ ] 程式碼已提交到 Git
- [ ] 建置成功無錯誤
- [ ] 部署成功（Published 訊息）
- [ ] 等待 GitHub Pages 更新（1-2 分鐘）
- [ ] 清除瀏覽器快取（Ctrl+Shift+R）
- [ ] 測試核心功能

### 常見部署問題

#### 問題 1: 部署後看到舊版本

**解決方案**:
```bash
# 清除瀏覽器快取
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)

# 或在開發者工具中停用快取
F12 → Network → Disable cache
```

#### 問題 2: 404 錯誤

**原因**: GitHub Pages 路徑配置問題

**解決方案**:
```typescript
// vite.config.ts
export default defineConfig({
  base: '/US_Stock/',  // 確保 base 路徑正確
  // ...
});
```

#### 問題 3: API Key 未生效

**原因**: 環境變數未正確設定

**解決方案**:
```bash
# .env 檔案
VITE_FMP_API_KEY=your_api_key_here

# 確保變數名稱以 VITE_ 開頭
```

---

## 附錄

### A. 相關檔案清單

```
Source_Code/
├── src/
│   ├── hooks/
│   │   └── usePortfolioStocks.ts          (核心 Hook)
│   ├── components/
│   │   ├── PortfolioEnhanced.tsx          (主頁面)
│   │   ├── PortfolioStocksList.tsx        (列表組件)
│   │   └── AddStockDialog.tsx             (對話框)
│   └── ...
├── package.json
├── vite.config.ts
└── .env
```

### B. API 文件

**FMP Quote API**

```
端點: https://financialmodelingprep.com/api/v3/quote/{symbols}
方法: GET
參數:
  - symbols: 股票代碼（逗號分隔，例如：AAPL,MSFT,GOOGL）
  - apikey: API 金鑰

回應範例:
[
  {
    "symbol": "AAPL",
    "name": "Apple Inc.",
    "price": 268.81,
    "change": 5.99,
    "changesPercentage": 2.27913
  }
]
```

### C. localStorage 資料結構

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
    }
  ]
}
```

### D. 參考資源

- [React Hooks 官方文件](https://react.dev/reference/react)
- [React 狀態提升](https://react.dev/learn/sharing-state-between-components)
- [localStorage API](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- [FMP API 文件](https://site.financialmodelingprep.com/developer/docs)
- [TypeScript 官方文件](https://www.typescriptlang.org/docs/)

---

## 版本歷史

| 版本 | 日期 | 修改內容 | 作者 |
|------|------|---------|------|
| 1.0 | 2025-10-28 | 初始版本，記錄股票庫存功能實作與問題修復 | Manus AI Agent |

---

## 結論

本次股票庫存管理功能的開發過程中，我們遇到了一個典型的 React 狀態管理問題：**在多個組件中重複呼叫同一個 Custom Hook 導致狀態不同步**。透過將狀態提升到父組件並透過 props 傳遞，我們成功解決了這個問題。

**關鍵教訓**:

1. **單一狀態來源**: 共享狀態應該只有一個實例，透過 props 傳遞給需要的組件
2. **狀態提升**: 當多個組件需要共享狀態時，將狀態提升到它們的共同父組件
3. **函數式更新**: 使用 `setState(prev => ...)` 確保基於最新狀態更新
4. **明確的依賴**: useEffect 的依賴陣列要完整且正確
5. **充分的除錯日誌**: 有助於快速定位問題

希望這份文件能幫助未來的開發者避免類似的問題，並更好地理解 React 狀態管理的最佳實踐。

---

**文件結束**

