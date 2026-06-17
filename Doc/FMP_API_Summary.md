# FMP API 知識摘要

**更新日期**: 2025-10-24
**API Key**: Q1BMTA5rhBNnwgYTwjBBYzkNddiv7zYe

## API 基本資訊

### Base URL
- **v3 API**: `https://financialmodelingprep.com/api/v3`
- **Stable API**: `https://financialmodelingprep.com/stable`

### 認證方式
所有 API 請求都需要添加 `apikey` 參數：
```
https://financialmodelingprep.com/api/v3/quote/AAPL?apikey=YOUR_API_KEY
```

### 免費方案限制
- **請求次數**: 250 requests/day
- **歷史數據**: 最多 5 年
- **即時數據**: 延遲 15 分鐘

### 官方文檔
- 主要文檔: https://site.financialmodelingprep.com/developer/docs
- API 定價: https://site.financialmodelingprep.com/pricing-plans
- API 狀態: https://status.financialmodelingprep.com/

---

## 核心 API 端點分類

### 1. 市場數據 API

#### 1.1 Stock Quote (股票報價)
- **端點**: `/quote/{symbol}`
- **方法**: GET
- **說明**: 獲取股票的即時報價資訊
- **參數**: 
  - `symbol` (必填): 股票代號，例如 AAPL
- **專案使用**:
  - 檔案: `/src/services/stockDetailService.ts`
  - 函數: `getStockQuote()`
  - 用途: 股票詳情頁的即時報價

#### 1.2 Index Quote (指數報價)
- **端點**: `/quote/{symbol}`
- **方法**: GET
- **說明**: 獲取指數的即時報價（如道瓊、標普500、那斯達克）
- **常用指數代號**:
  - `^DJI`: 道瓊工業平均指數
  - `^GSPC`: 標普500指數
  - `^IXIC`: 那斯達克綜合指數
  - `^SOX`: 費城半導體指數
- **專案使用**:
  - 檔案: `/src/services/marketDataService.ts`
  - 函數: `getIndexQuote()`
  - 用途: 首頁大盤指數顯示

#### 1.3 Most Active Stocks (成交量最大股票)
- **端點**: `/stock_market/actives`
- **方法**: GET
- **說明**: 獲取當日成交量最大的股票列表
- **參數**: 無
- **專案使用**:
  - 檔案: `/src/services/marketDataService.ts`
  - 函數: `getActiveStocks()`
  - 用途: 首頁熱門股票（成交量最大）

#### 1.4 Stock Market Gainers (漲幅最大股票)
- **端點**: `/stock_market/gainers`
- **方法**: GET
- **說明**: 獲取當日漲幅最大的股票列表
- **參數**: 無
- **專案使用**:
  - 檔案: `/src/services/marketDataService.ts`
  - 函數: `getGainerStocks()`
  - 用途: 首頁熱門股票（漲幅最大）

#### 1.5 Stock Market Losers (跌幅最大股票)
- **端點**: `/stock_market/losers`
- **方法**: GET
- **說明**: 獲取當日跌幅最大的股票列表
- **參數**: 無
- **專案使用**:
  - 檔案: `/src/services/marketDataService.ts`
  - 函數: `getLoserStocks()`
  - 用途: 首頁熱門股票（跌幅最大）

---

### 2. 股票資訊 API

#### 2.1 Company Profile (公司資料)
- **端點**: `/profile/{symbol}`
- **方法**: GET
- **說明**: 獲取公司的基本資料和財務資訊
- **參數**: 
  - `symbol` (必填): 股票代號
- **回應欄位**: symbol, name, price, beta, volAvg, mktCap, lastDiv, range, changes, companyName, currency, cik, isin, cusip, exchange, exchangeShortName, industry, website, description, ceo, sector, country, fullTimeEmployees, phone, address, city, state, zip, dcfDiff, dcf, image, ipoDate, defaultImage, isEtf, isActivelyTrading, isAdr, isFund
- **專案使用**:
  - 檔案: `/src/services/stockDetailService.ts`
  - 函數: `getCompanyProfile()`
  - 用途: 股票詳情頁的公司資訊

#### 2.2 Key Metrics (關鍵指標)
- **端點**: `/key-metrics/{symbol}`
- **方法**: GET
- **說明**: 獲取公司的關鍵財務指標
- **參數**: 
  - `symbol` (必填): 股票代號
  - `period` (可選): annual 或 quarter，預設為 annual
  - `limit` (可選): 限制返回數量
