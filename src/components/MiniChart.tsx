import React from 'react';

interface MiniChartProps {
  data: number[];
  width?: number;
  height?: number;
  color?: string;
  showArea?: boolean;
}

export function MiniChart({ 
  data, 
  width = 60, 
  height = 30, 
  color = '#3B82F6',
  showArea = false 
}: MiniChartProps) {
  if (!data || data.length === 0) {
    return (
      <div 
        className="flex items-center justify-center bg-gray-100 rounded"
        style={{ width: `${width}px`, height: `${height}px` }}
      >
        <span className="text-xs text-gray-400">無數據</span>
      </div>
    );
  }

  // 計算圖表路徑
  const generatePath = (data: number[]) => {
    const minValue = Math.min(...data);
    const maxValue = Math.max(...data);
    const range = maxValue - minValue || 1;
    const buffer = range * 0.1; // 10% 緩衝區
    
    return data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - (minValue - buffer)) / (range + 2 * buffer)) * height;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    }).join(' ');
  };

  // 生成區域填充路徑
  const generateAreaPath = (data: number[]) => {
    const minValue = Math.min(...data);
    const maxValue = Math.max(...data);
    const range = maxValue - minValue || 1;
    const buffer = range * 0.1;
    
    const points = data.map((value, index) => {
      const x = (index / (data.length - 1)) * width;
      const y = height - ((value - (minValue - buffer)) / (range + 2 * buffer)) * height;
      return `${x},${y}`;
    }).join(' ');
    
    return `M 0,${height} L ${points} L ${width},${height} Z`;
  };

  const linePath = generatePath(data);
  const areaPath = showArea ? generateAreaPath(data) : '';

  return (
    <div 
      className="flex-shrink-0 overflow-hidden rounded"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <svg 
        className="w-full h-full" 
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
      >
        {showArea && areaPath && (
          <path
            d={areaPath}
            fill={color}
            fillOpacity="0.1"
          />
        )}
        <path
          d={linePath}
          fill="none"
          stroke={color}
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  );
}

// 預設的走勢圖組件 - 方便API數據接入
export function StockChart({ 
  symbol, 
  data, 
  isPositive = true 
}: { 
  symbol: string; 
  data?: number[]; 
  isPositive?: boolean; 
}) {
  // 生成假的走勢圖數據
  const generateMockData = (symbol: string, isPositive: boolean) => {
    // 使用symbol作為種子，確保同一支股票的走勢圖保持一致
    const seed = symbol.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const random = (seed: number) => {
      const x = Math.sin(seed) * 10000;
      return x - Math.floor(x);
    };
    
    const dataPoints = 20;
    const basePrice = 100 + (random(seed) * 200); // 基礎價格 100-300
    const trend = isPositive ? 1 : -1; // 整體趨勢
    const volatility = 0.1; // 波動性
    
    const mockData = [];
    let currentPrice = basePrice;
    
    for (let i = 0; i < dataPoints; i++) {
      // 添加趨勢和隨機波動
      const trendChange = (trend * random(seed + i) * 2);
      const randomChange = (random(seed + i + 1000) - 0.5) * volatility * basePrice;
      currentPrice += trendChange + randomChange;
      
      // 確保價格不會太極端
      currentPrice = Math.max(basePrice * 0.7, Math.min(basePrice * 1.3, currentPrice));
      
      mockData.push(currentPrice);
    }
    
    return mockData;
  };
  
  const mockData = data || generateMockData(symbol, isPositive);
  const color = isPositive ? '#EF4444' : '#16A34A'; // 紅色上漲，綠色下跌
  
  return (
    <MiniChart 
      data={mockData} 
      width={60} 
      height={30} 
      color={color}
      showArea={false}
    />
  );
}

// 大盤指數專用走勢圖
export function MarketIndexChart({ 
  data, 
  isPositive,
  color
}: { 
  data?: number[]; 
  isPositive: boolean;
  color?: string;
}) {
  const defaultColor = color || (isPositive ? '#EF4444' : '#16A34A');
  
  return (
    <MiniChart 
      data={data || []} 
      width={60} 
      height={30} 
      color={defaultColor}
      showArea={false}
    />
  );
}