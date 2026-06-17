# 基本資料頁籤 - FMP API 資料可用性分析

## 更新時間
2025-10-26

## 需求欄位對照表

根據參考圖片，基本資料頁籤需要顯示以下資料：

### 1. 公司簡介區塊

| 欄位名稱 | FMP API 欄位 | API 端點 | 狀態 |
|---------|-------------|---------|------|
| 公司名稱 | `companyName` | `/api/v3/profile/{symbol}` | ✅ 可用 |
| 產業分類 | `industry` | `/api/v3/profile/{symbol}` | ✅ 可用 |
| 公司介紹 | `description` | `/api/v3/profile/{symbol}` | ✅ 可用 |

### 2. 價量資料區塊

#### 左欄資料

| 欄位名稱 | FMP API 欄位 | API 端點 | 計算方式 | 狀態 |
|---------|-------------|---------|---------|------|
| 昨收價 | `previousClose` | `/api/v3/quote/{symbol}` | - | ✅ 可用 |
| 開盤價 | `open` | `/api/v3/quote/{symbol}` | - | ✅ 可用 |
| 52週高/低價 | `yearHigh` / `yearLow` | `/api/v3/quote/{symbol}` | `$yearHigh / $yearLow` | ✅ 可用 |
| 本益比 | `pe` | `/api/v3/quote/{symbol}` | - | ✅ 可用 |
| 企業價值 | - | - | `marketCap + totalDebt - cash` | ⚠️ 需額外 API |
| 3個月平均日均量 | - | - | 需自行計算 | ⚠️ 需歷史資料 |
| 機構投資人持有比例 | - | `/api/v4/institutional-ownership/symbol-ownership` | - | ⚠️ 需確認 |

#### 右欄資料

| 欄位名稱 | FMP API 欄位 | API 端點 | 計算方式 | 狀態 |
|---------|-------------|---------|---------|------|
| 成交量與價平均量 | `volume` / `avgVolume` | `/api/v3/quote/{symbol}` | 比較顯示 | ✅ 可用 |
| 前日量/低價 | `previousClose` / `dayLow` | `/api/v3/quote/{symbol}` | `$previousClose / $dayLow` | ✅ 可用 |
| 1年BETA值 | `beta` | `/api/v3/profile/{symbol}` | - | ✅ 可用 |
| 市值 | `marketCap` | `/api/v3/quote/{symbol}` | - | ✅ 可用 |
| 平均日均量 | `avgVolume` | `/api/v3/quote/{symbol}` | - | ✅ 可用 |
| 在外流通股數/百分比 | `sharesOutstanding` | `/api/v3/quote/{symbol}` | 顯示股數 | ✅ 可用 |
| 股息率(股前) | `lastDiv` | `/api/v3/profile/{symbol}` | `(lastDiv / price) × 100` | ✅ 可用 |

## API 端點詳細資訊

### 1. Profile API
**端點**: `/api/v3/profile/{symbol}`

**可用欄位**:
- `companyName` - 公司名稱
- `industry` - 產業分類
- `description` - 公司介紹
- `beta` - Beta 值
- `lastDiv` - 最近股息
- `mktCap` - 市值
- `volAvg` - 平均成交量
- `website` - 公司網站
- `ceo` - CEO
- `sector` - 產業類別
- `fullTimeEmployees` - 員工數
- `ipoDate` - 上市日期

### 2. Quote API
**端點**: `/api/v3/quote/{symbol}`

**可用欄位**:
- `price` - 當前價格
- `open` - 開盤價
- `previousClose` - 昨收價
- `dayLow` - 當日最低價
- `dayHigh` - 當日最高價
- `yearLow` - 52週最低價
- `yearHigh` - 52週最高價
- `volume` - 成交量
- `avgVolume` - 平均成交量
- `marketCap` - 市值
- `pe` - 本益比
- `sharesOutstanding` - 在外流通股數
- `priceAvg50` - 50日均價
- `priceAvg200` - 200日均價

## 實作建議

### 第一階段：基本實作（使用現有 API）

實作以下欄位（資料完整可用）：

**公司簡介**：
- ✅ 公司名稱
- ✅ 產業分類
- ✅ 公司介紹

**價量資料**：
- ✅ 昨收價
- ✅ 開盤價
- ✅ 52週高/低價
- ✅ 本益比
- ✅ 1年BETA值
- ✅ 市值
- ✅ 平均日均量
- ✅ 成交量
- ✅ 在外流通股數
- ✅ 股息率

### 第二階段：進階實作（需額外處理）

以下欄位需要額外的 API 或計算：

1. **企業價值** - 需要財務報表 API
   - 端點: `/api/v3/balance-sheet-statement/{symbol}`
   - 計算: `marketCap + totalDebt - cashAndCashEquivalents`

2. **3個月平均日均量** - 需要歷史成交量資料
   - 端點: `/api/v3/historical-price-full/{symbol}`
   - 計算: 取最近 90 天的平均成交量

3. **機構投資人持有比例** - 需要機構持股 API
   - 端點: `/api/v4/institutional-ownership/symbol-ownership`
   - 需要確認 API 可用性

### 第三階段：優化

- 加入資料快取（React Query）
- 加入載入動畫
- 加入錯誤處理
- 格式化數字顯示（千分位、小數點）

## 資料格式化需求

### 數字格式化

| 欄位類型 | 格式範例 | 說明 |
|---------|---------|------|
| 價格 | `$2.185` | 美元符號 + 小數點後3位 |
| 百分比 | `-23.06%` | 小數點後2位 + % |
| 成交量 | `759,931,439` | 千分位逗號 |
| 市值 | `$167.51M` | 美元符號 + 單位（M/B/T） |
| 比率 | `$7.69 / $0.50` | 斜線分隔 |

### 特殊處理

1. **負值顯示**: 使用紅色文字
2. **空值處理**: 顯示 `--` 或 `/`
3. **長文字**: 公司介紹需要支援展開/收合

## 總結

### ✅ 可直接使用的欄位（13個）
- 公司名稱、產業分類、公司介紹
- 昨收價、開盤價、52週高低價、本益比
- BETA值、市值、平均日均量、成交量
- 在外流通股數、股息率

### ⚠️ 需額外處理的欄位（3個）
- 企業價值（需財務報表 API）
- 3個月平均日均量（需歷史資料計算）
- 機構投資人持有比例（需確認 API）

### 建議開發策略
1. 先實作 13 個可直接使用的欄位
2. 測試 UI 和資料顯示
3. 再處理需要額外 API 的 3 個欄位
4. 最後優化使用者體驗

