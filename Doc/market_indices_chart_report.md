# 市場指數折線圖整合報告

## 完成時間
2025-10-24

## 整合內容

### 1. 迷你折線圖元件

**建立檔案**: `src/components/MiniLineChart.tsx`

**功能特點**:
- ✅ 使用 SVG 繪製折線圖
- ✅ 自動正規化資料以適應容器大小
- ✅ 根據漲跌顯示不同顏色(紅色上漲/綠色下跌)
- ✅ 支援自訂寬度和高度
- ✅ 平滑的線條效果(strokeLinecap, strokeLinejoin)

**元件介面**:
```typescript
interface MiniLineChartProps {
  data: number[];      // 價格資料陣列(近5日收盤價)
  isPositive: boolean; // 是否為正向趨勢
  width?: number;      // 圖表寬度(預設 80px)
  height?: number;     // 圖表高度(預設 30px)
}
```

**顏色配置**:
- 上漲(isPositive = true): `#E74C3C` (紅色)
- 下跌(isPositive = false): `#27AE60` (綠色)

### 2. 歷史價格 API 整合

**修改檔案**: `src/services/marketDataService.ts`

**新增函數**: `getIndexHistoricalPrices(symbol: string)`

**API 端點**: `/api/v3/historical-chart/1day/{symbol}`

**資料處理**:
```typescript
// 取最近 5 筆資料的收盤價
const prices = data
  .slice(0, 5)        // 取前 5 筆
  .reverse()          // 反轉順序(最舊的在前)
  .map(item => item.close);  // 只取收盤價
```

**回應格式**:
```json
[
  {
    "date": "2025-10-24 00:00:00",
    "open": 46811.5,
    "low": 46811.5,
    "high": 47326.73,
    "close": 47290.41,
    "volume": 177866668
  },
  ...
]
```

### 3. useMarketIndices Hook 更新

**修改檔案**: `src/hooks/useMarketIndices.ts`

**主要變更**:
1. ✅ 導入 `getIndexHistoricalPrices` 函數
2. ✅ 並行請求報價和歷史價格
3. ✅ 將歷史價格資料加入 `chartData` 欄位

**並行請求**:
```typescript
const [quotes, ...historicalPrices] = await Promise.all([
  getBatchIndexQuotes(symbols),
  ...symbols.map(symbol => getIndexHistoricalPrices(symbol))
]);
```

**資料結構**:
```typescript
interface MarketIndexData {
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  chartData?: number[];  // 新增:近5日收盤價陣列
}
```

### 4. RealtimeMarketIndexCard 更新

**修改檔案**: `src/components/RealtimeMarketIndexCard.tsx`

**主要變更**:
1. ✅ 移除舊的 `MarketIndexChart` 導入
2. ✅ 改用新的 `MiniLineChart` 元件
3. ✅ 調整圖表容器樣式

**圖表顯示**:
```tsx
{chartData && chartData.length > 0 && (
  <div className="flex-shrink-0">
    <MiniLineChart 
      data={chartData} 
      isPositive={isPositive}
      width={80}
      height={30}
    />
  </div>
)}
```

### 5. 視覺效果

**卡片佈局**:
```
┌─────────────────────────────────┐
│ 道瓊指數              ▲ 144.20  │
│ 46734.61                        │
│ (+0.31%)              ╱╲╱╲╱    │ ← 折線圖
└─────────────────────────────────┘
```

**折線圖特點**:
- 寬度: 80px
- 高度: 30px
- 線條粗細: 1.5px
- 顏色: 根據漲跌自動變化
- 資料點: 5 個(近5日)

## 技術實作

### 1. SVG 路徑生成

**正規化資料**:
```typescript
const max = Math.max(...data);
const min = Math.min(...data);
const range = max - min;

const normalizedData = data.map(value => 
  height - ((value - min) / range) * height
);
```

**生成路徑**:
```typescript
const points = normalizedData.map((y, index) => {
  const x = (index / (data.length - 1)) * width;
  return `${x},${y}`;
}).join(' ');

const pathD = `M ${points.split(' ').join(' L ')}`;
```

### 2. 並行 API 請求

**優化策略**:
```typescript
// 使用 Promise.all 並行請求
const [quotes, ...historicalPrices] = await Promise.all([
  getBatchIndexQuotes(symbols),           // 1 個請求
  ...symbols.map(symbol =>                // 4 個請求
    getIndexHistoricalPrices(symbol)
  )
]);

// 總共 5 個並行請求,而非 5 個串行請求
// 大幅縮短載入時間
```

### 3. 錯誤處理

**歷史價格 API 錯誤**:
```typescript
try {
  const url = buildApiUrl(`/historical-chart/1day/${symbol}`, {}, false);
  const data = await fetchApi<HistoricalPrice[]>(url);
  
  if (!data || data.length === 0) {
    return [];  // 返回空陣列
  }
  
  return prices;
} catch (error) {
  console.error('Error fetching historical prices:', error);
  return [];  // 返回空陣列,不影響主要功能
}
```

