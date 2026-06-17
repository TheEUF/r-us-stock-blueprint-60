import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MarketIndexChart } from './MiniChart';
import { useRealtimeStock, useRealtimeMarket, useRealtimeConnection } from '@/hooks/useRealtimeData';
import { 
  TrendingUp, 
  TrendingDown, 
  Wifi, 
  WifiOff, 
  RefreshCw,
  Activity,
  Clock
} from 'lucide-react';

// 基礎數據
const baseStockData = {
  AAPL: { name: 'Apple Inc', price: 190.12, volume: 45000000, marketCap: '3.0T' },
  NVDA: { name: 'NVIDIA Corp', price: 875.40, volume: 32000000, marketCap: '2.1T' },
  MSFT: { name: 'Microsoft Corp', price: 421.88, volume: 28000000, marketCap: '3.1T' },
  GOOGL: { name: 'Alphabet Inc', price: 142.56, volume: 25000000, marketCap: '1.8T' },
  TSLA: { name: 'Tesla Inc', price: 248.42, volume: 55000000, marketCap: '790B' }
};

const baseMarketData = {
  DJI: { name: '道瓊斯', price: '34,567.89', change: 123.45, changePercent: 0.36, chartData: [34500, 34600, 34550, 34650, 34700, 34680, 34620, 34580, 34600, 34567] },
  SPX: { name: '標普500', price: '4,567.89', change: -23.45, changePercent: -0.51, chartData: [4580, 4570, 4560, 4550, 4540, 4555, 4565, 4575, 4568, 4567] },
  IXIC: { name: '納斯達克', price: '14,567.89', change: 89.12, changePercent: 0.62, chartData: [14500, 14550, 14520, 14580, 14600, 14590, 14570, 14560, 14565, 14567] },
  VIX: { name: '恐慌指數', price: '18.45', change: -1.23, changePercent: -6.25, chartData: [20, 19.5, 19, 18.8, 18.6, 18.4, 18.2, 18.3, 18.4, 18.45] }
};

