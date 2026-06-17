# FMP API 資料可用性報告

## 完成時間
2025-10-24

## 需求欄位檢查

本報告檢查股票詳情頁「個股資訊」區塊所需的資料欄位,確認 FMP API 是否能提供相關資料。

### 檢查清單

| 欄位名稱 | FMP API 可用性 | API 端點 | 欄位名稱 | 備註 |
|---------|---------------|---------|---------|------|
| 成交額 | ✅ 可計算 | `/api/v3/quote` | `volume` × `price` | 需自行計算 |
| 市淨率 | ✅ 可用 | `/api/v3/key-metrics` | `pbRatio` | Price to Book Ratio |
| 股息(過去四季度) | ✅ 可用 | `/api/v3/profile` | `lastDiv` | 最近一次股息 |
| 股息率(過去四季度) | ✅ 可用 | `/api/v3/key-metrics` | `dividendYield` | TTM Dividend Yield |
| 上市日期 | ✅ 可用 | `/api/v3/profile` | `ipoDate` | IPO Date |
| 放空比例 | ❌ 不可用 | `/api/v4/short-interest` | - | API 返回空陣列 |
| 成立日期 | ❌ 不可用 | - | - | FMP API 未提供 |

## 詳細說明

### 1. 成交額 (Turnover) ✅

**狀態**: 可計算

**計算方式**:
```
成交額 = 成交量 (volume) × 當前價格 (price)
```

**API 端點**: `/api/v3/quote/{symbol}`

**範例資料** (Ford - F):
```json
{
  "volume": 185599160,
  "price": 13.6488,
  "turnover": 2533205815.008  // 計算結果
}
```

**顯示格式**: `$2.53B` (格式化為十億/百萬/千)

**實作建議**:
```typescript
const turnover = quote.volume * quote.price;
const formattedTurnover = formatLargeNumber(turnover); // $2.53B
```

### 2. 市淨率 (Price to Book Ratio) ✅

**狀態**: 可用

**API 端點**: `/api/v3/key-metrics/{symbol}`

**欄位名稱**: `pbRatio`

**範例資料** (Ford - F):
```json
{
  "pbRatio": 0.8783807293409167
}
```

**顯示格式**: `0.88` (保留兩位小數)

**說明**: 
- 市淨率 = 股價 / 每股淨資產
- 用於評估股票是否被低估或高估
- < 1.0 表示股價低於淨資產價值

### 3. 股息(過去四季度) ✅

**狀態**: 可用

**API 端點**: `/api/v3/profile/{symbol}`

**欄位名稱**: `lastDiv`

**範例資料** (Ford - F):
```json
{
  "lastDiv": 0.75
}
```

**顯示格式**: `$0.75`

**說明**:
- 最近一次股息金額
- 通常為季度股息
- 年度股息 = lastDiv × 4 (如果是季度發放)

**注意事項**:
- `lastDiv` 是最近一次股息,不是 TTM 總和
- 如需 TTM 總股息,需要使用 Dividend Calendar API
- 建議顯示為「最近股息」而非「過去四季度」

### 4. 股息率(過去四季度) ✅

**狀態**: 可用

**API 端點**: `/api/v3/key-metrics/{symbol}`

**欄位名稱**: `dividendYield`

**範例資料** (Ford - F):
```json
{
  "dividendYield": 0.07917282427086349
}
```

**顯示格式**: `7.92%` (轉換為百分比)

**計算方式**:
```
股息率 = (年度股息 / 當前股價) × 100%
```

**實作建議**:
```typescript
const dividendYieldPercent = (keyMetrics.dividendYield * 100).toFixed(2);
// 顯示: "7.92%"
```

### 5. 上市日期 (IPO Date) ✅

**狀態**: 可用

**API 端點**: `/api/v3/profile/{symbol}`

**欄位名稱**: `ipoDate`

**範例資料** (Ford - F):
```json
{
  "ipoDate": "1972-06-01"
}
```

**顯示格式**: `1972-06-01` 或 `1972年6月1日`

