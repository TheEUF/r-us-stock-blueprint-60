# US_Stock 專案 - API 整合狀況分析報告

**更新日期**: 2025-10-24  
**專案狀態**: 開發階段 - 目前使用模擬數據（Mock Data）

---

## 📊 整體狀況概覽

### 當前狀態
- ✅ **Models 層**: 已完成（股票、財務報表、分析師評級）
- ✅ **Services 層**: 已完成（市場數據、股票詳情、財務報表、分析師評級）
- ✅ **StockService**: 已完成（整合性數據獲取服務）
- ❌ **前端整合**: **尚未開始** - 所有頁面仍使用模擬數據

### 數據來源
- **目前**: 100% 使用本地模擬數據（`/src/data/` 目錄）
- **未來**: 將透過 Services 層調用 FMP API

---

## 🗂️ 頁面與功能詳細分析

### 1. 首頁 (Index / InvestmentHomepage)

**路由**: `/`  
**主要元件**: `InvestmentHomepage.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 大盤指數（道瓊、標普、那斯達克、費半） | `mockData.ts` | `/quote/{symbol}` | ❌ 未整合 | 🔴 高 |
| 熱門股票（成交量最大） | `mockData.ts` | `/stock_market/actives` | ❌ 未整合 | 🔴 高 |
| 漲幅排行 | `mockData.ts` | `/stock_market/gainers` | ❌ 未整合 | 🔴 高 |
| 跌幅排行 | `mockData.ts` | `/stock_market/losers` | ❌ 未整合 | 🔴 高 |
| 分析師排行 | `mockData.ts` | 自訂邏輯 + `/stable/grades-consensus` | ❌ 未整合 | 🟡 中 |
| 五力排行 | `mockData.ts` | 自訂邏輯 | ❌ 未整合 | 🟡 中 |
| 動能排行 | `mockData.ts` | 自訂邏輯 + 歷史價格 | ❌ 未整合 | 🟡 中 |
| 市場快訊 | 硬編碼 | 新聞 API（待確認） | ❌ 未整合 | 🟢 低 |

**建議整合順序**:
1. 大盤指數（使用 `getIndexQuote` 或 `getBatchIndexQuotes`）
2. 熱門股票三大榜單（使用 `getMostActiveStocks`, `getGainerStocks`, `getLoserStocks`）
3. 其他排行榜（需要額外的數據處理邏輯）

---

### 2. 觀察名單 (Watchlist)

**路由**: `/watchlist`  
**主要元件**: `Watchlist.tsx`, `WatchlistTable.tsx`, `WatchlistMobileList.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 觀察名單列表 | `watchlistData.ts` | 本地儲存 + `/quote/{symbols}` | ❌ 未整合 | 🔴 高 |
| 股票即時報價 | `watchlistData.ts` | `/quote/{symbol}` | ❌ 未整合 | 🔴 高 |
| 新增股票到觀察名單 | `stockLookup.ts` | 本地儲存 | ❌ 未整合 | 🟡 中 |
| 移除股票 | 本地狀態 | 本地儲存 | ❌ 未整合 | 🟡 中 |
| 排序與篩選 | 前端邏輯 | N/A | ✅ 已實作 | - |

**建議整合順序**:
1. 使用 `getStockQuote` 獲取觀察名單中股票的即時報價
2. 實作本地儲存（LocalStorage 或後端 API）
3. 股票搜尋功能（可能需要額外的搜尋 API）

---

### 3. 投資組合 (Portfolio)

