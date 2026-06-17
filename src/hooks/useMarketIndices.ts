/**
 * useMarketIndices Hook
 * 用於獲取市場指數數據
 */

import { useQuery } from '@tanstack/react-query';
import { getBatchIndexQuotes, getIndexHistoricalPrices } from '@/services';
import type { StockQuote } from '@/models';

/**
 * 市場指數配置
 */
const MARKET_INDICES = [
  { symbol: '^DJI', name: '道瓊指數' },
  { symbol: '^GSPC', name: '標普500' },
  { symbol: '^IXIC', name: '那斯達克' },
  { symbol: 'SOXX', name: '半導體ETF' },
];

/**
 * 市場指數數據介面
 */
export interface MarketIndexData {
  name: string;
  symbol: string;
  price: string;
  change: number;
  changePercent: number;
  chartData?: number[];
}

/**
 * 將 API 回應轉換為元件所需格式
 */
function transformIndexData(quote: StockQuote, name: string): MarketIndexData {
  return {
    name,
    symbol: quote.symbol,
    price: quote.price.toFixed(2),
    change: quote.change,
    changePercent: quote.changesPercentage,
    chartData: [], // 暫時為空，未來可以整合歷史數據
  };
}

/**
 * 使用市場指數 Hook
 */
export function useMarketIndices() {
  const symbols = MARKET_INDICES.map(index => index.symbol);
  
  return useQuery({
    queryKey: ['market-indices', symbols],
    queryFn: async () => {
      // 並行獲取報價和歷史價格
      const [quotes, ...historicalPrices] = await Promise.all([
        getBatchIndexQuotes(symbols),
        ...symbols.map(symbol => getIndexHistoricalPrices(symbol))
      ]);
      
      // 轉換數據格式
      return quotes.map((quote, index) => {
        const config = MARKET_INDICES[index];
        const indexData = transformIndexData(quote, config.name);
        // 加入歷史價格資料
        indexData.chartData = historicalPrices[index] || [];
        return indexData;
      });
    },
    staleTime: Infinity, // 數據永不過期
    refetchOnWindowFocus: false, // 視窗聚焦時不重新獲取
    refetchOnMount: false, // 組件掛載時不重新獲取（首次除外）
    refetchOnReconnect: false, // 網路重連時不重新獲取
    retry: 3, // 失敗時重試 3 次
  });
}

