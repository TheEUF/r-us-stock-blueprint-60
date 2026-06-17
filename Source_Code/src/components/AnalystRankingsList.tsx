/**
 * 分析師排行列表組件（純列表，不含 Card 包裝）
 * 用於整合到股票排行標籤系統中
 * 
 * 優化版本：只使用 Quote API，大幅減少 API 請求次數
 * - 股票池: S&P 500 權重前 50 家公司
 * - 顯示: Top 10 股票
 * - 基於市值、P/E、張跌幅、成交量計算綜合評分
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Skeleton } from '@/components/ui/skeleton';
import { useColorMode } from '@/contexts/ColorModeContext';
import { getStockLogoUrl, getFmpLogoUrl } from '@/utils/logoUtils';

/**
 * S&P 500 權重前 50 家公司（2025-11-07 更新）
 * 數據來源: SlickCharts
 */
const POPULAR_STOCKS = [
  // Top 10 (7.46% - 1.77%)
  'NVDA', 'AAPL', 'MSFT', 'AMZN', 'GOOGL',
  'AVGO', 'GOOG', 'META', 'TSLA', 'BRK.B',
  // 11-20 (1.41% - 0.68%)
  'JPM', 'LLY', 'WMT', 'ORCL', 'V',
  'MA', 'XOM', 'NFLX', 'JNJ', 'PLTR',
  // 21-30 (0.68% - 0.48%)
  'COST', 'BAC', 'ABBV', 'AMD', 'HD',
  'PG', 'GE', 'CVX', 'KO', 'UNH',
  // 31-40 (0.48% - 0.39%)
  'IBM', 'CSCO', 'WFC', 'CAT', 'MU',
  'MS', 'AXP', 'GS', 'PM', 'RTX',
  // 41-50 (0.37% - 0.32%)
  'TMUS', 'CRM', 'ABT', 'MCD', 'MRK',
  'TMO', 'APP', 'LRCX', 'DIS', 'LIN'
];

/**
 * Quote API 返回的股票數據
 */
interface QuoteData {
  symbol: string;
  name: string;
  price: number;
  changesPercentage: number;
  change: number;
  dayLow: number;
  dayHigh: number;
  yearHigh: number;
  yearLow: number;
  marketCap: number;
  priceAvg50: number;
  priceAvg200: number;
  volume: number;
  avgVolume: number;
  exchange: string;
  open: number;
  previousClose: number;
  eps: number;
  pe: number;
  earningsAnnouncement: string;
  sharesOutstanding: number;
  timestamp: number;
}

/**
 * 股票評分數據
 */
interface StockScore {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  score: number;
  logo: string;
}

/**
 * 標準化函數：將值標準化到 10-100 範圍
 */
function normalizeToRange(value: number, min: number, max: number): number {
  if (max === min) return 55; // 避免除以零
  const normalized = ((value - min) / (max - min)) * 90 + 10;
  return Math.max(10, Math.min(100, normalized));
}

/**
 * 計算投資評分（基於 Quote API 數據）
 * 
 * 評分維度：
 * 1. 市值規模（30%）- 市值越大，公司越穩健
 * 2. 估值吸引力（30%）- P/E 越低，估值越有吸引力
 * 3. 價格動能（20%）- 漲跌幅越高，動能越強
 * 4. 交易活躍度（20%）- 成交量越大，流動性越好
 */
function calculateInvestmentScore(
  quotes: QuoteData[]
): StockScore[] {
  if (quotes.length === 0) return [];

  // 提取所有指標的最大最小值
  const marketCaps = quotes.map(q => q.marketCap || 0);
  const pes = quotes.filter(q => q.pe && q.pe > 0).map(q => q.pe);
  const changes = quotes.map(q => q.changesPercentage || 0);
  const volumes = quotes.map(q => q.volume || 0);

  const maxMarketCap = Math.max(...marketCaps);
  const minMarketCap = Math.min(...marketCaps);
  const maxPE = Math.max(...pes);
  const minPE = Math.min(...pes);
  const maxChange = Math.max(...changes);
  const minChange = Math.min(...changes);
  const maxVolume = Math.max(...volumes);
  const minVolume = Math.min(...volumes);

  console.log('[Analyst Rankings] Calculating scores for', quotes.length, 'stocks');

  return quotes.map(quote => {
    // 1. 市值規模分數（30% 權重）
    const marketCapScore = normalizeToRange(
      quote.marketCap || 0,
      minMarketCap,
      maxMarketCap
    );

    // 2. 估值吸引力分數（30% 權重，P/E 越低越好，反向評分）
    let valuationScore = 55; // 預設中等分數
    if (quote.pe && quote.pe > 0) {
      const peScore = normalizeToRange(quote.pe, minPE, maxPE);
      valuationScore = 110 - peScore; // 反向：低 P/E = 高分
    }

    // 3. 價格動能分數（20% 權重）
    const momentumScore = normalizeToRange(
      quote.changesPercentage || 0,
      minChange,
      maxChange
    );

    // 4. 交易活躍度分數（20% 權重）
    const liquidityScore = normalizeToRange(
      quote.volume || 0,
      minVolume,
      maxVolume
    );

    // 綜合評分
    const totalScore = 
      marketCapScore * 0.30 +
      valuationScore * 0.30 +
      momentumScore * 0.20 +
      liquidityScore * 0.20;

    const finalScore = Math.round(Math.max(10, Math.min(100, totalScore)));

    console.log(
      `[Analyst Rankings] ${quote.symbol}: ${finalScore} ` +
      `(M:${Math.round(marketCapScore)} V:${Math.round(valuationScore)} ` +
      `Mo:${Math.round(momentumScore)} L:${Math.round(liquidityScore)})`
    );

    return {
      symbol: quote.symbol,
      name: quote.name,
      price: quote.price,
      change: quote.change,
      changePercent: quote.changesPercentage,
      score: finalScore,
      logo: getStockLogoUrl(quote.symbol),
    };
  });
}

