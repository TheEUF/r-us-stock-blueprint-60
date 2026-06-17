import { useState } from 'react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

interface FiveForces {
  profitability: number;  // 獲利
  growth: number;         // 成長
  momentum: number;       // 動能
  value: number;          // 價值
  credit: number;         // 信用
}

interface FiveForcesRadarChartProps {
  fiveForces: FiveForces;
  size?: number;
}

export function FiveForcesRadarChart({ fiveForces, size = 120 }: FiveForcesRadarChartProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const data = [
    {
      force: '獲利',
      value: fiveForces.profitability,
    },
    {
      force: '成長',
      value: fiveForces.growth,
    },
    {
      force: '動能',
      value: fiveForces.momentum,
    },
    {
      force: '價值',
      value: fiveForces.value,
    },
    {
      force: '信用',
      value: fiveForces.credit,
    },
  ];

  const CustomTooltip = ({ active, payload, coordinate }: any) => {
    if (active && payload && payload.length) {
      const force = payload[0].payload.force;
      let tooltipStyle: React.CSSProperties = {
        zIndex: 1000
      };

      // 根據不同的五力項目調整標籤位置
      switch (force) {
        case '獲利':
          tooltipStyle = {
            ...tooltipStyle,
            left: coordinate?.x - 20,
            top: coordinate?.y - 30, // 往上移
          };
          break;
        case '成長':
          tooltipStyle = {
            ...tooltipStyle,
            left: Math.min(coordinate?.x + 10, size - 80),
            top: coordinate?.y - 10,
          };
          break;
        case '動能':
          tooltipStyle = {
            ...tooltipStyle,
            left: Math.min(coordinate?.x + 10, size - 80),
            top: coordinate?.y + 10, // 往下移
          };
          break;
        case '價值':
          tooltipStyle = {
            ...tooltipStyle,
            left: coordinate?.x - 40, // 往左移
            top: coordinate?.y - 10,
          };
          break;
        case '信用':
          tooltipStyle = {
            ...tooltipStyle,
            left: coordinate?.x - 40, // 往左移
            top: coordinate?.y + 10, // 往下移
          };
          break;
        default:
          tooltipStyle = {
            ...tooltipStyle,
            left: Math.min(coordinate?.x + 10, size - 80),
            top: coordinate?.y - 10,
          };
      }

      return (
        <div 
          className="bg-white border border-gray-300 rounded px-2 py-1 shadow-md absolute whitespace-nowrap"
          style={tooltipStyle}
        >
          <p className="text-xs font-medium">{`${force}: ${payload[0].value}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div style={{ width: size, height: size, borderRadius: '8px', padding: '4px' }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid gridType="polygon" stroke="#000000" strokeWidth={1} />
          <PolarAngleAxis 
            dataKey="force" 
            tick={false}
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 100]} 
            tick={false}
            axisLine={false}
          />
          <Radar
            name="綜合評分"
            dataKey="value"
            stroke="#000000"
            fill="#82c9ef"
            fillOpacity={0.7}
            strokeWidth={2}
          />
          <Tooltip 
            content={<CustomTooltip />}
            wrapperStyle={{ zIndex: 1000 }}
            offset={20}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}