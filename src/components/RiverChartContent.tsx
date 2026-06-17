import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { AreaChart, Area, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart, ReferenceLine } from 'recharts';
import { Info } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Tooltip as TooltipComponent, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface RiverChartContentProps {
  symbol?: string;
}

// Mock valuation data with river chart zones
const getValuationData = () => {
  return [
    { date: '2021-01', price: 142.5, expensive: 220, reasonableHigh: 200, reasonableLow: 160, cheap: 140 },
    { date: '2021-04', price: 134.8, expensive: 225, reasonableHigh: 205, reasonableLow: 165, cheap: 145 },
    { date: '2021-07', price: 145.6, expensive: 230, reasonableHigh: 210, reasonableLow: 170, cheap: 150 },
    { date: '2021-10', price: 149.8, expensive: 235, reasonableHigh: 215, reasonableLow: 175, cheap: 155 },
    { date: '2022-01', price: 174.8, expensive: 240, reasonableHigh: 220, reasonableLow: 180, cheap: 160 },
    { date: '2022-04', price: 163.6, expensive: 245, reasonableHigh: 225, reasonableLow: 185, cheap: 165 },
    { date: '2022-07', price: 156.8, expensive: 250, reasonableHigh: 230, reasonableLow: 190, cheap: 170 },
    { date: '2022-10', price: 138.4, expensive: 255, reasonableHigh: 235, reasonableLow: 195, cheap: 175 },
    { date: '2023-01', price: 144.3, expensive: 260, reasonableHigh: 240, reasonableLow: 200, cheap: 180 },
    { date: '2023-04', price: 169.7, expensive: 265, reasonableHigh: 245, reasonableLow: 205, cheap: 185 },
    { date: '2023-07', price: 193.8, expensive: 270, reasonableHigh: 250, reasonableLow: 210, cheap: 190 },
    { date: '2023-10', price: 170.3, expensive: 275, reasonableHigh: 255, reasonableLow: 215, cheap: 195 },
    { date: '2024-01', price: 185.6, expensive: 280, reasonableHigh: 260, reasonableLow: 220, cheap: 200 },
    { date: '2024-04', price: 169.1, expensive: 285, reasonableHigh: 265, reasonableLow: 225, cheap: 205 },
    { date: '2024-07', price: 224.3, expensive: 290, reasonableHigh: 270, reasonableLow: 230, cheap: 210 },
    { date: '2024-10', price: 229.9, expensive: 295, reasonableHigh: 275, reasonableLow: 235, cheap: 215 },
    { date: '2025-01', price: 182.3, expensive: 300, reasonableHigh: 280, reasonableLow: 240, cheap: 220 },
  ];
};

// Mock valuation methods data
const getValuationMethods = () => {
  return [
    {
      method: "綜合評價",
      range: [147.77, 259.22],
      result: ">合理",
      formula: "基於多種估值方法的加權平均"
    },
    {
      method: "營業收入比法",
      range: [147.77, 259.22],
      result: ">合理",
      formula: "P/S = 市值 / 年營業收入"
    },
    {
      method: "本益比法",
      range: [160.50, 225.80],
      result: "<合理",
      formula: "P/E = 股價 / 每股盈餘"
    },
    {
      method: "現金流比法",
      range: [175.30, 245.60],
      result: "=合理",
      formula: "P/CF = 市值 / 自由現金流"
    },
    {
      method: "股息折現模型",
      range: [140.20, 200.40],
      result: ">合理",
      formula: "DDM = 未來股息的現值總和"
    }
  ];
};

const RiverChartContent: React.FC<RiverChartContentProps> = ({ symbol = "AAPL" }) => {
  const valuationData = getValuationData();
  const valuationMethods = getValuationMethods();
  const currentPrice = 182.3;

  // Determine current valuation zone
  const getCurrentZone = (price: number) => {
    const latest = valuationData[valuationData.length - 1];
    if (price >= latest.reasonableHigh) return "昂貴";
    if (price >= latest.reasonableLow) return "合理偏高";
    if (price >= latest.cheap) return "合理偏低";
    return "便宜";
  };

  const currentZone = getCurrentZone(currentPrice);

  const getResultColor = (result: string) => {
    switch (result) {
      case ">合理": return "text-red-500";
      case "<合理": return "text-green-500";
      case "=合理": return "text-primary";
      default: return "text-foreground";
    }
  };

  const formatRange = (range: number[]) => {
    return `${range[0].toFixed(2)} – ${range[1].toFixed(2)}`;
  };

  return (
    <div className="space-y-6">
      {/* River Chart */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">估值河流圖（過去3年資料）</CardTitle>
            <span className="text-sm text-muted-foreground">美元</span>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="h-96">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={valuationData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="date" 
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                />
                <YAxis 
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                  domain={['dataMin - 20', 'dataMax + 20']}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                  formatter={(value, name) => [`$${value}`, name]}
                />
                
                {/* River areas */}
                <Area
                  type="monotone"
                  dataKey="expensive"
                  stackId="1"
                  stroke="#DC2626"
                  fill="#DC2626"
                  fillOpacity={0.3}
                  name="昂貴"
                />
                <Area
                  type="monotone"
                  dataKey="reasonableHigh"
                  stackId="1"
                  stroke="#F59E0B"
                  fill="#F59E0B"
                  fillOpacity={0.3}
                  name="合理偏高"
                />
                <Area
                  type="monotone"
                  dataKey="reasonableLow"
                  stackId="1"
                  stroke="#22C55E"
                  fill="#22C55E"
                  fillOpacity={0.3}
                  name="合理偏低"
                />
                <Area
                  type="monotone"
                  dataKey="cheap"
                  stackId="1"
                  stroke="#3B82F6"
                  fill="#3B82F6"
                  fillOpacity={0.3}
                  name="便宜"
                />

                {/* Price line */}
                <Line
                  type="monotone"
                  dataKey="price"
                  stroke="hsl(var(--foreground))"
                  strokeWidth={3}
                  name="收盤價"
                  dot={{ fill: 'hsl(var(--foreground))', strokeWidth: 2, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Current Valuation Comment */}
      <Card className="bg-muted/30">
        <CardContent className="p-4">
          <div className="text-center">
            <p className="text-sm text-muted-foreground mb-1">目前股價的河流區間是：</p>
            <p className="text-xl font-bold text-primary">{currentZone}</p>
            <p className="text-sm text-muted-foreground mt-1">當前股價：${currentPrice}</p>
          </div>
        </CardContent>
      </Card>

      {/* Valuation Methods Cards */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold">估值方法</h3>
        {valuationMethods.map((method, index) => (
          <Card key={index} className="rounded-2xl">
            <CardContent className="p-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-foreground">{method.method}</h4>
                  <TooltipProvider>
                    <TooltipComponent>
                      <TooltipTrigger asChild>
                        <Button variant="ghost" size="icon" className="h-6 w-6">
                          <Info className="h-4 w-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p className="max-w-xs">{method.formula}</p>
                      </TooltipContent>
                    </TooltipComponent>
                  </TooltipProvider>
                </div>
                <p className="text-sm text-muted-foreground">
                  合理區間：${formatRange(method.range)}
                </p>
                <p className={`text-lg font-bold ${getResultColor(method.result)}`}>
                  {method.result}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default RiverChartContent;