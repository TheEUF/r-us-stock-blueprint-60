/**
 * 分析師排行組件
 * 顯示分析師評分最高的 Top 10 股票
 */

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { useAnalystRatings, AnalystRatings } from '@/hooks/useAnalystRatings';
import { usePriceTarget, PriceTargetConsensus } from '@/hooks/usePriceTarget';

/**
 * 熱門股票池（約 30 支）
 */
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA',
  'BRK.B', 'JPM', 'JNJ', 'V', 'PG', 'UNH', 'MA', 'HD',
  'DIS', 'NFLX', 'PYPL', 'INTC', 'CSCO', 'PFE', 'KO',
  'PEP', 'COST', 'AVGO', 'ADBE', 'CRM', 'ABT', 'TMO'
];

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
}

/**
 * 計算分析師評分
 */
function calculateAnalystScore(
  ratings: AnalystRatings | null,
  priceTarget: PriceTargetConsensus | null,
  currentPrice: number
): number {
  if (!ratings) return 0;

  // 1. 評級共識分數（0-100）
  const total = 
    ratings.analystRatingsStrongBuy +
    ratings.analystRatingsbuy +
    ratings.analystRatingsHold +
    ratings.analystRatingsSell +
    ratings.analystRatingsStrongSell;

  if (total === 0) return 0;

  const ratingScore = (
    ratings.analystRatingsStrongBuy * 100 +
    ratings.analystRatingsbuy * 75 +
    ratings.analystRatingsHold * 50 +
    ratings.analystRatingsSell * 25 +
    ratings.analystRatingsStrongSell * 0
  ) / total;

  // 2. 目標價潛力分數（0-100）
  let upsideScore = 0;
  if (priceTarget && priceTarget.targetConsensus && currentPrice > 0) {
    const upside = ((priceTarget.targetConsensus - currentPrice) / currentPrice) * 100;
    upsideScore = Math.min(Math.max(upside, 0), 100);
  }

  // 3. 綜合評分（評級 70% + 潛力 30%）
  const finalScore = ratingScore * 0.7 + upsideScore * 0.3;

  return Math.round(finalScore);
}

/**
 * 分析師排行主組件
 */
export const AnalystRankings: React.FC = () => {
  const navigate = useNavigate();
  const [rankings, setRankings] = useState<StockScore[]>([]);
  const [loading, setLoading] = useState(true);

  // 獲取所有股票的評分
  useEffect(() => {
    const fetchAllScores = async () => {
      setLoading(true);
      const scores: StockScore[] = [];

      // 並行獲取所有股票數據
      const promises = POPULAR_STOCKS.map(async (symbol) => {
        try {
          // 獲取股價
          const quoteRes = await fetch(
            `https://financialmodelingprep.com/api/v3/quote/${symbol}?apikey=${import.meta.env.VITE_FMP_API_KEY}`
          );
          const quoteData = await quoteRes.json();
          const quote = quoteData[0];

          if (!quote) return null;

          // 獲取分析師評級
          const ratingsRes = await fetch(
            `https://financialmodelingprep.com/api/v3/analyst-stock-recommendations/${symbol}?apikey=${import.meta.env.VITE_FMP_API_KEY}`
          );
          const ratingsData = await ratingsRes.json();
          const ratings = ratingsData[0];

          if (!ratings) return null;

          // 獲取目標價格
          const targetRes = await fetch(
            `https://financialmodelingprep.com/api/v4/price-target-consensus?symbol=${symbol}&apikey=${import.meta.env.VITE_FMP_API_KEY}`
          );
          const targetData = await targetRes.json();
          const priceTarget = targetData[0];

          // 計算評分
          const score = calculateAnalystScore(ratings, priceTarget, quote.price);

          return {
            symbol: quote.symbol,
            name: quote.name,
            price: quote.price,
            change: quote.change,
            changePercent: quote.changesPercentage,
            score,
          };
        } catch (error) {
          console.error(`Error fetching data for ${symbol}:`, error);
          return null;
        }
      });

      const results = await Promise.all(promises);
      const validScores = results.filter((s): s is StockScore => s !== null && s.score > 0);

      // 按評分排序，取 Top 10
      const top10 = validScores.sort((a, b) => b.score - a.score).slice(0, 10);

      setRankings(top10);
      setLoading(false);
    };

    fetchAllScores();
  }, []);

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>分析師排行</CardTitle>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-3">
            {[...Array(10)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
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
        ) : (
          <div className="space-y-2">
            {rankings.map((stock) => (
              <div
                key={stock.symbol}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-accent cursor-pointer transition-colors"
                onClick={() => handleStockClick(stock.symbol)}
              >
                {/* Logo 占位符 */}
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-semibold text-primary">
                    {stock.symbol.substring(0, 2)}
                  </span>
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
                      stock.change >= 0 ? 'text-green-600' : 'text-red-600'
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
        )}
      </CardContent>
    </Card>
  );
};

