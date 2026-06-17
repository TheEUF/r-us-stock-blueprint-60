import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Cell, Pie, PieChart, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { formatAmount } from '@/lib/formatters';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Palette, RotateCcw } from 'lucide-react';

interface BreakdownDataItem {
  name: string;
  value: number;
  percentage: number;
  key: string;
}

interface AssetBreakdownChartProps {
  title: string;
  data: BreakdownDataItem[];
  colorStorageKey: string;
  defaultColors: Record<string, string>;
  currency?: string;
}

export const AssetBreakdownChart = ({ 
  title, 
  data, 
  colorStorageKey, 
  defaultColors,
  currency = 'USD'
}: AssetBreakdownChartProps) => {
  const [customColors, setCustomColors] = useState<Record<string, string>>(defaultColors);

  useEffect(() => {
    const saved = localStorage.getItem(colorStorageKey);
    if (saved) {
      try {
        setCustomColors({ ...defaultColors, ...JSON.parse(saved) });
      } catch (e) {
        // ignore invalid JSON
      }
    }
  }, [colorStorageKey, defaultColors]);

  useEffect(() => {
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === colorStorageKey) {
        const saved = localStorage.getItem(colorStorageKey);
        if (saved) {
          try {
            setCustomColors({ ...defaultColors, ...JSON.parse(saved) });
          } catch (e) {
            setCustomColors(defaultColors);
          }
        } else {
          setCustomColors(defaultColors);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [colorStorageKey, defaultColors]);

  const handleColorChange = (key: string, color: string) => {
    const newColors = { ...customColors, [key]: color };
    setCustomColors(newColors);
    localStorage.setItem(colorStorageKey, JSON.stringify(newColors));
    window.dispatchEvent(new StorageEvent('storage', { key: colorStorageKey }));
  };

  const resetToDefault = () => {
    setCustomColors(defaultColors);
    localStorage.removeItem(colorStorageKey);
    window.dispatchEvent(new StorageEvent('storage', { key: colorStorageKey }));
  };

  const currencySymbols: Record<string, string> = {
    USD: 'US$',
    TWD: 'NT$',
    HKD: 'HK$',
    CNY: '¥',
    JPY: '¥',
  };

  const formatCurrency = (value: number) => {
    const symbol = currencySymbols[currency] || currency + ' ';
    return `${symbol}${formatAmount(value, 0)}`;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{payload[0].name}</p>
          <p className="text-sm text-muted-foreground">
            {formatCurrency(payload[0].payload.value)}
          </p>
          <p className="text-sm font-medium text-primary">
            {payload[0].payload.percentage.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  if (data.length === 0) {
    return (
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">{title}</h3>
        <div className="h-48 flex items-center justify-center text-muted-foreground">
          暫無資料
        </div>
      </Card>
    );
  }

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{title}</h3>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8 px-2">
              <Palette className="h-4 w-4 mr-1" />
              調整顏色
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-56" align="end">
            <div className="space-y-3">
              <p className="text-sm font-medium mb-3">自訂圖表顏色</p>
              {data.map((item) => (
                <div key={item.key} className="flex items-center justify-between">
                  <span className="text-sm">{item.name}</span>
                  <input
                    type="color"
                    value={customColors[item.key] || defaultColors[item.key] || '#8B5CF6'}
                    onChange={(e) => handleColorChange(item.key, e.target.value)}
                    className="w-8 h-8 rounded cursor-pointer border border-border"
                  />
                </div>
              ))}
              <Button
                variant="outline"
                size="sm"
                onClick={resetToDefault}
                className="w-full mt-3"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                重置為預設
              </Button>
            </div>
          </PopoverContent>
        </Popover>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={2}
              dataKey="percentage"
            >
              {data.map((entry) => (
                <Cell 
                  key={`cell-${entry.key}`} 
                  fill={customColors[entry.key] || defaultColors[entry.key] || '#8B5CF6'} 
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value, entry: any) => (
                <span className="text-sm">
                  {value} <span className="text-muted-foreground">({entry.payload.percentage.toFixed(1)}%)</span>
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