**路由**: `/portfolio`  
**主要元件**: `Portfolio.tsx`, `PortfolioContent.tsx`, `PortfolioTableView.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 投資組合總覽 | `portfolioData.ts` | 本地儲存 + `/quote/{symbols}` | ❌ 未整合 | 🔴 高 |
| 持股列表 | `portfolioData.ts` | 本地儲存 + `/quote/{symbols}` | ❌ 未整合 | 🔴 高 |
| 損益計算 | 前端計算 | N/A | ✅ 已實作 | - |
| 資產配置圖表 | 前端計算 | N/A | ✅ 已實作 | - |
| 新增持股 | `AddStockModal.tsx` | 本地儲存 | ❌ 未整合 | 🟡 中 |
| 編輯持股 | `EditStockModal.tsx` | 本地儲存 | ❌ 未整合 | 🟡 中 |
| 刪除持股 | `DeleteStockDialog.tsx` | 本地儲存 | ❌ 未整合 | 🟡 中 |

**建議整合順序**:
1. 使用 `getStockQuote` 獲取持股的即時報價
2. 實作本地儲存或後端 API 來管理持股數據
3. 持股的 CRUD 操作

---

### 4. 選股策略 (Strategies)

**路由**: `/strategies`  
**主要元件**: `Strategies.tsx`, `StrategiesContent.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| **分析師選股** | `analystData.ts` | `/stable/grades-consensus` | ❌ 未整合 | 🔴 高 |
| **季節性選股** | `seasonalData.ts` | `/historical-price-full/{symbol}` | ❌ 未整合 | 🟡 中 |
| **五力選股** | `fiveForcesData.ts` | 自訂邏輯 + 多個 API | ❌ 未整合 | 🟡 中 |
| **財報選股** | `financialData.ts` | `/income-statement/{symbol}` 等 | ❌ 未整合 | 🔴 高 |
| **動能選股** | `etfData.ts` | `/historical-price-full/{symbol}` | ❌ 未整合 | 🟡 中 |
| **投資大師** | `institutionalData.ts` | 機構持股 API（待確認） | ❌ 未整合 | 🟢 低 |
| **ETF** | `etfData.ts` | ETF API（待確認） | ❌ 未整合 | 🟢 低 |

**建議整合順序**:
1. 分析師選股（使用 `getGradesConsensus`）
2. 財報選股（使用 `getIncomeStatement`, `getBalanceSheet` 等）
3. 其他策略（需要複雜的數據處理邏輯）

---

### 5. 股票詳情 (StockDetail)

**路由**: `/stock/:symbol`  
**主要元件**: `StockDetail.tsx`, `StockDetailPage.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| **股票報價** | Mock | `/quote/{symbol}` | ❌ 未整合 | 🔴 高 |
| **公司資訊** | Mock | `/profile/{symbol}` | ❌ 未整合 | 🔴 高 |
| **K線圖** | Mock | `/historical-price-full/{symbol}` | ❌ 未整合 | 🔴 高 |
| **盤中走勢圖** | Mock | `/historical-chart/{interval}/{symbol}` | ❌ 未整合 | 🔴 高 |
| **財務資訊** | `FinancialInfoContent.tsx` | `/balance-sheet-statement/{symbol}` 等 | ❌ 未整合 | 🔴 高 |
| **分析師觀點** | `AnalystOpinionContent.tsx` | `/stable/grades-consensus` 等 | ❌ 未整合 | 🔴 高 |
| **股票新聞** | `StockNewsContent.tsx` | 新聞 API（待確認） | ❌ 未整合 | 🟡 中 |
| **公司行事曆** | `StockCalendarContent.tsx` | 公告 API（待確認） | ❌ 未整合 | 🟡 中 |
| **股利資訊** | `DividendContent.tsx` | 股利 API（待確認） | ❌ 未整合 | 🟢 低 |

**建議整合順序**:
1. 使用 `stockService.getStockDetailPageData(symbol)` 一次性獲取所有核心數據
2. 財務資訊頁籤（使用 `getBalanceSheet`, `getIncomeStatement`, `getCashFlowStatement`）
3. 分析師觀點頁籤（使用 `getGradesConsensus`, `getPriceTargetConsensus`）
4. 其他頁籤（新聞、行事曆、股利）

---

### 6. 搜尋 (Search)

**路由**: `/search`  
**主要元件**: `Search.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 股票搜尋 | `stockLookup.ts` | 搜尋 API（待確認） | ❌ 未整合 | 🔴 高 |
| 搜尋建議 | Mock | 搜尋 API | ❌ 未整合 | 🟡 中 |
| 熱門搜尋 | `popularData.ts` | 自訂邏輯 | ❌ 未整合 | 🟢 低 |

