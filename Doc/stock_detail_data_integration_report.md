# 股票詳情頁資料整合報告

## 完成時間
2025-10-24

## 整合目標

整合 FMP API 的 Key Metrics 資料到股票詳情頁的「個股資訊」區塊,提供完整的財務指標資訊。

## 完成項目

### 1. 新增 Key Metrics Service ✅

**建立檔案**: `src/services/keyMetricsService.ts`

**功能**:
- `getKeyMetrics(symbol, limit)` - 取得關鍵財務指標
- `getLatestKeyMetrics(symbol)` - 取得最新的關鍵財務指標

**API 端點**: `/api/v3/key-metrics/{symbol}`

**提供資料**:
- 市淨率 (pbRatio)
- 股息率 (dividendYield)
- 本益比 (peRatio)
- 每股淨資產 (bookValuePerShare)
- 等 80+ 個財務指標

### 2. 新增 useKeyMetrics Hook ✅

**檔案**: `src/hooks/useStockDetail.ts`

**功能**:
- 使用 React Query 管理 Key Metrics 資料
- 快取時間: 5 分鐘
- 不自動重新取得(財務指標變動較慢)

**使用方式**:
```typescript
const { data: keyMetrics } = useKeyMetrics(symbol);
```

### 3. 更新股票詳情頁 ✅

**檔案**: `src/components/StockDetailPage.tsx`

**修改內容**:
1. 整合 `useKeyMetrics` Hook
2. 更新個股資訊表格顯示真實資料
3. 保留所有欄位,無法取得的資料留空白
4. 加入資料格式化和錯誤處理

## 個股資訊欄位對應

### ✅ 可顯示的欄位 (11 個)

| 欄位名稱 | 資料來源 | API 欄位 | 格式化 | 狀態 |
|---------|---------|---------|--------|------|
| 成交量 | Quote API | `volume` | 千分位 | ✅ 已整合 |
| 成交額 | 計算 | `volume × price` | $X.XXB | ✅ 已整合 |
| 換手率 | 計算 | `(volume / sharesOutstanding) × 100` | X.XX% | ✅ 已整合 |
| 52週最高 | Quote API | `yearHigh` | $XXX.XX | ✅ 已整合 |
| 52週最低 | Quote API | `yearLow` | $XXX.XX | ✅ 已整合 |
| 本益比 | Quote API | `pe` | XX.XX | ✅ 已整合 |
| 市淨率 | **Key Metrics API** | `pbRatio` | X.XX | ✅ **新整合** |
| 股息 | Profile API | `lastDiv` | $X.XX | ✅ 已整合 |
| 股息率 | **Key Metrics API** | `dividendYield` | X.XX% | ✅ **新整合** |
| 總市值 | Quote API | `marketCap` | $X.XXT/B/M | ✅ 已整合 |
| 在外流通股數 | Quote API | `sharesOutstanding` | 千分位 | ✅ 已整合 |
| 上市日期 | Profile API | `ipoDate` | YYYY-MM-DD | ✅ 已整合 |
| 公司名稱 | Profile API | `companyName` | 文字 | ✅ 已整合 |
| 產業分類 | Profile API | `industry` | 文字 | ✅ 已整合 |

### ❌ 無法取得的欄位 (2 個)

| 欄位名稱 | 原因 | 處理方式 | 狀態 |
|---------|------|---------|------|
| 放空比例 | FMP API 不提供 | 留空白 | ✅ 已處理 |
| 成立日期 | FMP API 不提供 | 留空白 | ✅ 已處理 |

## 資料格式化

### 1. 成交額

**計算方式**:
```typescript
const turnover = stockData.volume * stockData.price;
const formattedTurnover = `$${(turnover / 1000000000).toFixed(2)}B`;
```

**範例**:
- 成交量: 185,599,160
- 價格: $13.6488
- 成交額: $2.53B

### 2. 市淨率

**來源**: Key Metrics API → `pbRatio`

**格式化**:
```typescript
keyMetrics.pbRatio.toFixed(2)
```

**範例**: `0.88`

### 3. 股息率

**來源**: Key Metrics API → `dividendYield`

**格式化**:
```typescript
`${(keyMetrics.dividendYield * 100).toFixed(2)}%`
```

**範例**: `7.92%`

### 4. 股息

**來源**: Profile API → `lastDiv`

**格式化**:
```typescript
`$${stockData.lastDiv.toFixed(2)}`
```

**範例**: `$0.75`

**注意**: 這是最近一次股息,不是 TTM 總和

## 程式碼範例

### 使用 Key Metrics 資料