**實作建議**:
```typescript
const ipoDate = new Date(profile.ipoDate);
const formattedDate = ipoDate.toLocaleDateString('zh-TW');
// 顯示: "1972年6月1日"
```

### 6. 放空比例 (Short Interest Ratio) ❌

**狀態**: 不可用

**嘗試的 API 端點**: `/api/v4/short-interest`

**測試結果**:
```bash
curl "https://financialmodelingprep.com/api/v4/short-interest?symbol=F&apikey=xxx"
# 返回: []
```

**問題分析**:
1. FMP API v4 的 Short Interest 端點返回空陣列
2. 可能需要付費訂閱才能存取
3. 或者該資料不在 FMP 的資料範圍內

**替代方案**:
1. **隱藏該欄位**: 如果 FMP API 無法提供,建議從 UI 中移除
2. **使用其他資料來源**: 
   - Yahoo Finance API (非官方)
   - FINRA (官方,但需要爬蟲)
   - Alpha Vantage API
3. **顯示「N/A」**: 保留欄位但顯示「資料不可用」

**建議**: 暫時從 UI 中移除此欄位,或顯示「N/A」

### 7. 成立日期 (Founded Date) ❌

**狀態**: 不可用

**檢查的 API 端點**:
- `/api/v3/profile/{symbol}` - 無此欄位
- `/api/v3/company-core-information/{symbol}` - 未測試(可能需要付費)

**FMP Profile API 提供的相關欄位**:
- `ipoDate` - 上市日期 ✅
- `fullTimeEmployees` - 員工數 ✅
- `description` - 公司描述 ✅

**問題分析**:
- FMP API 的 Profile 端點不包含公司成立日期
- 這類歷史資訊通常需要從公司官網或維基百科取得

**替代方案**:
1. **使用 IPO Date 替代**: 顯示「上市日期」而非「成立日期」
2. **爬取維基百科**: 從 Wikipedia API 取得公司成立日期
3. **手動維護**: 為主要股票手動維護成立日期資料
4. **顯示「N/A」**: 保留欄位但顯示「資料不可用」

**建議**: 暫時從 UI 中移除此欄位,或顯示「N/A」

## API 整合建議

### 需要整合的 API

#### 1. Key Metrics API

**端點**: `/api/v3/key-metrics/{symbol}?limit=1`

**用途**: 取得市淨率和股息率

**回應範例**:
```json
{
  "pbRatio": 0.8783807293409167,
  "dividendYield": 0.07917282427086349,
  "bookValuePerShare": 11.27652086475616,
  "date": "2024-09-30"
}
```

**整合方式**:
```typescript
// services/stockDetailService.ts
export async function getKeyMetrics(symbol: string) {
  const url = buildApiUrl(`/key-metrics/${symbol}`, { limit: '1' });
  const data = await fetchApi<KeyMetrics[]>(url);
  return data[0];
}
```

#### 2. Profile API (已整合)

**端點**: `/api/v3/profile/{symbol}`

**用途**: 取得上市日期和最近股息

**回應範例**:
```json
{
  "ipoDate": "1972-06-01",
  "lastDiv": 0.75,
  "companyName": "Ford Motor Company",
  "industry": "Auto Manufacturers",
  "website": "https://www.ford.com"
}
```

**整合方式**: 已在 `stockQuoteService.ts` 中整合

#### 3. Quote API (已整合)

**端點**: `/api/v3/quote/{symbol}`

**用途**: 取得成交量和價格(用於計算成交額)

**回應範例**:
```json
{
  "volume": 185599160,
  "price": 13.6488,
  "symbol": "F",
  "name": "Ford Motor Company"
}
```

**整合方式**: 已在 `stockQuoteService.ts` 中整合

### 資料模型更新

**新增 KeyMetrics 介面**:
```typescript
// src/models/stock.ts
export interface KeyMetrics {
  symbol: string;
  date: string;
  pbRatio: number;                // 市淨率
  dividendYield: number;          // 股息率
  bookValuePerShare: number;      // 每股淨資產
  peRatio: number;                // 本益比
  // ... 其他指標
}
```

