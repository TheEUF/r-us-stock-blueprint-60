/**
 * 動能評分計算 Hook（只使用 Quote API）
 * 計算股票的綜合動能評分，確保分數在 10-100 範圍內
 */

import { useQuery } from '@tanstack/react-query';
import { getStockLogoUrl } from '@/utils/logoUtils';

/**
 * 股票報價數據接口
 */
interface StockQuote {
  symbol: string;
  name: string;
  price: number;
  changesPercentage: number;
  change: number;
  volume: number;
  avgVolume: number;
  priceAvg50: number;
  priceAvg200: number;
  yearHigh: number;
  yearLow: number;
}

/**
 * 動能評分結果接口
 */
export interface MomentumScore {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  logo: string;
  totalScore: number;
  priceMomentumScore: number;
  relativeStrengthScore: number;
  volumeMomentumScore: number;
  trendStrengthScore: number;
  breakoutScore: number;
}

/**
 * 標準化數值到 10-100 範圍（確保最低 10 分）
 */
function normalizeToRange(value: number, min: number, max: number): number {
  if (max === min) return 55; // 中等分數
  const normalized = ((value - min) / (max - min)) * 90 + 10; // 映射到 10-100
  return Math.max(10, Math.min(100, normalized));
}

/**
 * 計算價格動能分數（30% 權重）
 * 衡量價格相對於均線的位置
 */
function calculatePriceMomentumScore(
  price: number,
  priceAvg50: number,
  priceAvg200: number
): number {
  if (!price || !priceAvg50 || !priceAvg200) return 55;

  // 相對於 50 日均線的動能（權重 70%）
  const momentum50 = ((price - priceAvg50) / priceAvg50) * 100;

  // 相對於 200 日均線的動能（權重 30%）
  const momentum200 = ((price - priceAvg200) / priceAvg200) * 100;

  // 綜合動能（假設範圍 -20% 到 +40%）
  const avgMomentum = momentum50 * 0.7 + momentum200 * 0.3;

  return normalizeToRange(Math.max(-20, Math.min(40, avgMomentum)), -20, 40);
}

/**
 * 計算相對強度分數（25% 權重）
 * 衡量當日漲跌幅相對於其他股票的表現
 */
function calculateRelativeStrengthScore(
  changePercent: number,
  allChangePercents: number[]
): number {
  if (allChangePercents.length === 0) return 55;

  const minChange = Math.min(...allChangePercents);
  const maxChange = Math.max(...allChangePercents);

  return normalizeToRange(changePercent, minChange, maxChange);
}

/**
 * 計算成交量動能分數（20% 權重）
 * 衡量成交量相對於平均成交量的倍數
 */
function calculateVolumeMomentumScore(volume: number, avgVolume: number): number {
  if (!volume || !avgVolume || avgVolume === 0) return 55;

  // 成交量倍數
  const volumeRatio = volume / avgVolume;

  // 標準化到 0.5-3.0 倍範圍
  return normalizeToRange(Math.max(0.5, Math.min(3.0, volumeRatio)), 0.5, 3.0);
}

/**
 * 計算趨勢強度分數（15% 權重）
 * 衡量短期均線相對於長期均線的位置（黃金交叉/死亡交叉）
 */
function calculateTrendStrengthScore(priceAvg50: number, priceAvg200: number): number {
  if (!priceAvg50 || !priceAvg200) return 55;

  // 短期均線相對於長期均線的偏離度
  const trendStrength = ((priceAvg50 - priceAvg200) / priceAvg200) * 100;

  // 標準化到 -10% 到 +20% 範圍
  return normalizeToRange(Math.max(-10, Math.min(20, trendStrength)), -10, 20);
}

/**
 * 計算突破力道分數（10% 權重）
 * 衡量當前價格相對於 52 週高點的距離
 */
function calculateBreakoutScore(price: number, yearHigh: number): number {
  if (!price || !yearHigh || yearHigh === 0) return 55;

  // 相對於 52 週高點的百分比
  const distanceFromHigh = (price / yearHigh) * 100;

  // 標準化到 70%-100% 範圍（接近高點得高分）
  return normalizeToRange(Math.max(70, Math.min(100, distanceFromHigh)), 70, 100);
}

