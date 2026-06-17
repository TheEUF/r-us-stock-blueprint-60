# 季節性頁籤功能開發文件

## 📅 開發日期
2025-10-27

## 🎯 功能概述

本次開發實現了個股資訊的「季節性」(Seasonality) 頁籤，提供投資者分析股票在不同月份的歷史表現，幫助識別季節性趨勢和模式。

---

## 🏗️ 技術架構

### 1. 資料來源

使用 **Financial Modeling Prep (FMP) API** 的歷史價格數據：

```
API Endpoint: /api/v3/historical-price-full/{symbol}
資料範圍: 最近 10 年
資料頻率: 每日
```

### 2. 新增組件

#### useHistoricalPrice Hook
**路徑**: `src/hooks/useHistoricalPrice.ts`

**功能**:
- 從 FMP API 獲取歷史價格數據
- 支援自訂年份範圍（預設 10 年）
- 使用 React Query 進行資料快取和狀態管理
- 自動過濾指定年份範圍內的數據

**API 回應格式**:
```typescript
interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  adjClose: number;
  volume: number;
  change: number;
  changePercent: number;
}
```

#### MonthlyStatsContent 組件
**路徑**: `src/components/MonthlyStatsContent.tsx`

**功能**:
- 替換原有的 mock 數據版本
- 使用真實的歷史價格數據
- 計算月度統計指標
- 渲染三個主要視覺化組件

---

## 📊 功能組成

### 1. 月份漲跌統計（圓形進度圖）

**顯示內容**:
- 12 個月份卡片（1月 - 12月）
- 每個卡片包含：
  - 圓形進度圖：顯示該月的勝率（上漲次數/總次數 × 100%）
  - 平均漲幅：該月的平均漲跌幅百分比

**計算邏輯**:
```typescript
// 勝率計算
winRate = (上漲次數 / 總次數) × 100%

// 平均漲幅計算
avgReturn = Σ(月漲跌幅) / 總月份數
```

**視覺設計**:
- 圓形進度圖：紅色進度條，灰色背景
- 勝率顯示：中心顯示百分比
- 平均漲幅：紅色（正值）或綠色（負值）

**響應式佈局**:
- 行動版：2 欄
- 平板版：4 欄
- 桌面版：6 欄
- 大螢幕：12 欄（一行顯示所有月份）

### 2. 月平均漲跌直條圖（近10年）

**顯示內容**:
- X 軸：12 個月份
- Y 軸：平均漲跌幅百分比
- 柱狀圖：每個月的平均漲跌幅

**顏色規則**:
- 紅色柱：正值（上漲）
- 綠色柱：負值（下跌）

**圖表組件**: Recharts BarChart
- CartesianGrid：網格線
- Tooltip：滑鼠懸停顯示詳細數據
- 動態顏色：根據數值正負自動調整

### 3. 每月漲跌表格（近10年）

**顯示內容**:
- 行：年份（2015 - 2024，由新到舊）
- 列：12 個月份
- 儲存格：該年該月的漲跌幅百分比

**顏色規則**:
- 紅色文字：正值（上漲）
- 綠色文字：負值（下跌）
- 灰色文字：無數據（顯示 "-"）

**表格特性**:
- 固定左側年份欄（sticky）
- 水平滾動支援
- 清晰的表頭和邊框

---

## 🔢 資料處理邏輯

### 月度漲跌幅計算

```typescript
// 1. 按年月分組歷史價格數據
const monthlyPrices: { [yearMonth: string]: { open: number; close: number } } = {};

// 2. 對每個月份，記錄開盤價（月初）和收盤價（月底）
sortedHistorical.forEach(item => {
  const date = new Date(item.date);
  const yearMonth = `${date.getFullYear()}-${date.getMonth()}`;
  
  if (!monthlyPrices[yearMonth]) {
    monthlyPrices[yearMonth] = { open: item.open, close: item.close };
  } else {
    // 更新收盤價（最新日期）
    monthlyPrices[yearMonth].close = item.close;
  }
});

// 3. 計算漲跌幅
const returnPct = ((close - open) / open) * 100;
```

### 勝率計算

