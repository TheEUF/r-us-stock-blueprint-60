# US_Stock 專案 API 整合指南

**版本**: 1.0
**日期**: 2025-10-24

## 1. 前言

本指南專門針對 `US_Stock` 專案未來從模擬數據遷移至真實 API 的過程提供技術建議與最佳實踐。根據專案的開發偏好，本指南特別強調 **Model 與 Service 分離**的架構模式，以及在開發初期**優先使用假資料**的策略。

## 2. 架構設計原則

### 2.1 Model 與 Service 分離

為了提高程式碼的可維護性和可擴展性，本專案應採用 **Model 與 Service 分離**的架構模式。這種模式將數據結構定義（Model）與數據獲取邏輯（Service）明確分離，使得未來更換數據來源或修改業務邏輯時，能夠最小化對其他部分的影響。

**Model（數據模型）**：定義應用程式內部使用的數據結構。這些結構應該是穩定的，不受外部 API 回應格式變化的影響。所有 Model 應定義在 `src/types/` 或 `src/models/` 目錄下。

**Service（服務層）**：負責與外部 API 通訊，獲取原始數據，並將其轉換（transform）為符合內部 Model 的格式。所有 Service 應定義在 `src/services/` 目錄下。

這種分離帶來的好處包括：

- 當 API 的回應格式發生變化時，只需修改 Service 層的轉換邏輯，而不影響使用該數據的元件。
- 元件只依賴於內部定義的 Model，使得元件更加穩定和易於測試。
- 未來若需要更換數據來源（例如從 API A 切換到 API B），只需替換對應的 Service 實作，而無需修改 Model 和元件。

### 2.2 開發流程：優先使用假資料

在開發需要串接 API 的功能時，應遵循以下流程：

**階段一：使用 Mock Data 開發**。在專案初期或功能開發階段，應優先使用假資料（Mock Data）進行開發與測試。這些假資料應以 JSON 格式存放在 `src/data/` 目錄下，並符合內部定義的 Model 結構。這樣做的好處是可以在不依賴外部 API 的情況下快速驗證 UI 和業務邏輯。

**階段二：實作 Service 層並切換至真實 API**。當 UI 和業務邏輯穩定後，再實作 Service 層來串接真實的 API。由於元件已經依賴於穩定的 Model，此時只需將數據來源從 Mock Data 切換至 Service 層即可，對元件的修改應該是最小的。

## 3. 推薦的金融數據 API

根據專案需求和業界最佳實踐，建議整合以下金融數據 API：

### 3.1 Financial Modeling Prep (FMP) API

**FMP API** 是本專案的首選金融數據來源。它提供了豐富的美股數據，包括即時報價、歷史價格、財務報表、分析師評級等。

**核心端點示例**：

- **財務報表（資產負債表）**：`/balance-sheet-statement/{symbol}?period=quarter&apikey={API_KEY}`
- **財務報表（損益表）**：`/income-statement/{symbol}?period=quarter&apikey={API_KEY}`
- **財務報表（現金流量表）**：`/cash-flow-statement/{symbol}?period=quarter&apikey={API_KEY}`
- **分析師評級**：`/analyst-estimates/{symbol}?apikey={API_KEY}`
- **即時報價**：`/quote/{symbol}?apikey={API_KEY}`

**數據轉換範例**：FMP API 回應的數據結構可能與應用程式內部的 Model 不同，需要在 Service 層進行轉換。例如，對於資產負債表數據，可能需要將 FMP 的 `totalAssets`、`totalLiabilities`、`totalStockholdersEquity` 映射到內部 Model，並計算衍生指標如 `debtRatio`（負債比率 = `totalLiabilities / totalAssets`）。

### 3.2 其他備選 API

若 FMP API 無法滿足特定需求，可考慮以下備選方案：

- **Yahoo Finance API**：提供廣泛的市場數據，但部分功能可能需要透過非官方的第三方套件存取。
- **Alpha Vantage**：提供免費和付費方案，適合獲取歷史價格和技術指標。
- **S&P Capital IQ**、**CBonds API**：適合需要更專業或特定市場數據的場景。

## 4. 實作步驟

### 步驟一：定義內部 Model

在 `src/types/` 目錄下創建 TypeScript 介面，定義應用程式內部使用的數據結構。例如：

```typescript
// src/types/stock.ts
export interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
}

export interface BalanceSheet {
  symbol: string;
  date: string;
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
  debtRatio: number;
}
```

