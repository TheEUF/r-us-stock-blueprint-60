import { useState, useEffect, useCallback } from 'react';

// 實時數據接口
interface RealtimeStockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  marketCap: string;
  lastUpdate: Date;
  isUpdating: boolean;
}

interface RealtimeMarketData {
  symbol: string;
  name: string;
  price: string;
  change: number;
  changePercent: number;
  chartData: number[];
  lastUpdate: Date;
}

// 模擬實時數據生成器
class RealtimeDataGenerator {
  private static instance: RealtimeDataGenerator;
  private subscribers: Set<(data: any) => void> = new Set();
  private intervals: Map<string, NodeJS.Timeout> = new Map();

  static getInstance(): RealtimeDataGenerator {
    if (!RealtimeDataGenerator.instance) {
      RealtimeDataGenerator.instance = new RealtimeDataGenerator();
    }
    return RealtimeDataGenerator.instance;
  }

  // 生成隨機價格變動
  private generatePriceChange(currentPrice: number, volatility: number = 0.02): number {
    const change = (Math.random() - 0.5) * volatility * currentPrice;
    return Math.round(change * 100) / 100;
  }

  // 生成股票實時數據
  generateStockData(symbol: string, baseData: any): RealtimeStockData {
    const change = this.generatePriceChange(baseData.price);
    const newPrice = Math.max(0.01, baseData.price + change);
    const changePercent = (change / baseData.price) * 100;

    return {
      symbol,
      name: baseData.name,
      price: newPrice,
      change,
      changePercent,
      volume: baseData.volume + Math.floor(Math.random() * 1000),
      marketCap: baseData.marketCap,
      lastUpdate: new Date(),
      isUpdating: true
    };
  }

  // 生成市場指數實時數據
  generateMarketData(symbol: string, baseData: any): RealtimeMarketData {
    const change = this.generatePriceChange(parseFloat(baseData.price.replace(/,/g, '')), 0.01);
    const newPrice = Math.max(0.01, parseFloat(baseData.price.replace(/,/g, '')) + change);
    const changePercent = (change / parseFloat(baseData.price.replace(/,/g, ''))) * 100;

    // 更新圖表數據
    const newChartData = [...baseData.chartData];
    newChartData.shift(); // 移除第一個數據點
    newChartData.push(newPrice); // 添加新的數據點

    return {
      symbol,
      name: baseData.name,
      price: newPrice.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
      change,
      changePercent,
      chartData: newChartData,
      lastUpdate: new Date()
    };
  }

  // 訂閱實時更新
  subscribe(callback: (data: any) => void): () => void {
    this.subscribers.add(callback);
    return () => this.subscribers.delete(callback);
  }

  // 通知所有訂閱者
  private notify(data: any) {
    this.subscribers.forEach(callback => callback(data));
  }

  // 開始實時更新
  startRealtimeUpdates(dataType: string, interval: number = 2000) {
    if (this.intervals.has(dataType)) {
      clearInterval(this.intervals.get(dataType)!);
    }

    const intervalId = setInterval(() => {
      this.notify({ type: dataType, timestamp: new Date() });
    }, interval);

    this.intervals.set(dataType, intervalId);
  }

  // 停止實時更新
  stopRealtimeUpdates(dataType: string) {
    const intervalId = this.intervals.get(dataType);
    if (intervalId) {
      clearInterval(intervalId);
      this.intervals.delete(dataType);
    }
  }

  // 停止所有更新
  stopAllUpdates() {
    this.intervals.forEach(intervalId => clearInterval(intervalId));
    this.intervals.clear();
  }
}

// 實時股票數據Hook
export function useRealtimeStock(symbol: string, baseData: any) {
  const [data, setData] = useState<RealtimeStockData>(() => 
    RealtimeDataGenerator.getInstance().generateStockData(symbol, baseData)
  );
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const generator = RealtimeDataGenerator.getInstance();
    
    const unsubscribe = generator.subscribe((updateData) => {
      if (updateData.type === 'stock') {
        const newData = generator.generateStockData(symbol, baseData);
        setData(prevData => ({
          ...newData,
          isUpdating: true
        }));

        // 短暫顯示更新狀態
        setTimeout(() => {
          setData(prevData => ({
            ...prevData,
            isUpdating: false
          }));
        }, 500);
      }
    });

    // 開始實時更新
    generator.startRealtimeUpdates('stock', 3000);
    setIsConnected(true);

    return () => {
      unsubscribe();
      generator.stopRealtimeUpdates('stock');
      setIsConnected(false);
    };
  }, [symbol, baseData]);

  return { data, isConnected };
}

// 實時市場數據Hook
export function useRealtimeMarket(symbol: string, baseData: any) {
  const [data, setData] = useState<RealtimeMarketData>(() => 
    RealtimeDataGenerator.getInstance().generateMarketData(symbol, baseData)
  );
  const [isConnected, setIsConnected] = useState(false);

  useEffect(() => {
    const generator = RealtimeDataGenerator.getInstance();
    
    const unsubscribe = generator.subscribe((updateData) => {
      if (updateData.type === 'market') {
        const newData = generator.generateMarketData(symbol, baseData);
        setData(newData);
      }
    });

    // 開始實時更新
    generator.startRealtimeUpdates('market', 2000);
    setIsConnected(true);

    return () => {
      unsubscribe();
      generator.stopRealtimeUpdates('market');
      setIsConnected(false);
    };
  }, [symbol, baseData]);

  return { data, isConnected };
}

// 實時連接狀態Hook
export function useRealtimeConnection() {
  const [isConnected, setIsConnected] = useState(false);
  const [lastUpdate, setLastUpdate] = useState<Date | null>(null);

  useEffect(() => {
    const generator = RealtimeDataGenerator.getInstance();
    
    const unsubscribe = generator.subscribe((updateData) => {
      setLastUpdate(updateData.timestamp);
      setIsConnected(true);
    });

    return () => {
      unsubscribe();
      setIsConnected(false);
    };
  }, []);

  return { isConnected, lastUpdate };
}

// 實時數據配置
export const REALTIME_CONFIG = {
  // 更新間隔（毫秒）
  STOCK_UPDATE_INTERVAL: 3000,    // 股票數據每3秒更新
  MARKET_UPDATE_INTERVAL: 2000,   // 市場數據每2秒更新
  
  // 價格變動波動率
  STOCK_VOLATILITY: 0.02,         // 2% 波動率
  MARKET_VOLATILITY: 0.01,        // 1% 波動率
  
  // 視覺效果持續時間
  UPDATE_ANIMATION_DURATION: 500, // 500ms 更新動畫
};