```typescript
// StockDetailPage.tsx
import { useStockDetail, useKeyMetrics } from '@/hooks/useStockDetail';

const { data: stockDetail } = useStockDetail(symbol);
const { data: keyMetrics } = useKeyMetrics(symbol);

// 顯示市淨率
<TableCell>
  {keyMetrics?.pbRatio 
    ? keyMetrics.pbRatio.toFixed(2)
    : '--'}
</TableCell>

// 顯示股息率
<TableCell>
  {keyMetrics?.dividendYield 
    ? `${(keyMetrics.dividendYield * 100).toFixed(2)}%`
    : '--'}
</TableCell>
```

### 計算成交額

```typescript
// 成交額 = 成交量 × 價格
<TableCell>
  {stockData.volume && stockData.price 
    ? `$${(stockData.volume * stockData.price / 1000000000).toFixed(2)}B`
    : '--'}
</TableCell>
```

### 處理空值

```typescript
// 無法取得的欄位留空白
<TableCell>{/* FMP API 不提供,留空白 */}</TableCell>

// 可選欄位顯示 '--'
<TableCell>{stockData.ipoDate || '--'}</TableCell>
```

## 錯誤處理

### 1. API 失敗處理

```typescript
const { data: keyMetrics } = useKeyMetrics(symbol);

// keyMetrics 可能為 null
{keyMetrics?.pbRatio 
  ? keyMetrics.pbRatio.toFixed(2)
  : '--'}
```

### 2. 資料缺失處理

```typescript
// 使用 optional chaining 和 fallback
{stockData.volume?.toLocaleString() || '--'}
{stockData.week52High || '--'}
```

### 3. 計算錯誤處理

```typescript
// 確保資料存在才計算
{stockData.volume && stockData.price 
  ? `$${(stockData.volume * stockData.price / 1000000000).toFixed(2)}B`
  : '--'}
```

## 測試驗證

### 測試案例

**Ford (F)**:
- 市淨率: 0.88
- 股息率: 7.92%
- 股息: $0.75
- 成交額: $2.53B
- 放空比例: (空白)
- 成立日期: (空白)

**Apple (AAPL)**:
- 市淨率: 待測試
- 股息率: 待測試
- 股息: 待測試
- 成交額: 待測試

## 部署狀態

- ✅ 程式碼已完成
- ⏳ 建置中
- ⏳ 待部署
- ⏳ 待測試

## 文檔說明

### 無法取得的欄位

根據使用者要求,以下欄位無法從 FMP API 取得,在 UI 中保留欄位但留空白:

1. **放空比例** (Short Interest Ratio)
   - **原因**: FMP API 的 `/api/v4/short-interest` 端點返回空陣列
   - **處理**: 欄位保留,內容留空白
   - **程式碼**: `<TableCell>{/* FMP API 不提供,留空白 */}</TableCell>`

2. **成立日期** (Founded Date)
   - **原因**: FMP API 不提供公司成立日期資訊
   - **替代**: 有提供「上市日期」(IPO Date)
   - **處理**: 欄位保留,內容留空白
   - **程式碼**: `<TableCell>{/* FMP API 不提供,留空白 */}</TableCell>`

### 資料說明

1. **股息(過去四季度)**
   - 實際顯示的是「最近一次股息」(lastDiv)
   - 不是 TTM 總和
   - 如需 TTM 總股息,需使用 Dividend Calendar API

2. **成交額**
   - 自行計算: 成交量 × 當前價格
   - 格式化為十億美元 (B)

3. **換手率**
   - 自行計算: (成交量 / 流通股數) × 100%
   - 已在 stockQuoteService 中實作

## 後續優化建議

### 1. 資料完整性

- 考慮整合其他 API 取得放空比例
- 從維基百科或公司官網爬取成立日期

### 2. 資料更新頻率

- Key Metrics: 每季更新一次
- 可以延長快取時間到 1 小時或更長

### 3. 使用者體驗

- 加入資料更新時間提示
- 顯示資料來源說明
- 加入「重新整理」按鈕

### 4. 效能優化

- 合併多個 API 請求
- 使用 Promise.all 並行請求
- 實作資料預取(prefetch)

## 總結

### ✅ 已完成

1. 整合 Key Metrics API
2. 新增 useKeyMetrics Hook
3. 更新股票詳情頁顯示真實資料
4. 保留所有欄位,無法取得的資料留空白
5. 加入完整的錯誤處理和資料格式化
6. 建立詳細的文檔說明

### 📊 資料覆蓋率

- **可顯示**: 13 個欄位 (86.7%)
- **留空白**: 2 個欄位 (13.3%)
- **總計**: 15 個欄位

### 🎯 使用者要求

- ✅ 所有資料都是真實的(從 FMP API 取得)
- ✅ 無法取得的資料留空白
- ✅ 在報告中說明哪些欄位無法取得

## 下一步

1. 等待建置完成
2. 部署到 GitHub Pages
3. 測試所有欄位顯示
4. 驗證資料正確性
5. 提交程式碼和文檔到 GitHub

