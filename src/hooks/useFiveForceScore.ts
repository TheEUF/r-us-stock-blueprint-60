/**
 * 五力評分計算 Hook（優化版：只使用 Quote API）
 * 計算股票的綜合五力評分，確保分數在 10-100 範圍內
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
  marketCap: number;
  volume: number;
  avgVolume: number;
  pe: number | null;
  eps: number | null;
  priceAvg50: number;
  priceAvg200: number;
}

/**
 * 五力評分結果接口
 */
export interface FiveForceScore {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  logo: string;
  totalScore: number;
  competitivenessScore: number;
  profitabilityScore: number;
  riskScore: number;
  valuationScore: number;
  growthScore: number;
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
 * 計算競爭力分數（基於市值）
 * 市值越大，競爭力越強
 */
function calculateCompetitivenessScore(marketCap: number, maxMarketCap: number, minMarketCap: number): number {
  if (!marketCap || marketCap <= 0) return 10;
  return normalizeToRange(marketCap, minMarketCap, maxMarketCap);
}

/**
 * 計算盈利能力分數（基於 EPS）
 * EPS 越高，盈利能力越強
 */
function calculateProfitabilityScore(eps: number | null, allEps: number[]): number {
  if (!eps || eps <= 0) return 30; // 無 EPS 或負 EPS 給予較低分數
  
  const validEps = allEps.filter(e => e > 0);
  if (validEps.length === 0) return 55;
  
  const minEps = Math.min(...validEps);
  const maxEps = Math.max(...validEps);
  
  return normalizeToRange(eps, minEps, maxEps);
}

/**
 * 計算風險評估分數（基於價格波動性）
 * 波動越小，風險越低，分數越高
 */
function calculateRiskScore(price: number, priceAvg50: number, priceAvg200: number): number {
  if (!price || !priceAvg50 || !priceAvg200) return 55;
  
  // 計算相對於 50 日和 200 日均線的偏離度
  const deviation50 = Math.abs((price - priceAvg50) / priceAvg50);
  const deviation200 = Math.abs((price - priceAvg200) / priceAvg200);
  const avgDeviation = (deviation50 + deviation200) / 2;
  
  // 偏離度越小，風險越低，分數越高（反向評分）
  // 假設偏離度範圍 0-0.5 (0-50%)
  const riskScore = 100 - normalizeToRange(Math.min(avgDeviation, 0.5), 0, 0.5);
  return Math.max(10, Math.min(100, riskScore));
}

/**
 * 計算估值分數（基於 P/E）
 * P/E 越低，估值越合理，分數越高
 */
function calculateValuationScore(pe: number | null, allPe: number[]): number {
  if (!pe || pe <= 0) return 55; // 無 P/E 給予中等分數
  
  const validPe = allPe.filter(p => p > 0 && p < 200); // 過濾異常值
  if (validPe.length === 0) return 55;
  
  const minPe = Math.min(...validPe);
  const maxPe = Math.max(...validPe);
  
  // P/E 越低越好（反向評分）
  const score = 100 - normalizeToRange(Math.min(pe, maxPe), minPe, maxPe);
  return Math.max(10, Math.min(100, score + 10)); // 加 10 確保不會太低
}

/**
 * 計算成長性分數（基於價格趨勢）
 * 價格高於均線表示成長性好
 */
function calculateGrowthScore(price: number, priceAvg50: number, priceAvg200: number): number {
  if (!price || !priceAvg50 || !priceAvg200) return 55;
  
  // 計算相對於均線的位置
  const growth50 = (price - priceAvg50) / priceAvg50;
  const growth200 = (price - priceAvg200) / priceAvg200;
  
  // 平均成長率
  const avgGrowth = (growth50 * 0.6 + growth200 * 0.4); // 50日權重更高
  
  // 標準化到 10-100 範圍（假設成長率範圍 -30% 到 +30%）
  return normalizeToRange(Math.max(-0.3, Math.min(0.3, avgGrowth)), -0.3, 0.3);
}

/**
 * 計算五力綜合評分
 */
function calculateTotalScore(
  competitiveness: number,
  profitability: number,
  risk: number,
  valuation: number,
  growth: number
): number {
  // 加權平均
  const total = (
    competitiveness * 0.25 +  // 競爭力 25%
    profitability * 0.25 +    // 盈利能力 25%
    risk * 0.20 +             // 風險 20%
    valuation * 0.15 +        // 估值 15%
    growth * 0.15             // 成長性 15%
  );
  
  return Math.max(10, Math.min(100, Math.round(total)));
}

/**
 * 獲取多個股票的五力評分並排序（優化版：只使用 Quote API）
 */
export async function fetchTopFiveForceScores(
  symbols: string[],
  limit: number = 10
): Promise<FiveForceScore[]> {
  const apiKey = import.meta.env.VITE_FMP_API_KEY;
  
  try {
    console.log(`[Five Force] Starting to fetch scores for ${symbols.length} stocks...`);
    
    // 只需要一次 API 請求獲取所有股票報價
    const quotesRes = await fetch(
      `https://financialmodelingprep.com/api/v3/quote/${symbols.join(',')}?apikey=${apiKey}`
    );
    const quotesData: StockQuote[] = await quotesRes.json();
    console.log(`[Five Force] Fetched quotes for ${quotesData.length} stocks`);
    
    if (!quotesData || quotesData.length === 0) {
      console.error('[Five Force] No quote data received');
      return [];
    }
    
    // 提取所有有效數據用於標準化
    const allMarketCaps = quotesData.map(q => q.marketCap || 0).filter(m => m > 0);
    const allEps = quotesData.map(q => q.eps || 0).filter(e => e > 0);
    const allPe = quotesData.map(q => q.pe || 0).filter(p => p > 0 && p < 200);
    
    const maxMarketCap = Math.max(...allMarketCaps);
    const minMarketCap = Math.min(...allMarketCaps);
    
    console.log(`[Five Force] Market cap range: $${(minMarketCap / 1e9).toFixed(2)}B - $${(maxMarketCap / 1e9).toFixed(2)}B`);
    
    // 計算每支股票的五力評分
    const scores: FiveForceScore[] = quotesData.map(quote => {
      // 計算各維度分數
      const competitivenessScore = calculateCompetitivenessScore(quote.marketCap, maxMarketCap, minMarketCap);
      const profitabilityScore = calculateProfitabilityScore(quote.eps, allEps);
      const riskScore = calculateRiskScore(quote.price, quote.priceAvg50, quote.priceAvg200);
      const valuationScore = calculateValuationScore(quote.pe, allPe);
      const growthScore = calculateGrowthScore(quote.price, quote.priceAvg50, quote.priceAvg200);
      
      // 計算綜合評分
      const totalScore = calculateTotalScore(
        competitivenessScore,
        profitabilityScore,
        riskScore,
        valuationScore,
        growthScore
      );
      
      console.log(`[Five Force] ${quote.symbol}: ${totalScore} (C:${Math.round(competitivenessScore)} P:${Math.round(profitabilityScore)} R:${Math.round(riskScore)} V:${Math.round(valuationScore)} G:${Math.round(growthScore)})`);
      
      return {
        symbol: quote.symbol,
        name: quote.name,
        price: quote.price,
        change: quote.change,
        changePercent: quote.changesPercentage,
        logo: getStockLogoUrl(quote.symbol),
        totalScore,
        competitivenessScore: Math.round(competitivenessScore),
        profitabilityScore: Math.round(profitabilityScore),
        riskScore: Math.round(riskScore),
        valuationScore: Math.round(valuationScore),
        growthScore: Math.round(growthScore),
      };
    });
    
    console.log(`[Five Force] Successfully calculated scores for ${scores.length} stocks`);
    
    // 排序並返回 Top N
    const sortedScores = scores.sort((a, b) => b.totalScore - a.totalScore);
    return sortedScores.slice(0, limit);
  } catch (error) {
    console.error('[Five Force] Error fetching top five force scores:', error);
    return [];
  }
}

/**
 * 使用五力評分 Hook
 */
export function useFiveForceScores(symbols: string[], limit: number = 10) {
  return useQuery<FiveForceScore[], Error>({
    queryKey: ['fiveForceScores', symbols, limit],
    queryFn: () => fetchTopFiveForceScores(symbols, limit),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    enabled: symbols.length > 0,
  });
}