/**
 * 獲取股票評分排行
 */
async function fetchAnalystRankings(): Promise<StockScore[]> {
  const symbols = POPULAR_STOCKS.join(',');
  const apiKey = import.meta.env.VITE_FMP_API_KEY;

  console.log('[Analyst Rankings] Fetching quotes for', POPULAR_STOCKS.length, 'stocks...');

  const response = await fetch(
    `https://financialmodelingprep.com/api/v3/quote/${symbols}?apikey=${apiKey}`
  );

  if (!response.ok) {
    throw new Error('Failed to fetch stock quotes');
  }

  const quotes: QuoteData[] = await response.json();
  console.log('[Analyst Rankings] Fetched', quotes.length, 'quotes');

  // 計算評分
  const scores = calculateInvestmentScore(quotes);

  // 按評分排序，取 Top 10
  const top10 = scores
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  console.log('[Analyst Rankings] Top 10 scores calculated from', POPULAR_STOCKS.length, 'stocks');

  return top10;
}

interface AnalystRankingsListProps {
  onStockClick?: (symbol: string) => void;
}

/**
 * 分析師排行列表組件
 */
export const AnalystRankingsList: React.FC<AnalystRankingsListProps> = ({ onStockClick }) => {
  const navigate = useNavigate();
  const { getStockColorClass } = useColorMode();

  // 使用 React Query 獲取數據
  const { data: rankings, isLoading } = useQuery({
    queryKey: ['analystRankings'],
    queryFn: fetchAnalystRankings,
    staleTime: 1000 * 60 * 60, // 1 小時
  });

  const handleStockClick = (symbol: string) => {
    if (onStockClick) {
      onStockClick(symbol);
    } else {
      navigate(`/stock/${symbol}`);
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-24 mb-1" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (!rankings || rankings.length === 0) {
    return (
      <div className="p-6 text-center text-muted-foreground">
        暫無數據
      </div>
    );
  }

  return (
    <div className="space-y-0">
      {rankings.map((stock) => (
        <div
          key={stock.symbol}
          className="flex items-center gap-3 p-3 hover:bg-accent cursor-pointer transition-colors border-b border-border/30 last:border-b-0"
          onClick={() => handleStockClick(stock.symbol)}
        >
          {/* Logo 圖片 */}
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
            <img
              src={stock.logo}
              alt={stock.symbol}
              className="h-full w-full object-contain p-1"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                // 如果本地圖片載入失敗，嘗試使用 FMP API
                if (!target.src.includes('financialmodelingprep.com')) {
                  target.src = getFmpLogoUrl(stock.symbol);
                } else {
                  // 如果 FMP API 也失敗，顯示占位符
                  target.style.display = 'none';
                  const parent = target.parentElement;
                  if (parent) {
                    parent.innerHTML = `<span class="text-sm font-semibold text-primary">${stock.symbol.substring(0, 2)}</span>`;
                  }
                }
              }}
            />
          </div>

          {/* 股票信息 */}
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm">{stock.symbol}</div>
            <div className="text-xs text-muted-foreground truncate">
              {stock.name}
            </div>
          </div>

          {/* 價格和漲跌 */}
          <div className="text-right">
            <div className="font-semibold text-sm">
              ${stock.price.toFixed(2)}
            </div>
            <div
              className={`text-xs ${
                getStockColorClass(stock.change >= 0)
              }`}
            >
              {stock.change >= 0 ? '+' : ''}
              {stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}
              {stock.changePercent.toFixed(2)}%)
            </div>
          </div>

          {/* 評分 */}
          <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">
              {stock.score}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

