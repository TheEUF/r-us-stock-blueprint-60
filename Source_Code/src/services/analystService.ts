/**
 * 分析師相關 API 服務
 * 提供分析師預估、評級等資料
 */

import { buildApiUrl, fetchApi } from './apiConfig';

/**
 * 分析師預估資料
 */
export interface AnalystEstimate {
  symbol: string;
  date: string;
  estimatedRevenueLow: number;
  estimatedRevenueHigh: number;
  estimatedRevenueAvg: number;
  estimatedEbitdaLow: number;
  estimatedEbitdaHigh: number;
  estimatedEbitdaAvg: number;
  estimatedEbitLow: number;
  estimatedEbitHigh: number;
  estimatedEbitAvg: number;
  estimatedNetIncomeLow: number;
  estimatedNetIncomeHigh: number;
  estimatedNetIncomeAvg: number;
  estimatedSgaExpenseLow: number;
  estimatedSgaExpenseHigh: number;
  estimatedSgaExpenseAvg: number;
  estimatedEpsAvg: number;
  estimatedEpsHigh: number;
  estimatedEpsLow: number;
  numberAnalystEstimatedRevenue: number;
  numberAnalystsEstimatedEps: number;
}

/**
 * 分析師評級資料
 */
export interface AnalystGrade {
  symbol: string;
  date: string;
  gradingCompany: string;
  previousGrade: string;
  newGrade: string;
}

/**
 * 取得分析師預估資料
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 5）
 * @returns 分析師預估列表
 * 
 * @example
 * const estimates = await getAnalystEstimates('AAPL', 5);
 */
export async function getAnalystEstimates(
  symbol: string,
  limit: number = 5
): Promise<AnalystEstimate[]> {
  const url = buildApiUrl(`/analyst-estimates/${symbol}`, { limit: limit.toString() });
  const data = await fetchApi<AnalystEstimate[]>(url);
  return data;
}

/**
 * 取得分析師評級資料
 * 
 * @param symbol 股票代號
 * @param limit 限制筆數（預設 20）
 * @returns 分析師評級列表
 * 
 * @example
 * const grades = await getAnalystGrades('AAPL', 20);
 */
export async function getAnalystGrades(
  symbol: string,
  limit: number = 20
): Promise<AnalystGrade[]> {
  const url = buildApiUrl(`/grade/${symbol}`, { limit: limit.toString() });
  const data = await fetchApi<AnalystGrade[]>(url);
  return data;
}

/**
 * 計算評級分布
 * 
 * @param grades 分析師評級列表
 * @returns 評級分布統計
 */
export function calculateGradeDistribution(grades: AnalystGrade[]): {
  strongBuy: number;
  buy: number;
  hold: number;
  sell: number;
  strongSell: number;
  total: number;
} {
  const distribution = {
    strongBuy: 0,
    buy: 0,
    hold: 0,
    sell: 0,
    strongSell: 0,
    total: grades.length,
  };

  grades.forEach(grade => {
    const normalizedGrade = grade.newGrade.toLowerCase();
    
    if (normalizedGrade.includes('strong buy') || normalizedGrade.includes('strongbuy')) {
      distribution.strongBuy++;
    } else if (normalizedGrade.includes('buy') || normalizedGrade.includes('overweight') || normalizedGrade.includes('outperform')) {
      distribution.buy++;
    } else if (normalizedGrade.includes('hold') || normalizedGrade.includes('neutral') || normalizedGrade.includes('equal')) {
      distribution.hold++;
    } else if (normalizedGrade.includes('sell') || normalizedGrade.includes('underweight') || normalizedGrade.includes('underperform') || normalizedGrade.includes('reduce')) {
      distribution.sell++;
    } else if (normalizedGrade.includes('strong sell') || normalizedGrade.includes('strongsell')) {
      distribution.strongSell++;
    } else {
      // 預設歸類為 hold
      distribution.hold++;
    }
  });

  return distribution;
}

/**
 * 計算評級分布百分比
 * 
 * @param grades 分析師評級列表
 * @returns 評級分布百分比
 */
export function calculateGradePercentages(grades: AnalystGrade[]): {
  strongBuyPercent: number;
  buyPercent: number;
  holdPercent: number;
  sellPercent: number;
  strongSellPercent: number;
} {
  const distribution = calculateGradeDistribution(grades);
  const total = distribution.total;

  if (total === 0) {
    return {
      strongBuyPercent: 0,
      buyPercent: 0,
      holdPercent: 0,
      sellPercent: 0,
      strongSellPercent: 0,
    };
  }

  return {
    strongBuyPercent: (distribution.strongBuy / total) * 100,
    buyPercent: (distribution.buy / total) * 100,
    holdPercent: (distribution.hold / total) * 100,
    sellPercent: (distribution.sell / total) * 100,
    strongSellPercent: (distribution.strongSell / total) * 100,
  };
}

/**
 * 取得最新的分析師預估（最近一年）
 * 
 * @param symbol 股票代號
 * @returns 最新的分析師預估
 */
export async function getLatestAnalystEstimate(symbol: string): Promise<AnalystEstimate | null> {
  const estimates = await getAnalystEstimates(symbol, 1);
  return estimates.length > 0 ? estimates[0] : null;
}

