/**
 * 迷你折線圖元件
 * 用於顯示市場指數的近期走勢
 */

import { useColorMode } from '@/contexts/ColorModeContext';

interface MiniLineChartProps {
  data: number[]; // 價格資料陣列
  isPositive: boolean; // 是否為正向趨勢
  width?: number;
  height?: number;
}

export function MiniLineChart({ 
  data, 
  isPositive, 
  width = 80, 
  height = 30 
}: MiniLineChartProps) {
  if (!data || data.length < 2) {
    return null;
  }

  // 計算最大值和最小值
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min;

  // 如果所有值相同,避免除以零
  const normalizedData = range === 0 
    ? data.map(() => height / 2)
    : data.map(value => height - ((value - min) / range) * height);

  // 生成 SVG 路徑
  const points = normalizedData.map((y, index) => {
    const x = (index / (data.length - 1)) * width;
    return `${x},${y}`;
  }).join(' ');

  const pathD = `M ${points.split(' ').join(' L ')}`;

  // 根據顏色模式和趨勢選擇顏色
  const { getStockColor } = useColorMode();
  const strokeColor = getStockColor(isPositive);

  return (
    <svg 
      width={width} 
      height={height} 
      viewBox={`0 0 ${width} ${height}`}
      className="overflow-visible"
    >
      <path
        d={pathD}
        fill="none"
        stroke={strokeColor}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

