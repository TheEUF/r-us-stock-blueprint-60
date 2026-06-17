/**
 * 分析師評級相關的數據模型定義
 */

/**
 * 分析師評級共識
 */
export interface GradesConsensus {
  symbol: string;
  strongBuy: number;
  buy: number;
  hold: number;
  sell: number;
  strongSell: number;
  consensus: string;
}

/**
 * 分析師目標價共識
 */
export interface PriceTargetConsensus {
  symbol: string;
  targetHigh: number;
  targetLow: number;
  targetConsensus: number;
  targetMedian: number;
}