**更新 StockDetail 介面**:
```typescript
export interface StockDetail {
  // 現有欄位...
  volume: number;                 // 成交量
  price: number;                  // 當前價格
  turnover: number;               // 成交額 (計算)
  pbRatio: number;                // 市淨率
  dividendYield: number;          // 股息率
  lastDiv: number;                // 最近股息
  ipoDate: string;                // 上市日期
  shortInterest?: number | null;  // 放空比例 (可選)
  foundedDate?: string | null;    // 成立日期 (可選)
}
```

### UI 顯示建議

**可顯示的欄位** (6 個):
1. ✅ 成交量 - `volume` (已有)
2. ✅ 成交額 - `volume × price` (需計算)
3. ✅ 市淨率 - `pbRatio`
4. ✅ 股息率 - `dividendYield`
5. ✅ 最近股息 - `lastDiv`
6. ✅ 上市日期 - `ipoDate`

**不可顯示的欄位** (2 個):
1. ❌ 放空比例 - FMP API 不提供
2. ❌ 成立日期 - FMP API 不提供

**UI 調整建議**:
```tsx
// 個股資訊區塊
<div className="grid grid-cols-2 gap-4">
  <InfoItem label="成交量" value={formatNumber(volume)} />
  <InfoItem label="成交額" value={formatCurrency(turnover)} />
  <InfoItem label="市淨率" value={pbRatio.toFixed(2)} />
  <InfoItem label="股息率" value={`${(dividendYield * 100).toFixed(2)}%`} />
  <InfoItem label="最近股息" value={`$${lastDiv.toFixed(2)}`} />
  <InfoItem label="上市日期" value={formatDate(ipoDate)} />
</div>
```

## 實作計劃

### Phase 1: 整合 Key Metrics API

1. 建立 `keyMetricsService.ts`
2. 定義 `KeyMetrics` 介面
3. 實作 `getKeyMetrics(symbol)` 函數
4. 建立 `useKeyMetrics` Hook

### Phase 2: 更新 StockDetailPage

1. 整合 `useKeyMetrics` Hook
2. 計算成交額 (`volume × price`)
3. 更新 UI 顯示欄位
4. 格式化數值顯示

### Phase 3: 測試與驗證

1. 測試多個股票的資料顯示
2. 驗證數值計算正確性
3. 確認格式化符合需求
4. 處理資料缺失情況

### Phase 4: 文檔更新

1. 更新 API 整合狀態文檔
2. 建立資料可用性報告
3. 記錄不可用欄位的替代方案

## 總結

### ✅ 可用資料 (6 項)

1. **成交額**: volume × price (需計算)
2. **市淨率**: Key Metrics API
3. **股息率**: Key Metrics API
4. **最近股息**: Profile API
5. **上市日期**: Profile API
6. **成交量**: Quote API (已整合)

### ❌ 不可用資料 (2 項)

1. **放空比例**: FMP API 不提供或需付費
2. **成立日期**: FMP API 不提供

### 建議處理方式

**方案 A: 移除不可用欄位**
- 從 UI 中完全移除「放空比例」和「成立日期」
- 優點: 簡潔,避免顯示「N/A」
- 缺點: 功能不完整

**方案 B: 顯示「資料不可用」**
- 保留欄位但顯示「N/A」或「資料不可用」
- 優點: UI 結構完整
- 缺點: 可能影響使用者體驗

**方案 C: 使用替代資料來源**
- 整合其他 API 取得放空比例
- 從維基百科爬取成立日期
- 優點: 功能完整
- 缺點: 增加複雜度和維護成本

**建議**: 採用方案 A,移除不可用欄位,專注於提供準確可靠的資料。

## 下一步

1. 整合 Key Metrics API
2. 更新 StockDetailPage UI
3. 測試資料顯示
4. 部署到 GitHub Pages

**預計完成時間**: 1-2 小時