// 實時股票卡片組件
function RealtimeStockCard({ symbol }: { symbol: string }) {
  const { data, isConnected } = useRealtimeStock(symbol, baseStockData[symbol as keyof typeof baseStockData]);
  
  return (
    <Card className={`transition-all duration-300 ${data.isUpdating ? 'ring-2 ring-blue-500 bg-blue-50' : ''}`}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">{symbol}</span>
            {isConnected && (
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-xs text-green-600">LIVE</span>
              </div>
            )}
          </div>
          {data.isUpdating && <RefreshCw className="h-4 w-4 text-blue-500 animate-spin" />}
        </div>
        
        <div className="text-sm text-gray-600 mb-2">{data.name}</div>
        
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold">${data.price.toFixed(2)}</div>
          <div className={`text-right ${data.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            <div className="flex items-center gap-1">
              {data.change >= 0 ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
              <span className="font-medium">
                {data.change >= 0 ? '+' : ''}{data.change.toFixed(2)}
              </span>
            </div>
            <div className="text-sm">
              ({data.changePercent >= 0 ? '+' : ''}{data.changePercent.toFixed(2)}%)
            </div>
          </div>
        </div>
        
        <div className="mt-2 text-xs text-gray-500">
          成交量: {data.volume.toLocaleString()} | 市值: {data.marketCap}
        </div>
        
        <div className="mt-1 text-xs text-gray-400">
          更新時間: {data.lastUpdate.toLocaleTimeString()}
        </div>
      </CardContent>
    </Card>
  );
}

// 實時市場指數卡片組件
function RealtimeMarketCard({ symbol }: { symbol: string }) {
  const { data, isConnected } = useRealtimeMarket(symbol, baseMarketData[symbol as keyof typeof baseMarketData]);
  
  return (
    <Card className="h-[90px] w-full">
      <CardContent className="p-2.5 h-full flex flex-col justify-between">
        <div className="flex items-start justify-between">
          <h3 className="text-xs leading-tight">{data.name}</h3>
          <div className={`text-xs font-medium flex items-center ${data.change >= 0 ? 'text-red-500' : 'text-green-600'}`}>
            <span className="mr-0.5">{data.change >= 0 ? '▲' : '▼'}</span>
            <span>{Math.abs(data.change).toFixed(2)}</span>
          </div>
        </div>
        
        <div className={`text-base font-bold ${data.change >= 0 ? 'text-red-500' : 'text-green-600'} leading-tight`}>
          {data.price}
        </div>
        
        <div className="flex items-end justify-between">
          <div className={`text-xs ${data.change >= 0 ? 'text-red-500' : 'text-green-600'}`}>
            ({data.change >= 0 ? '+' : ''}{data.changePercent.toFixed(2)}%)
          </div>
          
          <div className="w-[50px] h-[25px] flex-shrink-0">
            <MarketIndexChart 
              data={data.chartData} 
              isPositive={data.change >= 0} 
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// 連接狀態組件
function ConnectionStatus() {
  const { isConnected, lastUpdate } = useRealtimeConnection();
  
  return (
    <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
      {isConnected ? (
        <>
          <Wifi className="h-5 w-5 text-green-500" />
          <span className="text-green-600 font-medium">實時連接中</span>
        </>
      ) : (
        <>
          <WifiOff className="h-5 w-5 text-red-500" />
          <span className="text-red-600 font-medium">連接中斷</span>
        </>
      )}
      
      {lastUpdate && (
        <div className="flex items-center gap-1 ml-auto text-xs text-gray-500">
          <Clock className="h-3 w-3" />
          <span>{lastUpdate.toLocaleTimeString()}</span>
        </div>
      )}
    </div>
  );
}

// 主要演示組件
export function RealtimeDemo() {
  const [isDemoActive, setIsDemoActive] = useState(true);
  
  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* 標題和狀態 */}
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-foreground">
            🚀 實時股票數據演示
          </h1>
          <p className="text-muted-foreground">
            展示實時價格變動、圖表更新和連接狀態
          </p>
          
          <ConnectionStatus />
          
          <div className="flex justify-center gap-4">
            <Button 
              onClick={() => setIsDemoActive(!isDemoActive)}
              variant={isDemoActive ? "destructive" : "default"}
              className="flex items-center gap-2"
            >
              <Activity className="h-4 w-4" />
              {isDemoActive ? '停止演示' : '開始演示'}
            </Button>
            
            <Badge variant="outline" className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              實時更新中
            </Badge>
          </div>
        </div>

        {isDemoActive && (
          <>
            {/* 大盤指數 */}
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                大盤指數 (實時更新)
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.keys(baseMarketData).map(symbol => (
                  <RealtimeMarketCard key={symbol} symbol={symbol} />
                ))}
              </div>
            </div>

            {/* 熱門股票 */}
            <div>
              <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
                <Activity className="h-5 w-5" />
                熱門股票 (實時更新)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {Object.keys(baseStockData).map(symbol => (
                  <RealtimeStockCard key={symbol} symbol={symbol} />
                ))}
              </div>
            </div>

            {/* 說明 */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RefreshCw className="h-5 w-5" />
                  實時功能說明
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <h4 className="font-semibold text-green-600">✅ 已實現功能</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• 實時價格變動 (每2-3秒更新)</li>
                      <li>• 動態圖表數據更新</li>
                      <li>• 連接狀態指示器</li>
                      <li>• 更新動畫效果</li>
                      <li>• 時間戳顯示</li>
                    </ul>
                  </div>
                  <div className="space-y-2">
                    <h4 className="font-semibold text-blue-600">🔧 技術特點</h4>
                    <ul className="text-sm space-y-1 text-muted-foreground">
                      <li>• 單例模式數據生成器</li>
                      <li>• 訂閱/發布模式</li>
                      <li>• 自動清理和內存管理</li>
                      <li>• TypeScript 類型安全</li>
                      <li>• 響應式設計</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}