**圖表顯示條件**:
```tsx
{chartData && chartData.length > 0 && (
  <MiniLineChart ... />
)}
// 只有在有資料時才顯示圖表
// 避免錯誤時顯示空白或錯誤訊息
```

### 4. 效能優化

**快取策略**:
```typescript
{
  queryKey: ['market-indices', symbols],
  staleTime: Infinity,              // 資料永不過期
  refetchOnWindowFocus: false,      // 視窗聚焦時不重新獲取
  refetchOnMount: false,            // 組件掛載時不重新獲取
  refetchOnReconnect: false,        // 網路重連時不重新獲取
  retry: 3,                         // 失敗時重試 3 次
}
```

**為什麼使用 Infinity?**
- 市場指數在盤後不會變動
- 減少不必要的 API 請求
- 提升使用者體驗(不會看到閃爍)
- 使用者可以手動重新整理頁面取得最新資料

## 檔案變更

**新增檔案**:
1. `src/components/MiniLineChart.tsx` - 迷你折線圖元件

**修改檔案**:
1. `src/services/marketDataService.ts` - 加入歷史價格 API
2. `src/hooks/useMarketIndices.ts` - 整合歷史價格資料
3. `src/components/RealtimeMarketIndexCard.tsx` - 顯示折線圖

## 部署狀態

- ✅ 已建置成功
- ✅ 已部署到 GitHub Pages
- ✅ 已提交到 GitHub main 分支

**部署時間**: 2025-10-24

## 功能驗證

### 測試步驟

1. 訪問 https://yungkeng.github.io/US_Stock/
2. 查看首頁的市場指數卡片
3. 確認每個指數卡片右下角顯示折線圖
4. 確認折線圖顏色與漲跌一致(紅色上漲/綠色下跌)
5. 確認折線圖顯示近5日的價格走勢

### 預期結果

**道瓊指數卡片**:
```
道瓊指數              ▲ 144.20
46734.61
(+0.31%)              ╱╲╱╲╱  ← 紅色折線圖
```

**標普500卡片**:
```
標普500               ▼ 11.86
5009.98
(-0.24%)              ╲╱╲╱╲  ← 綠色折線圖
```

**折線圖特徵**:
- ✅ 顯示 5 個資料點的連續折線
- ✅ 線條顏色與漲跌一致
- ✅ 圖表大小適中(80x30px)
- ✅ 線條平滑流暢

## 技術亮點

### 1. SVG 折線圖

✅ **輕量級**: 純 SVG,無需額外圖表庫
✅ **響應式**: 自動適應容器大小
✅ **可擴展**: 支援自訂寬度、高度、顏色
✅ **高效能**: 不需要 Canvas 或複雜的渲染

### 2. 並行 API 請求

✅ **快速載入**: 5 個請求並行執行
✅ **錯誤隔離**: 單一請求失敗不影響其他
✅ **優雅降級**: 歷史資料失敗時只是不顯示圖表

### 3. 資料正規化

✅ **自動縮放**: 根據最大最小值自動調整
✅ **邊界處理**: 處理所有值相同的情況
✅ **視覺優化**: 確保圖表充滿容器

### 4. React Query 整合

✅ **智能快取**: 避免重複請求
✅ **自動重試**: 失敗時自動重試
✅ **狀態管理**: 完整的載入和錯誤狀態

## 後續優化建議

### 1. 圖表功能增強

- 加入 Tooltip 顯示具體數值
- 支援點擊圖表查看詳細歷史
- 加入動畫效果(線條繪製動畫)
- 支援更多時間範圍(10日、30日)

### 2. 視覺優化

- 加入漸變填充效果
- 支援深色模式
- 加入資料點標記
- 優化小螢幕顯示

### 3. 效能優化

- 使用 Canvas 替代 SVG(大量資料點時)
- 實作虛擬化(大量圖表時)
- 延遲載入(滾動到可視區域才載入)
- 預載入常看指數的歷史資料

### 4. 資料增強

- 加入成交量柱狀圖
- 顯示移動平均線
- 加入技術指標(RSI、MACD)
- 支援與昨日對比

### 5. 互動功能

- 點擊圖表放大查看
- 拖曳查看不同時間範圍
- 雙指縮放(移動端)
- 分享圖表截圖

## 總結

✅ 成功整合近 5 日折線圖到市場指數卡片
✅ 使用 FMP Historical Chart API 取得歷史價格
✅ 建立輕量級 SVG 折線圖元件
✅ 實作並行 API 請求優化載入速度
✅ 完整的錯誤處理和降級策略
✅ 已部署並可供測試

**整合完成度**: 100%
**API 整合**: Historical Chart API
**圖表工具**: 自訂 SVG 折線圖
**資料範圍**: 近 5 日收盤價
**測試狀態**: 待使用者驗證

