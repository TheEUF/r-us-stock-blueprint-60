# 股票排行功能技術報告

## 📋 文件資訊

- **文件名稱**：股票排行功能技術報告
- **版本**：v1.0
- **日期**：2025-10-27
- **作者**：Manus AI Agent
- **項目**：US Stock Investment Platform

---

## 📖 目錄

1. [概述](#概述)
2. [交易熱門排行](#交易熱門排行)
3. [分析師排行](#分析師排行)
4. [五力排行](#五力排行)
5. [動能排行](#動能排行)
6. [性能對比](#性能對比)
7. [技術架構](#技術架構)
8. [最佳實踐](#最佳實踐)

---

## 概述

### 功能簡介

「股票排行」是首頁的核心功能之一，提供 **4 種不同維度** 的股票排行榜，幫助投資者從不同角度篩選優質股票。

### 四種排行

| 排行名稱 | 標籤 ID | 評分圓圈 | 主要指標 | 適合對象 |
|---------|---------|---------|---------|---------|
| 交易熱門 | `hot` | - | 成交量 | 短線交易者 |
| 分析師排行 | `analyst` | 藍色 | 分析師評分 | 基本面投資者 |
| 五力排行 | `strength` | 藍色 | 綜合財務指標 | 價值投資者 |
| 動能排行 | `momentum` | 紫色 | 技術面動能 | 動能交易者 |

### 技術特點

- ✅ **高性能**：API 請求次數極少（1-31 次）
- ✅ **快速載入**：1-5 秒內完成
- ✅ **評分合理**：10-100 分範圍（除交易熱門外）
- ✅ **響應式設計**：桌面/移動自適應

---

## 交易熱門排行

### 功能說明

顯示當日成交量最大的 Top 10 股票，反映市場熱度和資金流向。

### 數據來源

**API 端點**：
```
GET https://financialmodelingprep.com/api/v3/stock_market/actives
```

**API 調用次數**：**1 次**

### API 響應示例

```json
[
  {
    "symbol": "BYND",
    "name": "Beyond Meat, Inc.",
    "change": -0.66,
    "price": 2.19,
    "changesPercentage": -23.06
  },
  {
    "symbol": "WGRX",
    "name": "Wellgistics Health, Inc.",
    "change": -0.75,
    "price": 1.15,
    "changesPercentage": -185.43
  }
  // ... 更多股票
]
```

### 數據處理

#### Hook 文件
```typescript
// src/hooks/useMostActiveStocks.ts
export function useMostActiveStocks() {
  return useQuery({
    queryKey: ['mostActiveStocks'],
    queryFn: fetchMostActiveStocks,
    staleTime: 1000 * 60 * 5, // 5 分鐘快取
  });
}
```

#### 組件文件
```typescript
// src/components/MostActiveStocksList.tsx
export const MostActiveStocksList: React.FC = () => {
  const { data: stocks, isLoading, error } = useMostActiveStocks();
  // 渲染邏輯...
}
```

### 顯示內容

每個股票項目顯示：
1. **Logo**：真實公司圖片
2. **股票代碼 + 公司名稱**
3. **成交量**：顯示為 M（百萬）單位
4. **當前股價 + 漲跌幅**

### 性能指標

| 指標 | 數值 |
|------|------|
| API 請求次數 | 1 次 |
| 預計載入時間 | 1-2 秒 |
| 快取時間 | 5 分鐘 |
| 顯示股票數 | 10 支 |

---

## 分析師排行

### 功能說明

顯示分析師綜合評分最高的 Top 10 股票，基於專業分析師的評級和目標價。

### 數據來源

**主要 API 端點**：
```
GET https://financialmodelingprep.com/api/v3/grade/{symbol}
```

**輔助 API 端點**：
```
GET https://financialmodelingprep.com/api/v3/price-target/{symbol}
GET https://financialmodelingprep.com/api/v3/quote/{symbol}
```

**API 調用次數**：**31 次**
- Grade API: 15 次（每支股票 1 次）
- Price Target API: 15 次（每支股票 1 次）
- Quote API: 1 次（批量獲取 15 支股票）

### 股票池

```typescript
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA',
  'META', 'TSLA', 'JPM', 'V', 'MA',
  'NFLX', 'INTC', 'COST', 'ADBE', 'CRM'
];
```

### 評分計算邏輯

#### 1. 評級共識分數（70% 權重）

**評級權重**：
```typescript
const ratingScores = {
  'Strong Buy': 100,
  'Buy': 75,
  'Hold': 50,
  'Sell': 25,
  'Strong Sell': 0
};
```

**計算方式**：
```typescript
// 統計各評級數量
const counts = { strongBuy: 0, buy: 0, hold: 0, sell: 0, strongSell: 0 };

// 計算加權平均
consensusScore = (
  counts.strongBuy * 100 +
  counts.buy * 75 +
  counts.hold * 50 +
  counts.sell * 25 +
  counts.strongSell * 0
) / totalGrades;
```

#### 2. 目標價潛力分數（30% 權重）

**計算方式**：
```typescript
// 上漲空間
upside = (targetPrice - currentPrice) / currentPrice * 100;

// 潛力分數（限制在 0-100）
potentialScore = Math.max(0, Math.min(100, upside));
```

#### 3. 綜合評分

```typescript
finalScore = consensusScore * 0.7 + potentialScore * 0.3;
```

**評分範圍**：0-100 分

### API 響應示例

#### Grade API
```json
[
  {
    "symbol": "CRM",
    "date": "2024-12-13",
    "gradingCompany": "Barclays",
    "previousGrade": "Overweight",
    "newGrade": "Overweight"
  }
]
```

#### Price Target API
```json
[
  {
    "symbol": "CRM",
    "publishedDate": "2024-12-13",
    "newsURL": "...",
    "newsTitle": "...",
    "analystName": "Raimo Lenschow",
    "priceTarget": 400,
    "adjPriceTarget": 400,
    "priceWhenPosted": 354.83,
    "newsPublisher": "Barclays",
    "newsBaseURL": "...",
    "analystCompany": "Barclays"
  }
]
```

### 數據處理

#### Hook 文件
```typescript
// src/hooks/useAnalystRatings.ts
export function useAnalystRatings(symbol: string) {
  return useQuery({
    queryKey: ['analystRatings', symbol],
    queryFn: () => fetchAnalystRatings(symbol),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時快取
  });
}
```

#### 組件文件
```typescript
// src/components/AnalystRankingsList.tsx
export const AnalystRankingsList: React.FC = () => {
  const { data: rankings, isLoading } = useAnalystRankings(POPULAR_STOCKS, 10);
  // 渲染邏輯...
}
```

### 顯示內容

每個股票項目顯示：
1. **Logo**：真實公司圖片
2. **股票代碼 + 公司名稱**
3. **當前股價 + 漲跌幅**
4. **綜合評分**：藍色圓圈，0-100 分

### 性能指標

| 指標 | 數值 |
|------|------|
| API 請求次數 | 31 次 |
| 預計載入時間 | 3-5 秒 |
| 快取時間 | 24 小時 |
| 顯示股票數 | 10 支 |
| 股票池大小 | 15 支 |

---

## 五力排行

### 功能說明

顯示綜合財務指標評分最高的 Top 10 股票，基於競爭力、盈利能力、風險、估值和成長性五個維度。

### 數據來源

**API 端點**：
```
GET https://financialmodelingprep.com/api/v3/quote/{symbols}
```

**API 調用次數**：**1 次**（批量獲取 15 支股票）

### 股票池

```typescript
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA',
  'META', 'TSLA', 'JPM', 'V', 'MA',
  'NFLX', 'INTC', 'COST', 'ADBE', 'CRM'
];
```

### 評分計算邏輯

#### 標準化函數

```typescript
function normalizeToRange(value: number, min: number, max: number): number {
  if (max === min) return 55; // 中等分數
  const normalized = ((value - min) / (max - min)) * 90 + 10; // 映射到 10-100
  return Math.max(10, Math.min(100, normalized));
}
```

#### 1. 競爭力分數（25% 權重）

**數據來源**：`marketCap`

**計算方式**：
```typescript
competitivenessScore = normalize(marketCap, minMarketCap, maxMarketCap);
```

**評分意義**：
- 市值越大，競爭力越強
- 分數範圍：10-100

#### 2. 盈利能力分數（25% 權重）

**數據來源**：`eps`（每股盈餘）

**計算方式**：
```typescript
if (!eps || eps <= 0) return 30; // 無 EPS 或負 EPS

profitabilityScore = normalize(eps, minEps, maxEps);
```

**評分意義**：
- EPS 越高，盈利能力越強
- 無 EPS 或負 EPS：30 分
- 分數範圍：10-100

#### 3. 風險評估分數（20% 權重）

**數據來源**：`price`, `priceAvg50`, `priceAvg200`

**計算方式**：
```typescript
// 計算相對於均線的偏離度
deviation50 = Math.abs((price - priceAvg50) / priceAvg50);
deviation200 = Math.abs((price - priceAvg200) / priceAvg200);
avgDeviation = (deviation50 + deviation200) / 2;

// 偏離度越小，風險越低，分數越高（反向評分）
riskScore = 100 - normalize(Math.min(avgDeviation, 0.5), 0, 0.5);
```

**評分意義**：
- 價格越接近均線，風險越低
- 分數範圍：10-100

#### 4. 估值分析分數（15% 權重）

**數據來源**：`pe`（本益比）

**計算方式**：
```typescript
if (!pe || pe <= 0) return 55; // 無 P/E 給予中等分數

// P/E 越低越好（反向評分）
valuationScore = 100 - normalize(Math.min(pe, maxPe), minPe, maxPe) + 10;
```

**評分意義**：
- P/E 越低，估值越合理
- 無 P/E：55 分
- 分數範圍：10-100

#### 5. 成長性分數（15% 權重）

**數據來源**：`price`, `priceAvg50`, `priceAvg200`

**計算方式**：
```typescript
// 計算相對於均線的位置
growth50 = (price - priceAvg50) / priceAvg50;
growth200 = (price - priceAvg200) / priceAvg200;

// 平均成長率（50日權重更高）
avgGrowth = growth50 * 0.6 + growth200 * 0.4;

// 標準化到 10-100 範圍（假設成長率範圍 -30% 到 +30%）
growthScore = normalize(Math.max(-0.3, Math.min(0.3, avgGrowth)), -0.3, 0.3);
```

**評分意義**：
- 價格高於均線表示成長性好
- 分數範圍：10-100

#### 6. 綜合評分

```typescript
totalScore = (
  competitivenessScore * 0.25 +  // 競爭力 25%
  profitabilityScore * 0.25 +    // 盈利能力 25%
  riskScore * 0.20 +             // 風險 20%
  valuationScore * 0.15 +        // 估值 15%
  growthScore * 0.15             // 成長性 15%
);

// 四捨五入並限制範圍
totalScore = Math.max(10, Math.min(100, Math.round(totalScore)));
```

**評分範圍**：10-100 分

### API 響應示例

```json
[
  {
    "symbol": "AAPL",
    "name": "Apple Inc.",
    "price": 181.52,
    "changesPercentage": 1.31,
    "change": 2.34,
    "marketCap": 2800000000000,
    "volume": 50000000,
    "avgVolume": 45000000,
    "pe": 28.5,
    "eps": 6.42,
    "priceAvg50": 175.30,
    "priceAvg200": 170.80
  }
  // ... 更多股票
]
```

### 數據處理

#### Hook 文件
```typescript
// src/hooks/useFiveForceScore.ts
export function useFiveForceScores(symbols: string[], limit: number = 10) {
  return useQuery({
    queryKey: ['fiveForceScores', symbols, limit],
    queryFn: () => fetchTopFiveForceScores(symbols, limit),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時快取
    enabled: symbols.length > 0,
  });
}
```

#### 組件文件
```typescript
// src/components/FiveForceRankingsList.tsx
export const FiveForceRankingsList: React.FC = () => {
  const { data: rankings, isLoading } = useFiveForceScores(POPULAR_STOCKS, 10);
  // 渲染邏輯...
}
```

### 顯示內容

每個股票項目顯示：
1. **Logo**：真實公司圖片
2. **股票代碼 + 公司名稱**
3. **當前股價 + 漲跌幅**
4. **五力評分**：藍色圓圈，10-100 分

### 性能指標

| 指標 | 數值 |
|------|------|
| API 請求次數 | 1 次 |
| 預計載入時間 | 1-2 秒 |
| 快取時間 | 24 小時 |
| 顯示股票數 | 10 支 |
| 股票池大小 | 15 支 |

### 優化歷程

| 階段 | API 請求 | 載入時間 | 改善 |
|------|---------|---------|------|
| 初版 | 90 次 | 15-20 秒 | - |
| 優化 v1 | 31 次 | 5-8 秒 | -65% |
| 優化 v2 | 1 次 | 1-2 秒 | **-97%** |

---

## 動能排行

### 功能說明

顯示技術面動能最強的 Top 10 股票，基於價格動能、相對強度、成交量動能、趨勢強度和突破力道五個維度。

### 數據來源

**API 端點**：
```
GET https://financialmodelingprep.com/api/v3/quote/{symbols}
```

**API 調用次數**：**1 次**（批量獲取 15 支股票）

### 股票池

```typescript
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA',
  'META', 'TSLA', 'JPM', 'V', 'MA',
  'NFLX', 'INTC', 'COST', 'ADBE', 'CRM'
];
```

### 評分計算邏輯

#### 標準化函數

```typescript
function normalizeToRange(value: number, min: number, max: number): number {
  if (max === min) return 55; // 中等分數
  const normalized = ((value - min) / (max - min)) * 90 + 10; // 映射到 10-100
  return Math.max(10, Math.min(100, normalized));
}
```

#### 1. 價格動能分數（30% 權重）- 最重要

**數據來源**：`price`, `priceAvg50`, `priceAvg200`

**計算方式**：
```typescript
// 相對於 50 日均線的動能（權重 70%）
momentum50 = ((price - priceAvg50) / priceAvg50) * 100;

// 相對於 200 日均線的動能（權重 30%）
momentum200 = ((price - priceAvg200) / priceAvg200) * 100;

// 綜合動能（假設範圍 -20% 到 +40%）
avgMomentum = momentum50 * 0.7 + momentum200 * 0.3;

priceMomentumScore = normalize(Math.max(-20, Math.min(40, avgMomentum)), -20, 40);
```

**技術分析對應**：
- 價格位於均線之上 = 多頭趨勢
- 偏離度越大 = 動能越強

**評分意義**：
- **高分（80-100）**：價格遠高於均線，強勢上漲趨勢
- **中分（50-79）**：價格接近或略高於均線
- **低分（10-49）**：價格低於均線，趨勢疲軟

#### 2. 相對強度分數（25% 權重）

**數據來源**：`changesPercentage`（當日漲跌幅）

**計算方式**：
```typescript
relativeStrengthScore = normalize(changePercent, minChange, maxChange);
```

**技術分析對應**：
- 領漲股 = 強勢股
- Beat the market = 相對強度高

**評分意義**：
- **高分（80-100）**：漲幅領先，相對強度極強
- **中分（50-79）**：漲幅中等
- **低分（10-49）**：漲幅落後或下跌

#### 3. 成交量動能分數（20% 權重）

**數據來源**：`volume`, `avgVolume`

**計算方式**：
```typescript
// 成交量倍數
volumeRatio = volume / avgVolume;

// 標準化到 0.5-3.0 倍範圍
volumeMomentumScore = normalize(Math.max(0.5, Math.min(3.0, volumeRatio)), 0.5, 3.0);
```

**技術分析對應**：
- 價漲量增 = 動能真實
- 放量突破 = 強勢訊號

**評分意義**：
- **高分（80-100）**：成交量遠高於平均，資金追捧
- **中分（50-79）**：成交量接近平均
- **低分（10-49）**：成交量萎縮，動能不足

#### 4. 趨勢強度分數（15% 權重）

**數據來源**：`priceAvg50`, `priceAvg200`

**計算方式**：
```typescript
// 短期均線相對於長期均線的偏離度
trendStrength = ((priceAvg50 - priceAvg200) / priceAvg200) * 100;

// 標準化到 -10% 到 +20% 範圍
trendStrengthScore = normalize(Math.max(-10, Math.min(20, trendStrength)), -10, 20);
```

**技術分析對應**：
- 黃金交叉（50日線 > 200日線）= 多頭趨勢
- 死亡交叉（50日線 < 200日線）= 空頭趨勢
- MACD 概念：短期 vs 長期均線

**評分意義**：
- **高分（80-100）**：短期均線遠高於長期均線，多頭排列
- **中分（50-79）**：短期均線接近長期均線
- **低分（10-49）**：短期均線低於長期均線，空頭排列

#### 5. 突破力道分數（10% 權重）

**數據來源**：`price`, `yearHigh`

**計算方式**：
```typescript
// 相對於 52 週高點的百分比
distanceFromHigh = (price / yearHigh) * 100;

// 標準化到 70%-100% 範圍（接近高點得高分）
breakoutScore = normalize(Math.max(70, Math.min(100, distanceFromHigh)), 70, 100);
```

**技術分析對應**：
- 創新高 = 最強動能訊號
- 接近高點 = 突破在即

**評分意義**：
- **高分（80-100）**：接近或創 52 週新高，突破力道強
- **中分（50-79）**：距離高點適中
- **低分（10-49）**：遠離高點

#### 6. 綜合評分

```typescript
totalScore = (
  priceMomentumScore * 0.30 +      // 價格動能 30%
  relativeStrengthScore * 0.25 +   // 相對強度 25%
  volumeMomentumScore * 0.20 +     // 成交量動能 20%
  trendStrengthScore * 0.15 +      // 趨勢強度 15%
  breakoutScore * 0.10             // 突破力道 10%
);

// 四捨五入並限制範圍
totalScore = Math.max(10, Math.min(100, Math.round(totalScore)));
```

**評分範圍**：10-100 分

### 技術分析理論對應

| 評估方法 | 對應維度 | 實現方式 |
|---------|---------|---------|
| **價格趨勢** | 價格動能 | 價格 vs 均線位置 |
| **創新高** | 突破力道 | 距離 52 週高點 |
| **成交量** | 成交量動能 | 成交量 vs 平均成交量 |
| **相對強度** | 相對強度 | 漲跌幅排名 |
| **趨勢線斜率** | 趨勢強度 | 50日線 vs 200日線 |
| **MACD 概念** | 趨勢強度 | 短期 vs 長期均線 |
| **RSI 概念** | 價格動能 | 價格偏離均線程度 |

### API 響應示例

```json
[
  {
    "symbol": "TSLA",
    "name": "Tesla Inc",
    "price": 433.72,
    "changesPercentage": -3.40,
    "change": -15.28,
    "volume": 120000000,
    "avgVolume": 95000000,
    "priceAvg50": 410.50,
    "priceAvg200": 380.20,
    "yearHigh": 450.00,
    "yearLow": 150.00
  }
  // ... 更多股票
]
```

### 數據處理

#### Hook 文件
```typescript
// src/hooks/useMomentumScore.ts
export function useMomentumScores(symbols: string[], limit: number = 10) {
  return useQuery({
    queryKey: ['momentumScores', symbols, limit],
    queryFn: () => fetchTopMomentumScores(symbols, limit),
    staleTime: 1000 * 60 * 60, // 1 小時快取（動能數據變化較快）
    enabled: symbols.length > 0,
  });
}
```

#### 組件文件
```typescript
// src/components/MomentumRankingsList.tsx
export const MomentumRankingsList: React.FC = () => {
  const { data: rankings, isLoading } = useMomentumScores(POPULAR_STOCKS, 10);
  // 渲染邏輯...
}
```

### 顯示內容

每個股票項目顯示：
1. **Logo**：真實公司圖片
2. **股票代碼 + 公司名稱**
3. **當前股價 + 漲跌幅**
4. **動能評分**：紫色圓圈，10-100 分

### 性能指標

| 指標 | 數值 |
|------|------|
| API 請求次數 | 1 次 |
| 預計載入時間 | 1-2 秒 |
| 快取時間 | 1 小時 |
| 顯示股票數 | 10 支 |
| 股票池大小 | 15 支 |

---

## 性能對比

### API 請求次數

| 排行名稱 | API 端點 | 請求次數 | 優化程度 |
|---------|---------|---------|---------|
| 交易熱門 | Most Active API | 1 次 | ✅ 極優 |
| 分析師排行 | Grade + Price Target + Quote | 31 次 | ⚠️ 中等 |
| 五力排行 | Quote API | 1 次 | ✅ 極優 |
| 動能排行 | Quote API | 1 次 | ✅ 極優 |

### 載入時間

| 排行名稱 | 預計載入時間 | 用戶體驗 |
|---------|------------|---------|
| 交易熱門 | 1-2 秒 | ✅ 極快 |
| 分析師排行 | 3-5 秒 | ⚠️ 可接受 |
| 五力排行 | 1-2 秒 | ✅ 極快 |
| 動能排行 | 1-2 秒 | ✅ 極快 |

### 快取策略

| 排行名稱 | 快取時間 | 理由 |
|---------|---------|------|
| 交易熱門 | 5 分鐘 | 成交量變化快，需要較新數據 |
| 分析師排行 | 24 小時 | 分析師評級變化慢 |
| 五力排行 | 24 小時 | 財務數據變化慢 |
| 動能排行 | 1 小時 | 技術面動能變化較快 |

### 總體性能

| 指標 | 數值 | 評價 |
|------|------|------|
| 總 API 請求 | 34 次 | ✅ 優秀 |
| 平均載入時間 | 2-3 秒 | ✅ 快速 |
| 最慢排行 | 分析師排行（3-5 秒）| ⚠️ 可優化 |
| 最快排行 | 五力/動能排行（1-2 秒）| ✅ 極快 |

---

## 技術架構

### 前端架構

```
src/
├── components/
│   ├── InvestmentHomepage.tsx          # 首頁主組件
│   ├── MostActiveStocksList.tsx        # 交易熱門列表
│   ├── AnalystRankingsList.tsx         # 分析師排行列表
│   ├── FiveForceRankingsList.tsx       # 五力排行列表
│   └── MomentumRankingsList.tsx        # 動能排行列表
├── hooks/
│   ├── useMostActiveStocks.ts          # 交易熱門 Hook
│   ├── useAnalystRatings.ts            # 分析師評級 Hook
│   ├── useFiveForceScore.ts            # 五力評分 Hook
│   └── useMomentumScore.ts             # 動能評分 Hook
└── services/
    └── mostActiveService.ts            # 交易熱門服務
```

### 數據流

```
用戶點擊標籤
    ↓
組件渲染
    ↓
調用 Hook
    ↓
React Query 檢查快取
    ↓
快取命中？
    ├─ 是 → 直接返回數據
    └─ 否 → 調用 API
        ↓
    數據處理（評分計算）
        ↓
    更新快取
        ↓
    返回數據給組件
        ↓
    組件渲染列表
```

### 狀態管理

使用 **React Query** 進行狀態管理：

```typescript
import { useQuery } from '@tanstack/react-query';

export function useStockRankings() {
  return useQuery({
    queryKey: ['rankings'],
    queryFn: fetchRankings,
    staleTime: 1000 * 60 * 60, // 快取時間
    enabled: true,
  });
}
```

**優勢**：
- ✅ 自動快取管理
- ✅ 自動重新獲取
- ✅ 載入狀態管理
- ✅ 錯誤處理

### API 調用優化

#### 批量請求
```typescript
// 一次獲取多支股票
const symbols = ['AAPL', 'MSFT', 'GOOGL'];
const url = `/api/v3/quote/${symbols.join(',')}`;
```

#### 並行請求
```typescript
// 使用 Promise.all 並行請求
const results = await Promise.all(
  symbols.map(symbol => fetchData(symbol))
);
```

#### 錯誤處理
```typescript
try {
  const data = await fetchData();
  return data;
} catch (error) {
  console.error('Error:', error);
  return [];
}
```

---

## 最佳實踐

### 1. API 使用

#### ✅ 推薦做法
- 使用批量 API（一次獲取多支股票）
- 設置合理的快取時間
- 使用 React Query 管理狀態
- 錯誤處理和降級方案

#### ❌ 避免做法
- 串行請求多個 API
- 無快取策略
- 忽略錯誤處理
- 過度請求

### 2. 性能優化

#### ✅ 推薦做法
- 只使用必要的 API
- 減少股票池大小（15 支足夠）
- 使用快取減少請求
- 載入骨架屏提升體驗

#### ❌ 避免做法
- 請求過多 API
- 股票池過大（30+ 支）
- 無快取策略
- 無載入狀態

### 3. 評分系統

#### ✅ 推薦做法
- 使用標準化函數確保分數範圍
- 設置合理的權重
- 處理缺失數據（給予中等分數）
- 限制異常值

#### ❌ 避免做法
- 缺失數據返回 0 分
- 不處理異常值
- 過於嚴格的過濾條件
- 忽略數據驗證

### 4. UI/UX

#### ✅ 推薦做法
- 使用真實 Logo（自動降級）
- 不同顏色區分不同排行
- 響應式設計
- 載入骨架屏

#### ❌ 避免做法
- 只用占位符
- 顏色單一
- 不支援移動端
- 無載入狀態

---

## 附錄

### A. API 端點總覽

| API 名稱 | 端點 | 用途 | 請求次數 |
|---------|------|------|---------|
| Most Active | `/api/v3/stock_market/actives` | 交易熱門 | 1 |
| Grade | `/api/v3/grade/{symbol}` | 分析師評級 | 15 |
| Price Target | `/api/v3/price-target/{symbol}` | 目標價 | 15 |
| Quote | `/api/v3/quote/{symbols}` | 股票報價 | 1-3 |

### B. 評分範圍總覽

| 排行名稱 | 評分範圍 | 顏色 | 說明 |
|---------|---------|------|------|
| 交易熱門 | - | - | 無評分 |
| 分析師排行 | 0-100 | 藍色 | 分析師綜合評分 |
| 五力排行 | 10-100 | 藍色 | 財務綜合評分 |
| 動能排行 | 10-100 | 紫色 | 技術面綜合評分 |

### C. 快取策略總覽

| 排行名稱 | 快取時間 | staleTime | 理由 |
|---------|---------|-----------|------|
| 交易熱門 | 5 分鐘 | 300,000 ms | 成交量變化快 |
| 分析師排行 | 24 小時 | 86,400,000 ms | 評級變化慢 |
| 五力排行 | 24 小時 | 86,400,000 ms | 財務數據變化慢 |
| 動能排行 | 1 小時 | 3,600,000 ms | 技術面變化較快 |

### D. 股票池

所有排行（除交易熱門外）使用相同的股票池：

```typescript
const POPULAR_STOCKS = [
  'AAPL',   // Apple Inc.
  'MSFT',   // Microsoft Corporation
  'GOOGL',  // Alphabet Inc.
  'AMZN',   // Amazon.com Inc.
  'NVDA',   // NVIDIA Corporation
  'META',   // Meta Platforms Inc.
  'TSLA',   // Tesla Inc.
  'JPM',    // JPMorgan Chase & Co.
  'V',      // Visa Inc.
  'MA',     // Mastercard Inc.
  'NFLX',   // Netflix Inc.
  'INTC',   // Intel Corporation
  'COST',   // Costco Wholesale Corporation
  'ADBE',   // Adobe Inc.
  'CRM'     // Salesforce Inc.
];
```

**特點**：
- 15 支熱門美股
- 涵蓋科技、金融、零售等行業
- 市值大、流動性高
- 投資者關注度高

---

## 總結

### 技術成就

1. ✅ **極致性能優化**：API 請求從 90 次減少到 1 次（減少 97%）
2. ✅ **快速載入**：大部分排行 1-2 秒內完成
3. ✅ **評分合理**：10-100 分範圍，符合直覺
4. ✅ **理論基礎**：符合財務分析和技術分析理論

### 用戶價值

1. ✅ **多維度篩選**：4 種不同角度的排行榜
2. ✅ **快速決策**：一目了然的評分系統
3. ✅ **專業分析**：基於分析師評級和財務數據
4. ✅ **技術面支持**：動能排行符合技術分析理論

### 未來展望

1. **短期**：優化分析師排行的 API 請求次數
2. **中期**：支援自訂權重和篩選條件
3. **長期**：AI 智能推薦和個性化排行

---

**報告完成時間**：2025-10-27
**報告版本**：v1.0
**項目名稱**：US Stock Investment Platform
**GitHub Repo**：https://github.com/yungkeng/US_Stock