/**
 * 計算動能綜合評分
 */
function calculateTotalScore(
  priceMomentum: number,
  relativeStrength: number,
  volumeMomentum: number,
  trendStrength: number,
  breakout: number
): number {
  // 加權平均
  const total =
    priceMomentum * 0.3 + // 價格動能 30%
    relativeStrength * 0.25 + // 相對強度 25%
    volumeMomentum * 0.2 + // 成交量動能 20%
    trendStrength * 0.15 + // 趨勢強度 15%
    breakout * 0.1; // 突破力道 10%

  return Math.max(10, Math.min(100, Math.round(total)));
}

/**
 * 獲取多個股票的動能評分並排序（只使用 Quote API）
 */
export async function fetchTopMomentumScores(
  symbols: string[],
  limit: number = 10
): Promise<MomentumScore[]> {
  const apiKey = import.meta.env.VITE_FMP_API_KEY;

  try {
    console.log(`[Momentum] Starting to fetch scores for ${symbols.length} stocks...`);

    // 只需要一次 API 請求獲取所有股票報價
    const quotesRes = await fetch(
      `https://financialmodelingprep.com/api/v3/quote/${symbols.join(',')}?apikey=${apiKey}`
    );
    const quotesData: StockQuote[] = await quotesRes.json();
    console.log(`[Momentum] Fetched quotes for ${quotesData.length} stocks`);

    if (!quotesData || quotesData.length === 0) {
      console.error('[Momentum] No quote data received');
      return [];
    }

    // 提取所有漲跌幅用於相對強度計算
    const allChangePercents = quotesData.map((q) => q.changesPercentage || 0);

    // 計算每支股票的動能評分
    const scores: MomentumScore[] = quotesData.map((quote) => {
      // 計算各維度分數
      const priceMomentumScore = calculatePriceMomentumScore(
        quote.price,
        quote.priceAvg50,
        quote.priceAvg200
      );
      const relativeStrengthScore = calculateRelativeStrengthScore(
        quote.changesPercentage,
        allChangePercents
      );
      const volumeMomentumScore = calculateVolumeMomentumScore(quote.volume, quote.avgVolume);
      const trendStrengthScore = calculateTrendStrengthScore(
        quote.priceAvg50,
        quote.priceAvg200
      );
      const breakoutScore = calculateBreakoutScore(quote.price, quote.yearHigh);

      // 計算綜合評分
      const totalScore = calculateTotalScore(
        priceMomentumScore,
        relativeStrengthScore,
        volumeMomentumScore,
        trendStrengthScore,
        breakoutScore
      );

      console.log(
        `[Momentum] ${quote.symbol}: ${totalScore} (PM:${Math.round(priceMomentumScore)} RS:${Math.round(relativeStrengthScore)} VM:${Math.round(volumeMomentumScore)} TS:${Math.round(trendStrengthScore)} BO:${Math.round(breakoutScore)})`
      );

      return {
        symbol: quote.symbol,
        name: quote.name,
        price: quote.price,
        change: quote.change,
        changePercent: quote.changesPercentage,
        logo: getStockLogoUrl(quote.symbol),
        totalScore,
        priceMomentumScore: Math.round(priceMomentumScore),
        relativeStrengthScore: Math.round(relativeStrengthScore),
        volumeMomentumScore: Math.round(volumeMomentumScore),
        trendStrengthScore: Math.round(trendStrengthScore),
        breakoutScore: Math.round(breakoutScore),
      };
    });

    console.log(`[Momentum] Successfully calculated scores for ${scores.length} stocks`);

    // 排序並返回 Top N
    const sortedScores = scores.sort((a, b) => b.totalScore - a.totalScore);
    return sortedScores.slice(0, limit);
  } catch (error) {
    console.error('[Momentum] Error fetching top momentum scores:', error);
    return [];
  }
}

/**
 * 使用動能評分 Hook
 */
export function useMomentumScores(symbols: string[], limit: number = 10) {
  return useQuery<MomentumScore[], Error>({
    queryKey: ['momentumScores', symbols, limit],
    queryFn: () => fetchTopMomentumScores(symbols, limit),
    staleTime: 1000 * 60 * 60, // 1 小時（動能數據變化較快）
    enabled: symbols.length > 0,
  });
}