**建議整合順序**:
1. 實作股票搜尋功能（可能需要額外的搜尋 API 或使用 `/quote/{symbol}` 驗證）
2. 搜尋建議（可能需要 autocomplete API）

---

### 7. 新聞 (News)

**路由**: `/news`, `/news/:id`  
**主要元件**: `News.tsx`, `NewsContent.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 新聞列表 | `newsData.ts` | 新聞 API（待確認） | ❌ 未整合 | 🟡 中 |
| 新聞詳情 | `newsData.ts` | 新聞 API | ❌ 未整合 | 🟡 中 |
| 公司公告 | `announcementData.ts` | 公告 API（待確認） | ❌ 未整合 | 🟡 中 |

**建議整合順序**:
1. 確認新聞 API 來源（FMP 或其他第三方）
2. 整合新聞列表和詳情

---

### 8. 財務中心 (FinancialCenter)

**路由**: `/financial-center`  
**主要元件**: `FinancialCenter.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 股利活動 | `DividendActivitiesContent.tsx` | 股利 API（待確認） | ❌ 未整合 | 🟢 低 |

---

### 9. 使用者相關頁面

**路由**: `/profile`, `/profile/edit`, `/settings`, `/change-password`, `/notifications`  
**主要元件**: `Profile.tsx`, `ProfileEdit.tsx`, `Settings.tsx`, `ChangePassword.tsx`, `Notifications.tsx`

#### 功能清單與整合狀況

| 功能 | 數據來源 | API 端點 | 整合狀況 | 優先級 |
|------|---------|---------|---------|--------|
| 使用者資料 | Mock | 後端 API（待開發） | ❌ 未整合 | 🟢 低 |
| 修改個人資料 | Mock | 後端 API | ❌ 未整合 | 🟢 低 |
| 變更密碼 | Mock | 後端 API | ❌ 未整合 | 🟢 低 |
| 系統設定 | Mock | 後端 API | ❌ 未整合 | 🟢 低 |
| 通知列表 | `notificationData.ts` | 後端 API | ❌ 未整合 | 🟢 低 |

**說明**: 這些功能需要後端使用者系統，屬於階段三的工作。

---

## 📈 統計數據

### 頁面統計
- **總頁面數**: 19 個
- **已整合 API 的頁面**: 0 個（0%）
- **使用模擬數據的頁面**: 19 個（100%）

### 功能統計
- **總功能數**: 約 50+ 個
- **已整合 API 的功能**: 0 個（0%）
- **待整合的功能**: 50+ 個（100%）

### 優先級分布
- 🔴 **高優先級**: 約 20 個功能（核心市場數據、股票詳情、財務報表）
- 🟡 **中優先級**: 約 15 個功能（選股策略、觀察名單管理）
- 🟢 **低優先級**: 約 15 個功能（使用者系統、新聞、股利）

---

## 🎯 建議的整合順序

### 階段一：核心市場數據（第 1-2 週）

**優先級**: 🔴 最高

1. **首頁大盤指數**
   - 使用 `getBatchIndexQuotes(['^DJI', '^GSPC', '^IXIC', '^SOX'])`
   - 替換 `InvestmentHomepage.tsx` 中的 `marketIndices` 數據

2. **首頁熱門股票**
   - 使用 `getMostActiveStocks()`, `getGainerStocks()`, `getLoserStocks()`
   - 替換 `InvestmentHomepage.tsx` 中的 `stockData` 數據

3. **觀察名單即時報價**
   - 使用 `getStockQuote(symbol)` 批次獲取報價
   - 更新 `WatchlistTable.tsx` 和 `WatchlistMobileList.tsx`

4. **投資組合即時報價**
   - 使用 `getStockQuote(symbol)` 批次獲取報價
   - 更新 `PortfolioContent.tsx` 和 `PortfolioTableView.tsx`

