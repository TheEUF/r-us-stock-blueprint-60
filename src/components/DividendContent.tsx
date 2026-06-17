import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ComposedChart } from 'recharts';

interface DividendContentProps {
  symbol?: string;
}

// Mock dividend data
const getDividendData = () => {
  return [
    { quarter: '2025/Q1', cashDividend: 0.24, growthRate: 2.1, stockSplit: '-' },
    { quarter: '2024/Q4', cashDividend: 0.24, growthRate: 0.0, stockSplit: '-' },
    { quarter: '2024/Q3', cashDividend: 0.24, growthRate: 4.3, stockSplit: '-' },
    { quarter: '2024/Q2', cashDividend: 0.23, growthRate: -4.2, stockSplit: '-' },
    { quarter: '2024/Q1', cashDividend: 0.24, growthRate: 4.3, stockSplit: '-' },
    { quarter: '2023/Q4', cashDividend: 0.23, growthRate: -4.2, stockSplit: '-' },
    { quarter: '2023/Q3', cashDividend: 0.24, growthRate: 9.1, stockSplit: '-' },
    { quarter: '2023/Q2', cashDividend: 0.22, growthRate: -8.3, stockSplit: '-' },
    { quarter: '2023/Q1', cashDividend: 0.24, growthRate: 9.1, stockSplit: '-' },
    { quarter: '2022/Q4', cashDividend: 0.22, growthRate: -8.3, stockSplit: '4:1' },
    { quarter: '2022/Q3', cashDividend: 0.88, growthRate: 4.8, stockSplit: '-' },
    { quarter: '2022/Q2', cashDividend: 0.84, growthRate: -3.4, stockSplit: '-' },
    { quarter: '2022/Q1', cashDividend: 0.87, growthRate: 6.1, stockSplit: '-' },
    { quarter: '2021/Q4', cashDividend: 0.82, growthRate: 7.9, stockSplit: '-' },
    { quarter: '2021/Q3', cashDividend: 0.76, growthRate: 11.8, stockSplit: '-' },
  ];
};

const DividendContent: React.FC<DividendContentProps> = ({ symbol = "AAPL" }) => {
  const dividendData = getDividendData();

  const getChangeColor = (value: number) => {
    return value >= 0 ? 'text-green-600' : 'text-red-600';
  };

  const formatValue = (value: number, type: 'currency' | 'percentage' = 'currency') => {
    if (type === 'percentage') {
      return value >= 0 ? `+${value.toFixed(1)}%` : `${value.toFixed(1)}%`;
    }
    return `$${value.toFixed(2)}`;
  };

  return (
    <div className="space-y-6">
      {/* Chart Legend */}
      <div className="flex items-center gap-4 text-sm">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary rounded"></div>
          <span>現金股利</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-purple-500 rounded"></div>
          <span>增長率</span>
        </div>
      </div>

      {/* Chart */}
      <Card>
        <CardHeader className="pb-2">
          <div className="flex justify-between items-center">
            <CardTitle className="text-lg">現金股利趨勢</CardTitle>
            <span className="text-sm text-muted-foreground">美元</span>
          </div>
        </CardHeader>
        <CardContent className="p-4">
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={dividendData.slice(0, 10).reverse()}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis 
                  dataKey="quarter" 
                  stroke="hsl(var(--foreground))"
                  fontSize={12}
                />
                <YAxis 
                  yAxisId="left"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <YAxis 
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--muted-foreground))"
                  fontSize={12}
                />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'hsl(var(--background))',
                    border: '1px solid hsl(var(--border))',
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  }}
                  formatter={(value, name) => {
                    if (name === '現金股利 ($)') {
                      return [`$${value}`, name];
                    }
                    return [`${value}%`, name];
                  }}
                />
                <Bar 
                  yAxisId="left"
                  dataKey="cashDividend" 
                  fill="hsl(var(--primary))"
                  name="現金股利 ($)"
                  radius={[4, 4, 0, 0]}
                />
                <Line 
                  yAxisId="right"
                  type="monotone" 
                  dataKey="growthRate" 
                  stroke="#9E5CC3"
                  strokeWidth={3}
                  name="增長率 (%)"
                  dot={{ fill: '#9E5CC3', strokeWidth: 2, r: 4 }}
                />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Dividend Details Table */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">除權息明細</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow className="bg-muted/50">
                <TableHead className="text-foreground">日期</TableHead>
                <TableHead className="text-foreground">現金股利</TableHead>
                <TableHead className="text-foreground">股票分割</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dividendData.map((data, index) => (
                <TableRow key={index}>
                  <TableCell className="font-medium">{data.quarter}</TableCell>
                  <TableCell className="font-medium text-primary">
                    {formatValue(data.cashDividend)}
                  </TableCell>
                  <TableCell className="text-muted-foreground">{data.stockSplit}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

export default DividendContent;