```typescript
// 統計每個月的所有漲跌幅
const monthlyReturns: { [month: number]: number[] } = {};

// 計算勝率
const winCount = returns.filter(r => r > 0).length;
const totalCount = returns.length;
const winRate = (winCount / totalCount) * 100;
```

### 平均漲幅計算

```typescript
const avgReturn = returns.reduce((sum, r) => sum + r, 0) / returns.length;
```

---

## 🎨 UI/UX 設計

### 顏色系統

| 元素 | 顏色 | 色碼 | 用途 |
|------|------|------|------|
| 上漲 | 紅色 | #ef4444 | 正值漲幅 |
| 下跌 | 綠色 | #10b981 | 負值跌幅 |
| 進度圖背景 | 灰色 | #e5e7eb | 圓形進度圖底色 |
| 無資料 | 淡灰 | #9ca3af | 表格中的空值 |

### 字體大小

- 月份標題：`text-sm`（小）
- 勝率百分比：`text-sm font-bold`
- 平均漲幅：`text-lg font-bold`
- 表格內容：`text-center`

### 間距設計

- 卡片間距：`gap-4`
- 組件間距：`space-y-6`
- 內容邊距：`p-6`（桌面版）、`p-4`（行動版）

---

## 📱 響應式設計

### 月份卡片網格

```css
grid grid-cols-2           /* 行動版：2 欄 */
md:grid-cols-4             /* 平板版：4 欄 */
lg:grid-cols-6             /* 桌面版：6 欄 */
xl:grid-cols-12            /* 大螢幕：12 欄 */
```

### 表格滾動

```css
overflow-x-auto            /* 水平滾動 */
sticky left-0              /* 固定左側年份欄 */
```

---

## 🔧 技術實現細節

### React Query 配置

```typescript
useQuery({
  queryKey: ['historicalPrice', symbol, years],
  queryFn: async () => { /* ... */ },
  enabled: !!symbol,
  staleTime: 1000 * 60 * 60, // 1 小時快取
});
```

### 資料排序

```typescript
// 歷史數據排序（從舊到新）
const sortedHistorical = [...historical].sort((a, b) => 
  new Date(a.date).getTime() - new Date(b.date).getTime()
);

// 年份排序（從新到舊）
.sort((a, b) => b.year - a.year);
```

### 錯誤處理

```typescript
if (isLoading) {
  return <Loader2 className="h-8 w-8 animate-spin" />;
}

if (error) {
  return <div className="text-red-500">無法載入季節性數據</div>;
}

if (monthlyStats.length === 0) {
  return <div className="text-gray-500">無資料</div>;
}
```

---

## 📈 效能優化

### useMemo 優化

使用 `useMemo` 避免不必要的重新計算：

```typescript
const monthlyStats = useMemo<MonthlyStats[]>(() => {
  // 計算月度統計
}, [priceData]);

const yearlyMonthlyReturns = useMemo<YearlyMonthlyReturn[]>(() => {
  // 計算年度月度漲跌幅
}, [priceData]);
```

### React Query 快取

- 快取時間：1 小時
- 自動背景更新
- 減少 API 請求次數

---

## 🚀 部署資訊

### Git 提交記錄

```bash
commit 84153e3
feat: Implement Seasonality tab with real historical data (monthly stats, bar chart, yearly table)

commit bbc4eca
docs: Mark Seasonality tab as completed in todo.md
```

### 建置輸出

```
dist/index.html                     1.55 kB
dist/assets/index-hywrPhr1.css     90.23 kB (gzip: 15.25 kB)
dist/assets/index-7uU6mvHB.js   1,837.98 kB (gzip: 427.64 kB)
```

### 部署狀態

- ✅ 編譯成功（10.82 秒）
- ✅ 部署到 GitHub Pages
- ✅ 程式碼提交到 GitHub

---

## 🧪 測試建議

### 功能測試

1. **月份統計卡片**
   - 驗證 12 個月份卡片正確顯示
   - 檢查勝率百分比計算正確
   - 確認平均漲幅顏色正確（紅/綠）

