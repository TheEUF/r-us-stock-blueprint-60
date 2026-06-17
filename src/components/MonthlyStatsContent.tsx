import React, { useMemo } from 'react';
import { useHistoricalPrice } from '@/hooks/useHistoricalPrice';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Loader2 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface MonthlyStatsContentProps {
  symbol?: string;
}

interface MonthlyStats {
  month: number;
  monthName: string;
  winRate: number;
  avgReturn: number;
  returns: number[];
}

interface YearlyMonthlyReturn {
  year: number;
  monthlyReturns: (number | null)[];
}

const MONTH_NAMES = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];

const MonthlyStatsContent: React.FC<MonthlyStatsContentProps> = ({ symbol }) => {
  const { data: priceData, isLoading, error } = useHistoricalPrice(symbol || '');

  // 計算月度統計數據
  const monthlyStats = useMemo<MonthlyStats[]>(() => {
    if (!priceData || !priceData.historical || priceData.historical.length === 0) {
      return [];
    }

    const historical = priceData.historical;
    const monthlyReturns: { [key: number]: number[] } = {};

    // 初始化 12 個月的數組
    for (let i = 0; i < 12; i++) {
      monthlyReturns[i] = [];
    }

    // 按月份分組計算漲跌幅
    const monthlyPrices: { [key: string]: { open: number; close: number; firstDate: Date } } = {};

    // 先按日期排序（從舊到新）
    const sortedHistorical = [...historical].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    sortedHistorical.forEach(item => {
      const date = new Date(item.date);
      const yearMonth = `${date.getFullYear()}-${date.getMonth()}`;
      
      if (!monthlyPrices[yearMonth]) {
        monthlyPrices[yearMonth] = { 
          open: item.open, 
          close: item.close,
          firstDate: date
        };
      } else {
        // 更新該月的收盤價（最新的日期）
        if (date > monthlyPrices[yearMonth].firstDate) {
          monthlyPrices[yearMonth].close = item.close;
        }
      }
    });

    // 計算每個月的漲跌幅
    Object.keys(monthlyPrices).forEach(yearMonth => {
      const [year, monthStr] = yearMonth.split('-');
      const month = parseInt(monthStr);
      const { open, close } = monthlyPrices[yearMonth];
      
      if (open && close && open !== 0) {
        const returnPct = ((close - open) / open) * 100;
        monthlyReturns[month].push(returnPct);
      }
    });

    // 計算每個月的統計數據
    return Array.from({ length: 12 }, (_, i) => {
      const returns = monthlyReturns[i];
      const winCount = returns.filter(r => r > 0).length;
      const totalCount = returns.length;
      const winRate = totalCount > 0 ? (winCount / totalCount) * 100 : 0;
      const avgReturn = returns.length > 0 
        ? returns.reduce((sum, r) => sum + r, 0) / returns.length 
        : 0;

      return {
        month: i + 1,
        monthName: MONTH_NAMES[i],
        winRate: parseFloat(winRate.toFixed(0)),
        avgReturn: parseFloat(avgReturn.toFixed(1)),
        returns
      };
    });
  }, [priceData]);

  // 計算每年每月的漲跌幅
  const yearlyMonthlyReturns = useMemo<YearlyMonthlyReturn[]>(() => {
    if (!priceData || !priceData.historical || priceData.historical.length === 0) {
      return [];
    }

    const historical = priceData.historical;
    const monthlyPrices: { [key: string]: { open: number; close: number; firstDate: Date } } = {};

    // 先按日期排序（從舊到新）
    const sortedHistorical = [...historical].sort((a, b) => 
      new Date(a.date).getTime() - new Date(b.date).getTime()
    );

    sortedHistorical.forEach(item => {
      const date = new Date(item.date);
      const year = date.getFullYear();
      const month = date.getMonth();
      const yearMonth = `${year}-${month}`;
      
      if (!monthlyPrices[yearMonth]) {
        monthlyPrices[yearMonth] = { 
          open: item.open, 
          close: item.close,
          firstDate: date
        };
      } else {
        // 更新該月的收盤價（最新的日期）
        if (date > monthlyPrices[yearMonth].firstDate) {
          monthlyPrices[yearMonth].close = item.close;
        }
      }
    });

    // 按年份組織數據
    const yearlyData: { [key: number]: (number | null)[] } = {};
    
    Object.keys(monthlyPrices).forEach(yearMonth => {
      const [yearStr, monthStr] = yearMonth.split('-');
      const year = parseInt(yearStr);
      const month = parseInt(monthStr);
      const { open, close } = monthlyPrices[yearMonth];
      
      if (!yearlyData[year]) {
        yearlyData[year] = Array(12).fill(null);
      }
      
      if (open && close && open !== 0) {
        const returnPct = ((close - open) / open) * 100;
        yearlyData[year][month] = parseFloat(returnPct.toFixed(1));
      }
    });

    // 轉換為數組並排序
    return Object.keys(yearlyData)
      .map(year => ({
        year: parseInt(year),
        monthlyReturns: yearlyData[parseInt(year)]
      }))
      .sort((a, b) => b.year - a.year);
  }, [priceData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入季節性數據</div>;
  }

  if (monthlyStats.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  return (
    <div className="space-y-6">
      {/* 月份漲跌統計 */}
      <div>
        <h3 className="text-lg font-semibold mb-4">月份漲跌統計</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-12 gap-4">
          {monthlyStats.map((stat) => (
            <Card key={stat.month} className="text-center">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">{stat.monthName}</CardTitle>
              </CardHeader>
              <CardContent>
                {/* 圓形進度圖 */}
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="#e5e7eb"
                      strokeWidth="8"
                      fill="none"
                    />
                    <circle
                      cx="40"
                      cy="40"
                      r="35"
                      stroke="#ef4444"
                      strokeWidth="8"
                      fill="none"
                      strokeDasharray={`${(stat.winRate / 100) * 220} 220`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-sm font-bold">{stat.winRate}%</span>
                  </div>
                </div>
                <div className="text-xs text-gray-500">平均漲幅</div>
                <div className={`text-lg font-bold ${stat.avgReturn >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.avgReturn >= 0 ? '+' : ''}{stat.avgReturn}%
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* 月平均漲跌直條圖 */}
      <Card>
        <CardHeader>
          <CardTitle>月平均漲跌直條圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={monthlyStats}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="monthName" />
              <YAxis label={{ value: '平均漲跌幅 (%)', angle: -90, position: 'insideLeft' }} />
              <Tooltip 
                formatter={(value: number) => `${value.toFixed(1)}%`}
                labelFormatter={(label) => `月份: ${label}`}
              />
              <Bar dataKey="avgReturn" name="平均漲跌幅">
                {monthlyStats.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.avgReturn >= 0 ? '#ef4444' : '#10b981'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 每月漲跌表格 */}
      <Card>
        <CardHeader>
          <CardTitle>每月漲跌表格</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="sticky left-0 bg-white z-10">年份</TableHead>
                  {MONTH_NAMES.map((month, index) => (
                    <TableHead key={index} className="text-center">{month}</TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {yearlyMonthlyReturns.map((yearData) => (
                  <TableRow key={yearData.year}>
                    <TableCell className="sticky left-0 bg-white z-10 font-medium">
                      {yearData.year}
                    </TableCell>
                    {yearData.monthlyReturns.map((returnVal, monthIndex) => (
                      <TableCell 
                        key={monthIndex} 
                        className={`text-center ${
                          returnVal === null 
                            ? 'text-gray-400' 
                            : returnVal >= 0 
                              ? 'text-red-600' 
                              : 'text-green-600'
                        }`}
                      >
                        {returnVal === null 
                          ? '-' 
                          : `${returnVal >= 0 ? '+' : ''}${returnVal}%`
                        }
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default MonthlyStatsContent;