### 步驟二：創建 Mock Data

在 `src/data/` 目錄下創建符合 Model 的 Mock Data，用於開發和測試。

```typescript
// src/data/mockStockData.ts
import { Stock } from '@/types/stock';

export const mockStocks: Stock[] = [
  { symbol: 'AAPL', name: 'Apple Inc.', price: 181.52, change: 2.34, changePercent: 1.31 },
  // ...
];
```

### 步驟三：實作 Service 層

在 `src/services/` 目錄下創建 Service 檔案，負責 API 呼叫和數據轉換。

```typescript
// src/services/stockService.ts
import { Stock, BalanceSheet } from '@/types/stock';

const API_BASE_URL = import.meta.env.VITE_FMP_API_BASE_URL;
const API_KEY = import.meta.env.VITE_FMP_API_KEY;

export async function fetchStockQuote(symbol: string): Promise<Stock> {
  const response = await fetch(`${API_BASE_URL}/quote/${symbol}?apikey=${API_KEY}`);
  const data = await response.json();
  
  // 轉換 FMP 數據為內部 Model
  return {
    symbol: data[0].symbol,
    name: data[0].name,
    price: data[0].price,
    change: data[0].change,
    changePercent: data[0].changesPercentage,
  };
}

export async function fetchBalanceSheet(symbol: string): Promise<BalanceSheet[]> {
  const response = await fetch(
    `${API_BASE_URL}/balance-sheet-statement/${symbol}?period=quarter&apikey=${API_KEY}`
  );
  const data = await response.json();
  
  // 轉換並計算衍生指標
  return data.map((item: any) => ({
    symbol: item.symbol,
    date: item.date,
    totalAssets: item.totalAssets,
    totalLiabilities: item.totalLiabilities,
    totalEquity: item.totalStockholdersEquity,
    debtRatio: item.totalLiabilities / item.totalAssets,
  }));
}
```

### 步驟四：在元件中使用 TanStack Query

使用 `@tanstack/react-query` 來管理 API 數據的獲取、快取和同步。

```typescript
// src/components/StockQuote.tsx
import { useQuery } from '@tanstack/react-query';
import { fetchStockQuote } from '@/services/stockService';

export function StockQuote({ symbol }: { symbol: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['stock', symbol],
    queryFn: () => fetchStockQuote(symbol),
  });

  if (isLoading) return <div>載入中...</div>;
  if (error) return <div>資料有誤</div>;

  return (
    <div>
      <h2>{data.name} ({data.symbol})</h2>
      <p>價格: ${data.price}</p>
      <p>漲跌: {data.changePercent}%</p>
    </div>
  );
}
```

## 5. 安全性考量

- **API Key 管理**：所有 API Key 必須存放在 `.env` 檔案中，並透過 `import.meta.env` 讀取。絕不可將 API Key 硬編碼在程式碼中或提交至版本控制系統。
- **環境變數範例**：在專案根目錄創建 `.env` 檔案（確保此檔案已加入 `.gitignore`）：

```
VITE_FMP_API_BASE_URL=https://financialmodelingprep.com/api/v3
VITE_FMP_API_KEY=your_api_key_here
```

## 6. 錯誤處理

當 API 數據獲取失敗時，應明確向使用者顯示錯誤訊息，而非使用模擬數據。這符合專案的開發偏好：**據實告知用戶數據狀態**。

## 7. 圖表實作建議

根據專案偏好，圖表應使用 **Chart.js** 進行實作。在 React 應用中使用 Chart.js 時，需注意以下事項：

- **容器尺寸**：確保圖表容器在圖表初始化之前具有明確的寬度和高度。若容器尺寸為 0 或未確定，可能導致圖表無法正確顯示。
- **React 整合**：建議使用 `react-chartjs-2` 套件來簡化 Chart.js 在 React 中的使用。
- **K 線圖**：若需實作 K 線圖，建議使用 Chart.js 搭配自訂 Candlestick Plugin 和 Mock Data 進行開發，以確保圖表穩定顯示。

## 8. 財務報表動態切換功能

根據專案需求，財務報表（如損益表、資產負債表、現金流量表、財務比率表）應具備動態切換功能。當使用者點擊不同的財務指標按鈕時，圖表（標題、數據、圖例、Y 軸範圍）和表格（標題、內容、QoQ 增長率）應同步更新。

**實作建議**：使用 React 的狀態管理（`useState`）來追蹤當前選中的指標，並根據該狀態動態渲染圖表和表格。