2. **柱狀圖**
   - 驗證柱狀圖顯示 12 個月份
   - 檢查柱狀圖高度與數值對應
   - 確認顏色根據正負值變化
   - 測試 Tooltip 顯示正確數據

3. **年度表格**
   - 驗證表格顯示最近 10 年數據
   - 檢查年份由新到舊排序
   - 確認數值顏色正確
   - 測試水平滾動功能
   - 驗證年份欄固定（sticky）

### 資料準確性測試

測試不同股票代碼：
- AAPL（蘋果）
- MSFT（微軟）
- GOOGL（谷歌）
- TSLA（特斯拉）
- AMZN（亞馬遜）

驗證項目：
- 勝率計算正確
- 平均漲幅計算正確
- 年度月度漲跌幅正確

### 響應式測試

測試不同螢幕尺寸：
- 行動裝置（< 768px）：2 欄卡片
- 平板（768px - 1024px）：4 欄卡片
- 桌面（1024px - 1280px）：6 欄卡片
- 大螢幕（> 1280px）：12 欄卡片

### 效能測試

- 載入時間：< 2 秒
- API 回應時間：< 1 秒
- 圖表渲染時間：< 500ms

---

## ⚠️ 已知限制

### 資料限制

1. **歷史數據範圍**
   - 目前限制為最近 10 年
   - 部分股票可能沒有完整 10 年數據

2. **月度數據計算**
   - 使用月初開盤價和月底收盤價
   - 不考慮盤中波動

3. **API 限制**
   - FMP API 有請求頻率限制
   - 免費版可能有資料延遲

### UI 限制

1. **表格滾動**
   - 大量數據時可能影響效能
   - 行動裝置上需要水平滾動

2. **圓形進度圖**
   - 使用 SVG 繪製，不支援動畫
   - 固定大小，不隨容器縮放

---

## 🔮 未來改進方向

### 短期改進

1. **時間範圍選擇**
   - 允許使用者選擇 5年/10年/15年/全部
   - 動態更新統計數據

2. **資料匯出**
   - 支援匯出為 CSV 或 Excel
   - 包含所有統計數據

3. **圖表互動**
   - 點擊月份卡片高亮對應柱狀圖
   - 點擊柱狀圖顯示該月詳細數據

### 中期改進

1. **季度分析**
   - 新增季度統計（Q1-Q4）
   - 季度勝率和平均漲幅

2. **比較功能**
   - 同時比較多支股票的季節性
   - 行業平均季節性對比

3. **統計指標**
   - 標準差（波動性）
   - 最大漲幅/最大跌幅
   - 連續上漲/下跌月數

### 長期改進

1. **機器學習預測**
   - 基於歷史季節性預測未來趨勢
   - 異常檢測（偏離歷史模式）

2. **自訂分析**
   - 使用者自訂時間範圍
   - 自訂統計指標

3. **報告生成**
   - 自動生成季節性分析報告
   - PDF 匯出功能

---

## 📚 相關資源

### API 文件
- [FMP Historical Price API](https://site.financialmodelingprep.com/developer/docs#historical-price)

### 技術文件
- [React Query](https://tanstack.com/query/latest)
- [Recharts](https://recharts.org/)
- [Shadcn/ui](https://ui.shadcn.com/)

### 參考資料
- [股票季節性分析方法](https://www.investopedia.com/terms/s/seasonality.asp)
- [月份效應 (Month Effect)](https://www.investopedia.com/terms/m/montheffect.asp)

---

## ✅ 總結

季節性頁籤功能已成功開發並部署，提供投資者分析股票歷史月度表現的工具。主要特點包括：

1. ✅ **真實數據**：使用 FMP API 的歷史價格數據
2. ✅ **完整統計**：勝率、平均漲幅、年度表格
3. ✅ **視覺化**：圓形進度圖、柱狀圖、表格
4. ✅ **響應式設計**：支援各種螢幕尺寸
5. ✅ **效能優化**：React Query 快取、useMemo 優化

**開發狀態**: ✅ 完成  
**部署狀態**: ✅ 已部署  
**文件狀態**: ✅ 完整

---

**建立時間**: 2025-10-27  
**建立者**: Manus AI Agent  
**版本**: 1.0