### 階段二：股票詳情頁（第 3-4 週）

**優先級**: 🔴 最高

1. **股票基本資訊**
   - 使用 `stockService.getStockDetailPageData(symbol)`
   - 更新 `StockDetailPage.tsx`

2. **K線圖與歷史價格**
   - 使用 `getHistoricalPrice(symbol, from, to)`
   - 使用 `getIntradayPrice(symbol, interval)`
   - 實作 Chart.js 圖表

3. **財務資訊頁籤**
   - 使用 `getBalanceSheet(symbol, period, limit)`
   - 使用 `getIncomeStatement(symbol, period, limit)`
   - 使用 `getCashFlowStatement(symbol, period, limit)`
   - 更新 `FinancialInfoContent.tsx`

4. **分析師觀點頁籤**
   - 使用 `getGradesConsensus(symbol)`
   - 使用 `getPriceTargetConsensus(symbol)`
   - 更新 `AnalystOpinionContent.tsx`

### 階段三：選股策略（第 5-6 週）

**優先級**: 🟡 中

1. **分析師選股**
   - 使用 `getGradesConsensus(symbol)` 批次獲取評級
   - 更新 `AnalystStockList.tsx`

2. **財報選股**
   - 使用財務報表 API 批次獲取數據
   - 實作篩選邏輯
   - 更新 `FinancialStockList.tsx`

3. **其他策略**
   - 季節性選股、五力選股、動能選股
   - 需要複雜的數據處理邏輯

### 階段四：其他功能（第 7-8 週）

**優先級**: 🟢 低

1. **搜尋功能**
2. **新聞與公告**
3. **股利資訊**
4. **使用者系統**（需要後端開發）

---

## 🛠️ 技術實作建議

### 1. 使用 TanStack Query 管理 API 狀態

```typescript
import { useQuery } from '@tanstack/react-query';
import { getBatchIndexQuotes } from '@/services';

function MarketIndices() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['market-indices'],
    queryFn: () => getBatchIndexQuotes(['^DJI', '^GSPC', '^IXIC', '^SOX']),
    staleTime: 60000, // 1 分鐘
    refetchInterval: 60000, // 每分鐘自動刷新
  });

  if (isLoading) return <SkeletonLoader />;
  if (error) return <ErrorMessage />;
  
  return (
    <div>
      {data?.map(index => (
        <MarketIndexCard key={index.symbol} data={index} />
      ))}
    </div>
  );
}
```

### 2. 實作 Skeleton Loading

為所有數據載入狀態添加 Skeleton Loading，提升使用者體驗。

### 3. 錯誤處理

實作統一的錯誤處理機制，顯示友善的錯誤訊息。

### 4. 快取策略

- 市場數據：1 分鐘快取
- 公司資料：1 小時快取
- 財務報表：1 天快取

### 5. 批次請求優化

對於需要獲取多支股票數據的場景，實作批次請求以減少 API 呼叫次數。

---

## ⚠️ 注意事項

1. **API 請求限制**: FMP 免費方案每天限制 250 次請求，需要謹慎使用快取策略。

2. **數據延遲**: 免費方案的即時數據延遲 15 分鐘，需要在 UI 上標註。

3. **錯誤處理**: 必須為所有 API 請求添加錯誤處理，避免單一 API 失敗導致整個頁面崩潰。

4. **漸進式整合**: 建議採用漸進式整合策略，先整合核心功能，再逐步擴展。

5. **Mock Data 保留**: 在開發階段可以保留 Mock Data 作為 fallback，當 API 失敗時使用。

---

## 📝 總結

目前專案的 **Models** 和 **Services** 層已經完整建立，具備了與 FMP API 互動的完整能力。接下來的工作重點是：

1. **逐步替換前端元件中的模擬數據**
2. **實作 TanStack Query 進行狀態管理**
3. **添加 Loading 和 Error 狀態處理**
4. **優化 API 請求策略以符合免費方案限制**

建議按照上述的階段順序進行整合，優先完成核心功能，再逐步擴展到其他功能。

