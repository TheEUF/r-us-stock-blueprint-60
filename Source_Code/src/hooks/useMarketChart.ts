import { useState, useEffect } from 'react';

// API數據接口類型定義
interface ChartDataPoint {
  timestamp: number;
  value: number;
}

interface MarketIndexData {
  symbol: string;
  name: string;
  price: string;
  change: number;
  changePercent: number;
  chartData: number[];
}

// 模擬API響應
const mockApiData: Record<string, MarketIndexData> = {
  'DJI': {
    symbol: 'DJI',
    name: '道瓊斯',
    price: '34,567.89',
    change: 123.45,
    changePercent: 0.36,
    chartData: [34500, 34600, 34550, 34650, 34700, 34680, 34620, 34580, 34600, 34567]
  },
  'SPX': {
    symbol: 'SPX',
    name: '標普500',
    price: '4,567.89',
    change: -23.45,
    changePercent: -0.51,
    chartData: [4580, 4570, 4560, 4550, 4540, 4555, 4565, 4575, 4568, 4567]
  },
  'IXIC': {
    symbol: 'IXIC',
    name: '納斯達克',
    price: '14,567.89',
    change: 89.12,
    changePercent: 0.62,
    chartData: [14500, 14550, 14520, 14580, 14600, 14590, 14570, 14560, 14565, 14567]
  },
  'VIX': {
    symbol: 'VIX',
    name: '恐慌指數',
    price: '18.45',
    change: -1.23,
    changePercent: -6.25,
    chartData: [20, 19.5, 19, 18.8, 18.6, 18.4, 18.2, 18.3, 18.4, 18.45]
  }
};

// 自定義Hook - 獲取大盤指數走勢數據
export function useMarketIndexChart(symbol: string) {
  const [data, setData] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChartData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // 模擬API調用延遲
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // 這裡替換為真實的API調用
        // const response = await fetch(`/api/market-index/${symbol}/chart`);
        // const apiData = await response.json();
        
        // 使用模擬數據
        const mockData = mockApiData[symbol];
        if (mockData) {
          setData(mockData.chartData);
        } else {
          setError('未找到該指數的數據');
        }
      } catch (err) {
        setError('獲取數據失敗');
        console.error('API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (symbol) {
      fetchChartData();
    }
  }, [symbol]);

  return { data, loading, error };
}

// 自定義Hook - 獲取股票走勢數據
export function useStockChart(symbol: string) {
  const [data, setData] = useState<number[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStockChartData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        // 模擬API調用
        await new Promise(resolve => setTimeout(resolve, 300));
        
        // 這裡替換為真實的API調用
        // const response = await fetch(`/api/stock/${symbol}/chart`);
        // const apiData = await response.json();
        
        // 生成模擬數據
        const basePrice = Math.random() * 100 + 50;
        const mockData = Array.from({ length: 20 }, (_, i) => 
          basePrice + (Math.random() - 0.5) * 10 + Math.sin(i * 0.3) * 5
        );
        setData(mockData);
      } catch (err) {
        setError('獲取股票數據失敗');
        console.error('Stock API Error:', err);
      } finally {
        setLoading(false);
      }
    };

    if (symbol) {
      fetchStockChartData();
    }
  }, [symbol]);

  return { data, loading, error };
}

// API配置
export const API_CONFIG = {
  // 大盤指數API
  MARKET_INDEX_BASE_URL: '/api/market-index',
  // 股票API
  STOCK_BASE_URL: '/api/stock',
  // 請求間隔（毫秒）
  REFRESH_INTERVAL: 30000, // 30秒
  // 請求超時
  TIMEOUT: 5000
};

// 使用示例：
/*
// 在組件中使用
function MyComponent() {
  const { data: chartData, loading, error } = useMarketIndexChart('DJI');
  
  return (
    <MarketIndexChart 
      data={chartData} 
      isPositive={true}
    />
  );
}
*/

