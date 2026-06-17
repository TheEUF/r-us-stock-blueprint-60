# 分析師排行功能開發文件

## 📋 功能概述

**分析師排行**功能顯示根據分析師評級和目標價格計算出的綜合評分最高的 Top 10 股票，幫助投資者快速識別分析師最看好的股票。

---

## 🎯 功能需求

### 核心功能
1. 從熱門股票池中計算每支股票的分析師評分
2. 按評分由高到低排序
3. 顯示 Top 10 股票
4. 展示股票代碼、名稱、價格、漲跌幅和評分

### UI 需求
- 桌面版：顯示在首頁市場指數下方
- 移動版：顯示在快訊下方
- 每個項目包含：Logo、股票信息、價格漲跌、評分（藍色圓圈）

---

## 📊 評分計算邏輯

### 數據來源

#### 1. 分析師評級 API
```
GET /api/v3/analyst-stock-recommendations/{symbol}
```

**返回數據示例**（AAPL, 2025-10-01）:
```json
{
  "symbol": "AAPL",
  "date": "2025-10-01",
  "analystRatingsStrongBuy": 6,
  "analystRatingsbuy": 24,
  "analystRatingsHold": 15,
  "analystRatingsSell": 2,
  "analystRatingsStrongSell": 3
}
```

#### 2. 目標價格共識 API
```
GET /api/v4/price-target-consensus?symbol={symbol}
```

**返回數據示例**（AAPL）:
```json
{
  "symbol": "AAPL",
  "targetHigh": 315,
  "targetLow": 173,
  "targetConsensus": 260.34,
  "targetMedian": 279
}
```

### 評分公式

#### 1. 評級共識分數（0-100 分）
```typescript
const total = strongBuy + buy + hold + sell + strongSell;

const ratingScore = (
  strongBuy × 100 +
  buy × 75 +
  hold × 50 +
  sell × 25 +
  strongSell × 0
) / total;
```

**權重說明**:
- Strong Buy: 100 分（最高評級）
- Buy: 75 分
- Hold: 50 分（中性）
- Sell: 25 分
- Strong Sell: 0 分（最低評級）

#### 2. 目標價潛力分數（0-100 分）
```typescript
const upside = (targetConsensus - currentPrice) / currentPrice × 100;
const upsideScore = Math.min(Math.max(upside, 0), 100);
```

**說明**:
- 計算目標價相對當前價的上漲空間
- 限制在 0-100 分範圍內
- 負值（下跌空間）視為 0 分

#### 3. 綜合評分（0-100 分）
```typescript
const finalScore = ratingScore × 0.7 + upsideScore × 0.3;
```

**權重分配**:
- 評級共識: 70%（主要權重）
- 目標價潛力: 30%（輔助權重）

### 評分示例

**AAPL 評分計算**（假設當前股價 $230）:

1. **評級共識分數**:
   ```
   總評級數 = 6 + 24 + 15 + 2 + 3 = 50
   
   評級分數 = (6×100 + 24×75 + 15×50 + 2×25 + 3×0) / 50
            = (600 + 1800 + 750 + 50 + 0) / 50
            = 3200 / 50
            = 64 分
   ```

2. **目標價潛力分數**:
   ```
   上漲空間 = ($260.34 - $230) / $230 × 100
            = $30.34 / $230 × 100
            = 13.19%
   
   潛力分數 = 13.19 分（已限制在 0-100）
   ```

3. **綜合評分**:
   ```
   最終評分 = 64 × 0.7 + 13.19 × 0.3
            = 44.8 + 3.96
            = 48.76 ≈ 49 分
   ```

---

## 🏗️ 技術實現

### 文件結構

```
src/
├── hooks/
│   ├── useAnalystRatings.ts       # 分析師評級 Hook
│   └── usePriceTarget.ts          # 目標價格共識 Hook
└── components/
    └── AnalystRankings.tsx        # 分析師排行組件
```

### 1. useAnalystRatings Hook

**功能**: 獲取股票的分析師評級數據

**特性**:
- 使用 React Query 進行數據管理
- 24 小時快取時間
- 自動返回最新月份的評級

**代碼**:
```typescript
export function useAnalystRatings(symbol: string) {
  return useQuery({
    queryKey: ['analystRatings', symbol],
    queryFn: () => fetchAnalystRatings(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: !!symbol,
  });
}
```

### 2. usePriceTarget Hook

**功能**: 獲取分析師目標價格共識

**特性**:
- 使用 React Query 進行數據管理
- 24 小時快取時間
- 返回目標價格的高/低/共識/中位數

**代碼**:
```typescript
export function usePriceTarget(symbol: string) {
  return useQuery({
    queryKey: ['priceTarget', symbol],
    queryFn: () => fetchPriceTarget(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: !!symbol,
  });
}
```

