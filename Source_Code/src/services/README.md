# Services 使用指南

本目錄包含所有與 FMP API 互動的 Service 層程式碼。

## 目錄結構

```
services/
├── apiConfig.ts              # API 配置與通用請求函數
├── marketDataService.ts      # 市場數據 Service
├── stockDetailService.ts     # 股票詳情 Service
├── financialService.ts       # 財務報表 Service
├── analystService.ts         # 分析師評級 Service
├── index.ts                  # 統一導出
└── README.md                 # 本文件
```

## 使用範例

### 1. 獲取指數報價

```typescript
import { getIndexQuote, getBatchIndexQuotes } from '@/services';

// 獲取單一指數報價
const sp500 = await getIndexQuote('^GSPC');
console.log(sp500.price, sp500.changePercent);

// 批次獲取多個指數報價
const indices = await getBatchIndexQuotes(['^DJI', '^GSPC', '^IXIC', '^SOX']);
```

### 2. 獲取市場活躍股票

```typescript
import { getMostActiveStocks, getGainerStocks, getLoserStocks } from '@/services';

// 獲取成交量最大的股票
const activeStocks = await getMostActiveStocks();

// 獲取漲幅最大的股票
const gainers = await getGainerStocks();

// 獲取跌幅最大的股票
const losers = await getLoserStocks();
```

### 3. 獲取股票詳情

```typescript
import { getStockQuote, getCompanyProfile, getKeyMetrics } from '@/services';

// 獲取股票即時報價
const quote = await getStockQuote('AAPL');

// 獲取公司基本資料
const profile = await getCompanyProfile('AAPL');

// 獲取關鍵財務指標
const metrics = await getKeyMetrics('AAPL', 'quarter', 5);
```

### 4. 獲取歷史價格

```typescript
import { getHistoricalPrice, getIntradayPrice } from '@/services';

// 獲取歷史價格（日線）
const historicalData = await getHistoricalPrice('AAPL', '2024-01-01', '2024-12-31');

// 獲取盤中價格（5分鐘線）
const intradayData = await getIntradayPrice('AAPL', '5min');
```

### 5. 獲取財務報表

```typescript
import { 
  getBalanceSheet, 
  getIncomeStatement, 
  getCashFlowStatement,
  calculateFinancialQoQ 
} from '@/services';

// 獲取資產負債表（季度）
const balanceSheet = await getBalanceSheet('AAPL', 'quarter', 8);

// 獲取損益表（年度）
const incomeStatement = await getIncomeStatement('AAPL', 'annual', 5);

// 獲取現金流量表
const cashFlow = await getCashFlowStatement('AAPL', 'quarter', 8);

// 計算 QoQ 增長率
const balanceSheetWithQoQ = calculateFinancialQoQ(balanceSheet, 'totalAssets');
```

### 6. 獲取分析師評級

```typescript
import { 
  getGradesConsensus, 
  getPriceTargetConsensus,
  calculateRatingDistribution 
} from '@/services';

// 獲取分析師評級共識
const grades = await getGradesConsensus('AAPL');
console.log(grades.consensus); // "Buy"

// 獲取分析師目標價共識
const priceTarget = await getPriceTargetConsensus('AAPL');
console.log(priceTarget.targetConsensus);

// 計算評級分布百分比
const distribution = calculateRatingDistribution(grades);
console.log(distribution.buyPercent);
```

## 在 React 元件中使用

### 使用 TanStack Query

```typescript
import { useQuery } from '@tanstack/react-query';
import { getStockQuote } from '@/services';

function StockQuoteComponent({ symbol }: { symbol: string }) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['stock-quote', symbol],
    queryFn: () => getStockQuote(symbol),
    staleTime: 60000, // 1 分鐘
  });

  if (isLoading) return <div>載入中...</div>;
  if (error) return <div>載入失敗</div>;
  if (!data) return null;

  return (
    <div>
      <h2>{data.name} ({data.symbol})</h2>
      <p>價格: ${data.price}</p>
      <p>漲跌: {data.changePercent}%</p>
    </div>
  );
}
```

### 使用 useEffect

```typescript
import { useEffect, useState } from 'react';
import { getCompanyProfile } from '@/services';
import { CompanyProfile } from '@/models';

function CompanyProfileComponent({ symbol }: { symbol: string }) {
  const [profile, setProfile] = useState<CompanyProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProfile() {
      try {
        setLoading(true);
        const data = await getCompanyProfile(symbol);
        setProfile(data);
      } catch (error) {
        console.error('Failed to fetch profile:', error);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [symbol]);

  if (loading) return <div>載入中...</div>;
  if (!profile) return <div>無資料</div>;

  return (
    <div>
      <h2>{profile.companyName}</h2>
      <p>{profile.description}</p>
      <p>產業: {profile.industry}</p>
      <p>CEO: {profile.ceo}</p>
    </div>
  );
}
```

## 錯誤處理

所有 Service 函數在發生錯誤時都會拋出異常，請務必使用 try-catch 或在 React Query 中處理錯誤：

```typescript
try {
  const data = await getStockQuote('INVALID');
} catch (error) {
  console.error('API 請求失敗:', error);
  // 顯示友善的錯誤訊息給使用者
}
```

## 環境變數設定

在專案根目錄的 `.env` 檔案中設定：

```
VITE_FMP_API_BASE_URL=https://financialmodelingprep.com/api/v3
VITE_FMP_API_KEY=your_api_key_here
```

## 注意事項

1. **API Key 安全性**：絕不可將 API Key 硬編碼在程式碼中，必須使用環境變數。
2. **免費方案限制**：FMP 免費方案每天限制 250 次請求，請注意使用頻率。
3. **快取策略**：建議使用 TanStack Query 的快取機制，避免重複請求相同的數據。
4. **Stable API**：分析師評級相關的 API 使用 `/stable/` 路徑，與其他 API 不同。
5. **數據延遲**：免費方案的即時數據延遲 15 分鐘。

## 相關文件

- [FMP API 官方文檔](https://site.financialmodelingprep.com/developer/docs)
- [FMP API 知識摘要](/doc/FMP_API_Summary.md)
- [API 整合指南](/doc/API_Integration_Guide.md)