- **回應欄位**: revenuePerShare, netIncomePerShare, operatingCashFlowPerShare, freeCashFlowPerShare, cashPerShare, bookValuePerShare, tangibleBookValuePerShare, shareholdersEquityPerShare, interestDebtPerShare, marketCap, enterpriseValue, peRatio, priceToSalesRatio, pocfratio, pfcfRatio, pbRatio, ptbRatio, evToSales, enterpriseValueOverEBITDA, evToOperatingCashFlow, evToFreeCashFlow, earningsYield, freeCashFlowYield, debtToEquity, debtToAssets, netDebtToEBITDA, currentRatio, interestCoverage, incomeQuality, dividendYield, payoutRatio, salesGeneralAndAdministrativeToRevenue, researchAndDdevelopementToRevenue, intangiblesTotalAssets, capexToOperatingCashFlow, capexToRevenue, capexToDepreciation, stockBasedCompensationToRevenue, grahamNumber, roic, returnOnTangibleAssets, grahamNetNet, workingCapital, tangibleAssetValue, netCurrentAssetValue, investedCapital, averageReceivables, averagePayables, averageInventory, daysSalesOutstanding, daysPayablesOutstanding, daysOfInventoryOnHand, receivablesTurnover, payablesTurnover, inventoryTurnover, roe, capexPerShare
- **專案使用**:
  - 檔案: `/src/services/stockDetailService.ts`
  - 函數: `getKeyMetrics()`
  - 用途: 股票詳情頁的關鍵指標

---

### 3. 歷史價格 API

#### 3.1 Historical Price Full (完整歷史價格)
- **端點**: `/historical-price-full/{symbol}`
- **方法**: GET
- **說明**: 獲取股票的歷史價格數據（日線）
- **參數**: 
  - `symbol` (必填): 股票代號
  - `from` (可選): 開始日期，格式 YYYY-MM-DD
  - `to` (可選): 結束日期，格式 YYYY-MM-DD
  - `serietype` (可選): line 或 bar，預設為 line
- **回應欄位**: date, open, high, low, close, adjClose, volume, unadjustedVolume, change, changePercent, vwap, label, changeOverTime
- **專案使用**:
  - 檔案: `/src/services/stockDetailService.ts`, `/src/services/monthlyPerformanceService.ts`
  - 函數: `getHistoricalPrice()`, `getMonthlyPerformance()`
  - 用途: K線圖、月度表現分析

#### 3.2 Intraday Price (盤中價格)
- **端點**: `/historical-chart/{interval}/{symbol}`
- **方法**: GET
- **說明**: 獲取股票的盤中價格數據
- **參數**: 
  - `interval` (必填): 時間間隔，可選值：1min, 5min, 15min, 30min, 1hour, 4hour
  - `symbol` (必填): 股票代號
  - `from` (可選): 開始日期時間
  - `to` (可選): 結束日期時間
- **回應欄位**: date, open, high, low, close, volume
- **專案使用**:
  - 檔案: `/src/services/stockDetailService.ts`
  - 函數: `getIntradayPrice()`
  - 用途: 股價實時的即時價格圖表

---

### 4. 財務報表 API

#### 4.1 Balance Sheet Statement (資產負債表)
- **端點**: `/balance-sheet-statement/{symbol}`
- **方法**: GET
- **說明**: 獲取公司的資產負債表
- **參數**: 
  - `symbol` (必填): 股票代號
  - `period` (可選): annual 或 quarter，預設為 annual
  - `limit` (可選): 限制返回數量
- **回應欄位**: date, symbol, reportedCurrency, cik, fillingDate, acceptedDate, calendarYear, period, cashAndCashEquivalents, shortTermInvestments, cashAndShortTermInvestments, netReceivables, inventory, otherCurrentAssets, totalCurrentAssets, propertyPlantEquipmentNet, goodwill, intangibleAssets, goodwillAndIntangibleAssets, longTermInvestments, taxAssets, otherNonCurrentAssets, totalNonCurrentAssets, otherAssets, totalAssets, accountPayables, shortTermDebt, taxPayables, deferredRevenue, otherCurrentLiabilities, totalCurrentLiabilities, longTermDebt, deferredRevenueNonCurrent, deferredTaxLiabilitiesNonCurrent, otherNonCurrentLiabilities, totalNonCurrentLiabilities, otherLiabilities, capitalLeaseObligations, totalLiabilities, preferredStock, commonStock, retainedEarnings, accumulatedOtherComprehensiveIncomeLoss, othertotalStockholdersEquity, totalStockholdersEquity, totalEquity, totalLiabilitiesAndStockholdersEquity, minorityInterest, totalLiabilitiesAndTotalEquity, totalInvestments, totalDebt, netDebt, link, finallink
- **專案使用**:
  - 檔案: `/src/services/balanceSheetService.ts`
  - 函數: `getBalanceSheet()`
  - 用途: 財務資訊頁籤的資產負債表

#### 4.2 Income Statement (損益表)
- **端點**: `/income-statement/{symbol}`
- **方法**: GET
- **說明**: 獲取公司的損益表
- **參數**: 
  - `symbol` (必填): 股票代號
  - `period` (可選): annual 或 quarter
  - `limit` (可選): 限制返回數量
- **專案使用**:
  - 檔案: `/src/services/balanceSheetService.ts`
  - 函數: `getIncomeStatement()`
  - 用途: 財務資訊頁籤的損益表