### 3. AnalystRankings 組件

**功能**: 顯示分析師評分 Top 10 股票

**特性**:
- 並行獲取 30 支熱門股票的數據
- 計算綜合評分
- 按評分排序取 Top 10
- 響應式設計（桌面/移動）
- 點擊跳轉到股票詳情頁

**股票池**:
```typescript
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA',
  'BRK.B', 'JPM', 'JNJ', 'V', 'PG', 'UNH', 'MA', 'HD',
  'DIS', 'NFLX', 'PYPL', 'INTC', 'CSCO', 'PFE', 'KO',
  'PEP', 'COST', 'AVGO', 'ADBE', 'CRM', 'ABT', 'TMO'
];
```

### 4. 數據流程

```
1. 組件掛載
   ↓
2. 並行獲取 30 支股票數據
   - 股價 (Quote API)
   - 分析師評級 (Analyst Ratings API)
   - 目標價格 (Price Target API)
   ↓
3. 計算每支股票的綜合評分
   ↓
4. 按評分排序
   ↓
5. 取 Top 10
   ↓
6. 渲染 UI
```

---

## 🎨 UI 設計

### 組件結構

```tsx
<Card>
  <CardHeader>
    <CardTitle>分析師排行</CardTitle>
  </CardHeader>
  <CardContent>
    {rankings.map(stock => (
      <div className="flex items-center gap-3">
        {/* Logo */}
        <div className="h-10 w-10 rounded-full bg-primary/10">
          {stock.symbol.substring(0, 2)}
        </div>
        
        {/* 股票信息 */}
        <div className="flex-1">
          <div>{stock.symbol}</div>
          <div>{stock.name}</div>
        </div>
        
        {/* 價格漲跌 */}
        <div>
          <div>${stock.price}</div>
          <div>{stock.change} ({stock.changePercent}%)</div>
        </div>
        
        {/* 評分 */}
        <div className="h-12 w-12 rounded-full bg-blue-500">
          {stock.score}
        </div>
      </div>
    ))}
  </CardContent>
</Card>
```

### 樣式特點

1. **Logo 占位符**: 圓形背景，顯示股票代碼前兩個字母
2. **價格顏色**: 紅色（上漲）、綠色（下跌）
3. **評分圓圈**: 藍色背景，白色大字體
4. **懸停效果**: 背景變色，鼠標指針變手型
5. **響應式**: 移動版和桌面版自適應

---

## 📈 性能優化

### 1. 並行請求
使用 `Promise.all()` 並行獲取所有股票數據，減少總等待時間。

### 2. 數據快取
- React Query 自動快取 24 小時
- 避免重複請求相同數據

### 3. 錯誤處理
- 單個股票失敗不影響其他股票
- 過濾掉無效數據
- 確保至少有有效評分的股票才顯示

### 4. 載入狀態
- 顯示骨架屏（Skeleton）
- 提升用戶體驗

---

## 🧪 測試建議

### 功能測試
1. ✅ 驗證評分計算正確性
2. ✅ 驗證排序邏輯（由高到低）
3. ✅ 驗證 Top 10 篩選
4. ✅ 驗證點擊跳轉功能

### 數據測試
1. ✅ 測試不同股票的評分
2. ✅ 測試缺少目標價格的情況
3. ✅ 測試缺少評級數據的情況
4. ✅ 測試 API 錯誤處理

### UI 測試
1. ✅ 桌面版顯示正確
2. ✅ 移動版顯示正確
3. ✅ 載入狀態顯示正確
4. ✅ 懸停效果正常

---

## 🔮 未來改進方向

### 短期
- [ ] 添加更新時間顯示
- [ ] 添加刷新按鈕
- [ ] 優化載入速度

### 中期
- [ ] 支援自訂股票池
- [ ] 支援不同時間範圍（1個月/3個月/6個月）
- [ ] 添加評分變化趨勢

### 長期
- [ ] 支援多種評分算法
- [ ] 添加分析師詳細信息
- [ ] 支援評分歷史追蹤

---

## 📝 總結

分析師排行功能成功實現了以下目標：

1. ✅ **數據整合**: 結合分析師評級和目標價格
2. ✅ **智能評分**: 70% 評級 + 30% 潛力的綜合算法
3. ✅ **直觀展示**: Top 10 排行榜，一目了然
4. ✅ **響應式設計**: 支援桌面和移動設備
5. ✅ **性能優化**: 並行請求，快取管理

這個功能為投資者提供了快速識別分析師最看好股票的工具，有助於投資決策。

---

**開發時間**: 2025-10-27  
**開發者**: Manus AI  
**版本**: 1.0.0

