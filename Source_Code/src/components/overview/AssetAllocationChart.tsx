import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Cell, Pie, PieChart, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { PortfolioSummary } from '@/types/investment';
import { formatAmount } from '@/lib/formatters';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Palette, RotateCcw } from 'lucide-react';
import { DEFAULT_ASSET_COLORS, ASSET_LABELS, ASSET_COLOR_STORAGE_KEY } from '@/lib/assetColors';

interface AssetAllocationChartProps {
  summary: PortfolioSummary;
}

const DEFAULT_COLORS = DEFAULT_ASSET_COLORS;

const LABELS = ASSET_LABELS;

export const AssetAllocationChart = ({ summary }: AssetAllocationChartProps) => {
  const [customColors, setCustomColors] = useState(DEFAULT_COLORS);

  useEffect(() => {
    const saved = localStorage.getItem('assetAllocationColors');
    if (saved) {
      try {
        setCustomColors(JSON.parse(saved));
      } catch (e) {
        // ignore invalid JSON
      }
    }
  }, []);

  const handleColorChange = (type: keyof typeof DEFAULT_ASSET_COLORS, color: string) => {
    const newColors = { ...customColors, [type]: color };
    setCustomColors(newColors);
    localStorage.setItem(ASSET_COLOR_STORAGE_KEY, JSON.stringify(newColors));
    // Dispatch storage event for other components to sync
    window.dispatchEvent(new StorageEvent('storage', { key: ASSET_COLOR_STORAGE_KEY }));
  };

  const resetToDefault = () => {
    setCustomColors(DEFAULT_COLORS);
    localStorage.removeItem(ASSET_COLOR_STORAGE_KEY);
    window.dispatchEvent(new StorageEvent('storage', { key: ASSET_COLOR_STORAGE_KEY }));
  };
  const data = [
    { name: LABELS.stock, value: summary.assetAllocation.stock.percentage, amount: summary.assetAllocation.stock.value },
    { name: LABELS.bond, value: summary.assetAllocation.bond.percentage, amount: summary.assetAllocation.bond.value },
    { name: LABELS.structured, value: summary.assetAllocation.structured.percentage, amount: summary.assetAllocation.structured.value },
  ];

  const currencySymbols: Record<string, string> = {
    USD: 'US$',
    TWD: 'NT$',
    HKD: 'HK$',
    CNY: '¥',
    JPY: '¥',
  };

  const formatCurrency = (value: number) => {
    const symbol = currencySymbols[summary.currency] || summary.currency + ' ';
    return `${symbol}${formatAmount(value, 0)}`;
  };

  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-card border rounded-lg p-3 shadow-lg">
          <p className="font-medium">{payload[0].name}</p>
          <p className="text-sm text-muted-foreground">
            {formatCurrency(payload[0].payload.amount)}
          </p>
          <p className="text-sm font-medium text-primary">
            {payload[0].value.toFixed(1)}%
          </p>
        </div>
      );
    }
    return null;
  };

  const colorKeys: (keyof typeof DEFAULT_COLORS)[] = ['stock', 'bond', 'structured'];

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold">資產配置</h3>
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
              {colorKeys.map((key) => (
                <div key={key} className="flex items-center justify-between">
                  <span className="text-sm">{LABELS[key]}</span>
                  <input
                    type="color"
                    value={customColors[key]}
                    onChange={(e) => handleColorChange(key, e.target.value)}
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
      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={80}
              outerRadius={120}
              paddingAngle={2}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={customColors[colorKeys[index]]} />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value, entry: any) => (
                <span className="text-sm">
                  {value} <span className="text-muted-foreground">({entry.payload.value.toFixed(1)}%)</span>
                </span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
