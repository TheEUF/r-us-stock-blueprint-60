/**
 * StockService 類別
 * 提供整合性的股票數據獲取服務
 */

import { 
  getStockQuote, 
  getCompanyProfile, 
  getKeyMetrics,
  getHistoricalPrice,
  getIntradayPrice 
} from './stockDetailService';
import { 
  getBalanceSheet, 
  getIncomeStatement, 
  getCashFlowStatement 
} from './financialService';
// Analyst service imports removed - now using separate hooks
import type { 
  StockQuote, 
  CompanyProfile, 
  KeyMetrics,
  HistoricalPrice,
  IntradayPrice 
} from '../models/stock';
import type { 
  BalanceSheet, 
  IncomeStatement, 
  CashFlowStatement 
} from '../models/financial';
// Analyst types removed - now using separate hooks

/**
 * 股票完整數據介面
 */
export interface StockData {
  // 基本資訊
  quote: StockQuote;
  profile: CompanyProfile;
  
  // 財務指標
  keyMetrics?: KeyMetrics[];
  
  // 歷史價格
  historicalPrices?: HistoricalPrice[];
  intradayPrices?: IntradayPrice[];
  
  // 財務報表
  balanceSheet?: BalanceSheet[];
  incomeStatement?: IncomeStatement[];
  cashFlowStatement?: CashFlowStatement[];
  
  // 分析師評級現在使用獨立的 hooks (useAnalystData)
  // gradesConsensus?: GradesConsensus;
  // priceTargetConsensus?: PriceTargetConsensus;
}

/**
 * 獲取股票數據的選項
 */
export interface GetStockDataOptions {
  // 是否獲取關鍵指標
  includeKeyMetrics?: boolean;
  
  // 是否獲取歷史價格
  includeHistoricalPrices?: boolean;
  historicalPriceFrom?: string;
  historicalPriceTo?: string;
  
  // 是否獲取盤中價格
  includeIntradayPrices?: boolean;
  intradayInterval?: '1min' | '5min' | '15min' | '30min' | '1hour' | '4hour';
  
  // 是否獲取財務報表
  includeFinancials?: boolean;
  financialPeriod?: 'annual' | 'quarter';
  financialLimit?: number;
  
  // 是否獲取分析師評級
  includeAnalystRatings?: boolean;
}

/**
 * StockService 類別
 */
export class StockService {
  /**
   * 獲取股票完整數據
   * @param symbol 股票代號
   * @param options 獲取選項
   * @returns 股票完整數據
   */
  async getStockData(
    symbol: string, 
    options: GetStockDataOptions = {}
  ): Promise<StockData> {
    // 設定預設選項
    const {
      includeKeyMetrics = false,
      includeHistoricalPrices = false,
      historicalPriceFrom,
      historicalPriceTo,
      includeIntradayPrices = false,
      intradayInterval = '5min',
      includeFinancials = false,
      financialPeriod = 'quarter',
      financialLimit = 8,
      includeAnalystRatings = false,
    } = options;

    try {
      // 必須獲取的基本資訊
      const [quote, profile] = await Promise.all([
        getStockQuote(symbol),
        getCompanyProfile(symbol),
      ]);

      // 初始化結果物件
      const result: StockData = {
        quote,
        profile,
      };

      // 根據選項獲取其他數據
      const promises: Promise<void>[] = [];

      // 獲取關鍵指標
      if (includeKeyMetrics) {
        promises.push(
          getKeyMetrics(symbol, 'quarter', 10)
            .then(data => { result.keyMetrics = data; })
            .catch(error => {
              console.error('Failed to fetch key metrics:', error);
              result.keyMetrics = [];
            })
        );
      }

      // 獲取歷史價格
      if (includeHistoricalPrices) {
        promises.push(
          getHistoricalPrice(symbol, historicalPriceFrom, historicalPriceTo)
            .then(data => { result.historicalPrices = data; })
            .catch(error => {
              console.error('Failed to fetch historical prices:', error);
              result.historicalPrices = [];
            })
        );
      }

      // 獲取盤中價格
      if (includeIntradayPrices) {
        promises.push(
          getIntradayPrice(symbol, intradayInterval)
            .then(data => { result.intradayPrices = data; })
            .catch(error => {
              console.error('Failed to fetch intraday prices:', error);
              result.intradayPrices = [];
            })
        );
      }

      // 獲取財務報表
      if (includeFinancials) {
        promises.push(
          Promise.all([
            getBalanceSheet(symbol, financialPeriod, financialLimit),
            getIncomeStatement(symbol, financialPeriod, financialLimit),
            getCashFlowStatement(symbol, financialPeriod, financialLimit),
          ])
            .then(([balanceSheet, incomeStatement, cashFlowStatement]) => {
              result.balanceSheet = balanceSheet;
              result.incomeStatement = incomeStatement;
              result.cashFlowStatement = cashFlowStatement;
            })
            .catch(error => {
              console.error('Failed to fetch financial statements:', error);
              result.balanceSheet = [];
              result.incomeStatement = [];
              result.cashFlowStatement = [];
            })
        );
      }

      // 分析師評級現在使用獨立的 hooks (useAnalystData)
      // 不再在 StockService 中獲取

      // 等待所有可選數據獲取完成
      await Promise.all(promises);

      return result;
    } catch (error) {
      console.error(`Failed to fetch stock data for ${symbol}:`, error);
      throw error;
    }
  }

  /**
   * 獲取股票基本數據（僅報價和公司資料）
   * @param symbol 股票代號
   * @returns 股票基本數據
   */
  async getBasicStockData(symbol: string): Promise<StockData> {
    return this.getStockData(symbol, {});
  }

  /**
   * 獲取股票完整數據（包含所有可用資訊）
   * @param symbol 股票代號
   * @returns 股票完整數據
   */
  async getFullStockData(symbol: string): Promise<StockData> {
    return this.getStockData(symbol, {
      includeKeyMetrics: true,
      includeHistoricalPrices: true,
      includeIntradayPrices: true,
      includeFinancials: true,
      includeAnalystRatings: true,
    });
  }

  /**
   * 獲取股票詳情頁所需數據
   * @param symbol 股票代號
   * @returns 股票詳情數據
   */
  async getStockDetailPageData(symbol: string): Promise<StockData> {
    return this.getStockData(symbol, {
      includeKeyMetrics: true,
      includeHistoricalPrices: true,
      includeIntradayPrices: true,
      includeAnalystRatings: true,
    });
  }

  /**
   * 獲取股票財務分析數據
   * @param symbol 股票代號
   * @param period 期間類型
   * @returns 股票財務數據
   */
  async getStockFinancialData(
    symbol: string,
    period: 'annual' | 'quarter' = 'quarter'
  ): Promise<StockData> {
    return this.getStockData(symbol, {
      includeKeyMetrics: true,
      includeFinancials: true,
      financialPeriod: period,
      financialLimit: 12,
    });
  }
}

// 導出單例實例
export const stockService = new StockService();

// 預設導出類別
export default StockService;