#### 4.3 Cash Flow Statement (現金流量表)
- **端點**: `/cash-flow-statement/{symbol}`
- **方法**: GET
- **說明**: 獲取公司的現金流量表
- **參數**: 
  - `symbol` (必填): 股票代號
  - `period` (可選): annual 或 quarter
  - `limit` (可選): 限制返回數量
- **專案使用**:
  - 檔案: `/src/services/balanceSheetService.ts`
  - 函數: `getCashFlowStatement()`
  - 用途: 財務資訊頁籤的現金流量表

---

### 5. 分析師評級 API

#### 5.1 Grades Consensus (分析師評級共識) ⭐
- **端點**: `/stable/grades-consensus`
- **方法**: GET
- **說明**: 獲取分析師評級的共識數據（推薦使用）
- **重要**: 此 API 使用 `/stable/` 路徑，不能使用 fmpClient
- **參數**: 
  - `symbol` (必填): 股票代號
- **回應欄位**: symbol, strongBuy, buy, hold, sell, strongSell, consensus
- **專案使用**:
  - 檔案: `/src/services/analystService.ts`
  - 函數: `getGradesConsensus()`
  - 用途: 分析師觀點頁籤的評級分布
- **使用範例**:
```javascript
const baseUrl = 'https://financialmodelingprep.com';
const apikey = import.meta.env.VITE_FMP_API_KEY;
const url = `${baseUrl}/stable/grades-consensus?symbol=AAPL&apikey=${apikey}`;
const response = await fetch(url);
const data = await response.json();
```

#### 5.2 Price Target Consensus (目標價共識) ⭐
- **端點**: `/stable/price-target-consensus`
- **方法**: GET
- **說明**: 獲取分析師目標價的共識數據（推薦使用）
- **重要**: 此 API 使用 `/stable/` 路徑，不能使用 fmpClient
- **參數**: 
  - `symbol` (必填): 股票代號
- **回應欄位**: symbol, targetHigh, targetLow, targetConsensus, targetMedian
- **專案使用**: 分析師目標價顯示

---

## US_Stock 專案中的 API 使用對應

### 專案檔案與 API 端點對應表

| 專案檔案 | 使用的 API 端點 | 用途 |
|---------|----------------|------|
| `/src/services/stockDetailService.ts` | `/quote/{symbol}`, `/profile/{symbol}`, `/key-metrics/{symbol}`, `/historical-price-full/{symbol}`, `/historical-chart/{interval}/{symbol}` | 股票詳情頁的即時報價、公司資訊、關鍵指標、歷史價格、盤中價格 |
| `/src/services/marketDataService.ts` | `/quote/{symbol}`, `/stock_market/actives`, `/stock_market/gainers`, `/stock_market/losers` | 首頁大盤指數顯示、熱門股票列表 |
| `/src/services/balanceSheetService.ts` | `/balance-sheet-statement/{symbol}`, `/income-statement/{symbol}`, `/cash-flow-statement/{symbol}` | 財務資訊頁籤的三大報表 |
| `/src/services/analystService.ts` | `/stable/grades-consensus`, `/stable/price-target-consensus` | 分析師觀點頁籤的評級分布和目標價 |
| `/src/services/monthlyPerformanceService.ts` | `/historical-price-full/{symbol}` | K線圖、月度表現分析 |

---

## 重要提醒

### 使用 `/stable/` 路徑的 API
以下 API 必須使用 `/stable/` 路徑，**不能使用** fmpClient：
1. **Grades Consensus** (`/stable/grades-consensus`)
2. **Price Target Consensus** (`/stable/price-target-consensus`)

這些 API 需要直接使用 `fetch()` 或 `axios` 呼叫，範例：
```typescript
const baseUrl = 'https://financialmodelingprep.com';
const apikey = import.meta.env.VITE_FMP_API_KEY;
const url = `${baseUrl}/stable/grades-consensus?symbol=${symbol}&apikey=${apikey}`;
const response = await fetch(url);
const data = await response.json();
```

### 環境變數設定
在專案根目錄的 `.env` 檔案中設定：
```
VITE_FMP_API_BASE_URL=https://financialmodelingprep.com/api/v3
VITE_FMP_API_KEY=Q1BMTA5rhBNnwgYTwjBBYzkNddiv7zYe
```

### API Key 安全性
- 所有 API Key 必須存放在 `.env` 檔案中
- 透過 `import.meta.env` 讀取
- 絕不可將 API Key 硬編碼在程式碼中
- 確保 `.env` 檔案已加入 `.gitignore`

---

## 參考資源

- **完整 API 端點清單**: `/doc/FMP_API_端點完整清單.pdf` (共 30 頁)
- **官方文檔**: https://site.financialmodelingprep.com/developer/docs
- **API 整合指南**: `/doc/API_Integration_Guide.md`

