/**
 * FinancialReportContent 組件
 * 顯示股票的財務報表（損益表、現金流量表、財務比率表、資產負債表）
 * 
 * 損益表包含三個子分頁：
 * 1. 營業總收入（Revenue）
 * 2. 營業利益（Operating Income）
 * 3. 稅前純益（Income Before Tax）
 * 
 * 每個子分頁包含：
 * - 趨勢圖（柱狀圖 + QoQ 折線圖）
 * - 最近 5 季資料卡片
 * - 財報明細表（歷史季度資料）
 */

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useIncomeStatement } from '../hooks/useIncomeStatement';
import { useCashFlowStatement } from '../hooks/useCashFlowStatement';
import { useBalanceSheet } from '../hooks/useBalanceSheet';
import { useFinancialRatios } from '../hooks/useFinancialRatios';
import { Loader2 } from 'lucide-react';
import { ComposedChart, BarChart, Bar, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { IncomeStatement, CashFlowStatement, BalanceSheet } from '../models/financial';
import { useColorMode } from '@/contexts/ColorModeContext';

interface FinancialReportContentProps {
  symbol: string;
}

/**
 * 格式化大數字（億）
 */
const formatBillion = (num: number): string => {
  return `${(num / 1e8).toFixed(2)} 億`;
};

/**
 * 格式化百分比
 */
const formatPercentage = (num: number | null): string => {
  if (num === null || num === undefined) return '-';
  const sign = num >= 0 ? '+' : '';
  return `${sign}${num.toFixed(2)}%`;
};

/**
 * 計算 QoQ 成長率
 */
const calculateQoQ = (current: number, previous: number | undefined): number | null => {
  if (!previous || previous === 0) return null;
  return ((current - previous) / previous) * 100;
};

/**
 * 格式化季度顯示（如 2024/Q2）
 */
const formatQuarter = (date: string): string => {
  const year = date.substring(0, 4);
  const month = parseInt(date.substring(5, 7));
  const quarter = Math.ceil(month / 3);
  return `${year}/Q${quarter}`;
};

/**
 * 損益表指標組件
 */
interface IncomeStatementMetricProps {
  symbol: string;
  metricKey: 'revenue' | 'operatingIncome' | 'incomeBeforeTax';
  metricLabel: string;
}

const IncomeStatementMetric: React.FC<IncomeStatementMetricProps> = ({ symbol, metricKey, metricLabel }) => {
  const { data, isLoading, isError, error } = useIncomeStatement(symbol, 'quarter', 20);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-2 text-gray-600">載入中...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-12 text-red-500">
        載入失敗: {error?.message || '未知錯誤'}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500">
        暫無資料
      </div>
    );
  }

  // 反轉資料順序（從舊到新）
  const reversedData = [...data].reverse();

  // 準備趋勢圖資料（取 6 季資料來計算 QoQ，但只顯示最近 5 季）
  const chartData = reversedData.slice(-6).map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: value / 1e8, // 轉換為億
      qoq: qoq,
      displayValue: formatBillion(value),
      displayQoQ: formatPercentage(qoq),
    };
  }).slice(1); // 移除第一筆（最舊的一季），只保留最近 5 季

  // 準備最近 5 季資料卡片
  const recentQuarters = reversedData.slice(-5).map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: formatBillion(value),
      qoq: qoq,
      displayQoQ: formatPercentage(qoq),
    };
  }); // 按時間序從左到右排列（舊→新）

  // 準備財報明細表資料（所有季度）
  const tableData = reversedData.map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: formatBillion(value),
      qoq: qoq,
      displayQoQ: formatPercentage(qoq),
    };
  }).reverse(); // 反轉以顯示最新的在前

  return (
    <div className="space-y-6">
      {/* 趨勢圖 */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-4">{metricLabel}趨勢</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '億', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: '%', angle: 90, position: 'insideRight' }} />
              <Tooltip 
                formatter={(value: any, name: string) => {
                  if (name === '營業總收入') return `${value.toFixed(0)} 億`;
                  if (name === 'QoQ') return `${value?.toFixed(2)}%`;
                  return value;
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="value" fill="#60a5fa" name={metricLabel} />
              <Line yAxisId="right" type="monotone" dataKey="qoq" stroke="#f87171" name="QoQ" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季資料卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {recentQuarters.map((quarter, index) => (
          <Card key={index} className="bg-white">
            <CardContent className="pt-6">
              <div className="text-sm text-gray-500 mb-2">{quarter.quarter}</div>
              <div className="text-xl font-semibold mb-1">{metricLabel}</div>
              <div className="text-2xl font-bold mb-2">{quarter.value}</div>
              <div className={`text-sm ${quarter.qoq !== null ? getStockColorClass(quarter.qoq >= 0) : 'text-gray-500'}`}>
                QoQ {quarter.displayQoQ}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-4">財報明細</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>年季</TableHead>
                  <TableHead className="text-right">{metricLabel}</TableHead>
                  <TableHead className="text-right">QoQ(%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{row.quarter}</TableCell>
                    <TableCell className="text-right">{row.value}</TableCell>
                    <TableCell className={`text-right ${row.qoq !== null ? getStockColorClass(row.qoq >= 0) : 'text-gray-500'}`}>
                      {row.displayQoQ}
                    </TableCell>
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

/**
 * 現金流量表指標組件
 */
interface CashFlowStatementMetricProps {
  symbol: string;
  metricKey: 'netCashProvidedByOperatingActivities' | 'netCashUsedForInvestingActivites' | 'netCashUsedProvidedByFinancingActivities';
  metricLabel: string;
}

const CashFlowStatementMetric: React.FC<CashFlowStatementMetricProps> = ({ symbol, metricKey, metricLabel }) => {
  const { data, isLoading, isError, error } = useCashFlowStatement(symbol, 'quarter', 20);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
        <span className="ml-2 text-gray-600">載入中...</span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center py-12 text-red-500">
        載入失敗: {error?.message || '未知錯誤'}
      </div>
    );
  }

  if (!data || data.length === 0) {
    return (
      <div className="flex items-center justify-center py-12 text-gray-500">
        暫無資料
      </div>
    );
  }

  // 反轉資料順序（從舊到新）
  const reversedData = [...data].reverse();

  // 準備趋勢圖資料（取 6 季資料來計算 QoQ，但只顯示最近 5 季）
  const chartData = reversedData.slice(-6).map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: value / 1e8, // 轉換為億
      qoq: qoq,
      displayValue: formatBillion(value),
      displayQoQ: formatPercentage(qoq),
    };
  }).slice(1); // 移除第一筆（最舊的一季），只保留最近 5 季

  // 準備最近 5 季資料卡片
  const recentQuarters = reversedData.slice(-5).map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: formatBillion(value),
      qoq: qoq,
      displayQoQ: formatPercentage(qoq),
    };
  }); // 按時間序從左到右排列（舊→新）

  // 準備財報明細表資料（所有季度）
  const tableData = reversedData.map((item, index, array) => {
    const value = item[metricKey] as number;
    const previousValue = index > 0 ? (array[index - 1][metricKey] as number) : undefined;
    const qoq = calculateQoQ(value, previousValue);

    return {
      quarter: formatQuarter(item.date),
      value: formatBillion(value),
      qoq: qoq,
      displayQoQ: formatPercentage(qoq),
    };
  }).reverse(); // 反轉以顯示最新的在前

  return (
    <div className="space-y-6">
      {/* 趨勢圖 */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-4">{metricLabel}趨勢</h3>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '億', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: '%', angle: 90, position: 'insideRight' }} />
              <Tooltip 
                formatter={(value: any, name: string) => {
                  if (name === metricLabel) return `${value.toFixed(0)} 億`;
                  if (name === 'QoQ') return `${value?.toFixed(2)}%`;
                  return value;
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="value" fill="#60a5fa" name={metricLabel} />
              <Line yAxisId="right" type="monotone" dataKey="qoq" stroke="#f87171" name="QoQ" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季資料卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {recentQuarters.map((quarter, index) => (
          <Card key={index} className="bg-white">
            <CardContent className="pt-6">
              <div className="text-sm text-gray-500 mb-2">{quarter.quarter}</div>
              <div className="text-xl font-semibold mb-1">{metricLabel}</div>
              <div className="text-2xl font-bold mb-2">{quarter.value}</div>
              <div className={`text-sm ${quarter.qoq !== null ? getStockColorClass(quarter.qoq >= 0) : 'text-gray-500'}`}>
                QoQ {quarter.displayQoQ}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardContent className="pt-6">
          <h3 className="text-lg font-semibold mb-4">現金流量明細</h3>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>年季</TableHead>
                  <TableHead className="text-right">{metricLabel}</TableHead>
                  <TableHead className="text-right">QoQ(%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{row.quarter}</TableCell>
                    <TableCell className="text-right">{row.value}</TableCell>
                    <TableCell className={`text-right ${row.qoq !== null ? getStockColorClass(row.qoq >= 0) : 'text-gray-500'}`}>
                      {row.displayQoQ}
                    </TableCell>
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

// ============= 財務比率表的指標組件 =============

/**
 * EPS 指標組件
 */
const EPSMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: incomeData, isLoading, error } = useIncomeStatement(symbol, 'quarter', 20);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">載入中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-red-500">無法載入 EPS 資料</div>
      </div>
    );
  }

  if (!incomeData || incomeData.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">無 EPS 資料</div>
      </div>
    );
  }

  // 取得最近 8 季的資料（用於圖表）
  const last8Quarters = incomeData.slice(0, 8).reverse();

  // 計算 QoQ 增長率
  const chartData = last8Quarters.map((item, index) => {
    const eps = item.eps || 0;
    let qoq: number | null = null;

    if (index > 0) {
      const prevEps = last8Quarters[index - 1].eps || 0;
      if (prevEps !== 0) {
        qoq = ((eps - prevEps) / Math.abs(prevEps)) * 100;
      }
    }

    return {
      quarter: formatQuarter(item.date),
      eps,
      qoq,
    };
  });

  // 最近 5 季的資料（用於卡片）
  const last5Quarters = incomeData.slice(0, 5);

  // 計算表格資料
  const tableData = incomeData.map((item, index) => {
    const eps = item.eps || 0;
    let qoq: number | null = null;
    let displayQoQ = '-';

    if (index > 0 && index < incomeData.length) {
      const prevEps = incomeData[index - 1].eps || 0;
      if (prevEps !== 0) {
        qoq = ((eps - prevEps) / Math.abs(prevEps)) * 100;
        displayQoQ = `${qoq >= 0 ? '+' : ''}${qoq.toFixed(2)}%`;
      }
    }

    return {
      quarter: formatQuarter(item.date),
      value: `$${eps.toFixed(2)}`,
      qoq,
      displayQoQ,
    };
  });

  return (
    <div className="space-y-6">
      {/* 趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>EPS 趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis yAxisId="left" label={{ value: 'EPS ($)', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="eps" fill="#3b82f6" name="EPS" />
                <Line yAxisId="right" type="monotone" dataKey="qoq" stroke="#ef4444" name="QoQ %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => {
          const eps = item.eps || 0;
          let qoq: number | null = null;

          if (index > 0) {
            const prevEps = last5Quarters[index - 1].eps || 0;
            if (prevEps !== 0) {
              qoq = ((eps - prevEps) / Math.abs(prevEps)) * 100;
            }
          }

          return (
            <Card key={formatQuarter(item.date)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">{formatQuarter(item.date)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">${eps.toFixed(2)}</div>
                {qoq !== null && (
                  <div className={`text-sm mt-1 ${getStockColorClass(qoq >= 0)}`}>
                    {qoq >= 0 ? '+' : ''}{qoq.toFixed(2)}% QoQ
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>EPS 財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>季度</TableHead>
                  <TableHead className="text-right">EPS ($)</TableHead>
                  <TableHead className="text-right">QoQ %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{row.quarter}</TableCell>
                    <TableCell className="text-right">{row.value}</TableCell>
                    <TableCell className={`text-right ${row.qoq !== null ? getStockColorClass(row.qoq >= 0) : 'text-gray-500'}`}>
                      {row.displayQoQ}
                    </TableCell>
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

/**
 * 流動比率指標組件
 */
const CurrentRatioMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: balanceData, isLoading, error } = useBalanceSheet(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">載入中...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-red-500">無法載入流動比率資料</div>
      </div>
    );
  }

  if (!balanceData || balanceData.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-gray-500">無流動比率資料</div>
      </div>
    );
  }

  // 取得最近 8 季的資料（用於圖表）
  const last8Quarters = balanceData.slice(0, 8).reverse();

  // 計算流動比率和 QoQ 增長率
  const chartData = last8Quarters.map((item, index) => {
    const currentRatio = item.totalCurrentAssets && item.totalCurrentLiabilities
      ? item.totalCurrentAssets / item.totalCurrentLiabilities
      : 0;
    let qoq: number | null = null;

    if (index > 0) {
      const prevItem = last8Quarters[index - 1];
      const prevRatio = prevItem.totalCurrentAssets && prevItem.totalCurrentLiabilities
        ? prevItem.totalCurrentAssets / prevItem.totalCurrentLiabilities
        : 0;
      if (prevRatio !== 0) {
        qoq = ((currentRatio - prevRatio) / Math.abs(prevRatio)) * 100;
      }
    }

    return {
      quarter: formatQuarter(item.date),
      currentRatio,
      qoq,
    };
  });

  // 最近 5 季的資料（用於卡片）
  const last5Quarters = balanceData.slice(0, 5);

  // 計算表格資料
  const tableData = balanceData.map((item, index) => {
    const currentRatio = item.totalCurrentAssets && item.totalCurrentLiabilities
      ? item.totalCurrentAssets / item.totalCurrentLiabilities
      : 0;
    let qoq: number | null = null;
    let displayQoQ = '-';

    if (index > 0 && index < balanceData.length) {
      const prevItem = balanceData[index - 1];
      const prevRatio = prevItem.totalCurrentAssets && prevItem.totalCurrentLiabilities
        ? prevItem.totalCurrentAssets / prevItem.totalCurrentLiabilities
        : 0;
      if (prevRatio !== 0) {
        qoq = ((currentRatio - prevRatio) / Math.abs(prevRatio)) * 100;
        displayQoQ = `${qoq >= 0 ? '+' : ''}${qoq.toFixed(2)}%`;
      }
    }

    return {
      quarter: formatQuarter(item.date),
      currentAssets: item.totalCurrentAssets,
      currentLiabilities: item.totalCurrentLiabilities,
      value: currentRatio.toFixed(2),
      qoq,
      displayQoQ,
    };
  });

  return (
    <div className="space-y-6">
      {/* 趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>流動比率趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <ComposedChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="quarter" />
                <YAxis yAxisId="left" label={{ value: '流動比率', angle: -90, position: 'insideLeft' }} />
                <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="currentRatio" fill="#10b981" name="流動比率" />
                <Line yAxisId="right" type="monotone" dataKey="qoq" stroke="#ef4444" name="QoQ %" />
              </ComposedChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => {
          const currentRatio = item.totalCurrentAssets && item.totalCurrentLiabilities
            ? item.totalCurrentAssets / item.totalCurrentLiabilities
            : 0;
          let qoq: number | null = null;

          if (index > 0) {
            const prevItem = last5Quarters[index - 1];
            const prevRatio = prevItem.totalCurrentAssets && prevItem.totalCurrentLiabilities
              ? prevItem.totalCurrentAssets / prevItem.totalCurrentLiabilities
              : 0;
            if (prevRatio !== 0) {
              qoq = ((currentRatio - prevRatio) / Math.abs(prevRatio)) * 100;
            }
          }

          return (
            <Card key={formatQuarter(item.date)}>
              <CardHeader className="pb-2">
                <CardTitle className="text-sm font-medium text-gray-500">{formatQuarter(item.date)}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{currentRatio.toFixed(2)}</div>
                {qoq !== null && (
                  <div className={`text-sm mt-1 ${getStockColorClass(qoq >= 0)}`}>
                    {qoq >= 0 ? '+' : ''}{qoq.toFixed(2)}% QoQ
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>流動比率財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>季度</TableHead>
                  <TableHead className="text-right">流動資產</TableHead>
                  <TableHead className="text-right">流動負債</TableHead>
                  <TableHead className="text-right">流動比率</TableHead>
                  <TableHead className="text-right">QoQ %</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {tableData.map((row, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{row.quarter}</TableCell>
                    <TableCell className="text-right">${(row.currentAssets / 1000000).toFixed(0)}M</TableCell>
                    <TableCell className="text-right">${(row.currentLiabilities / 1000000).toFixed(0)}M</TableCell>
                    <TableCell className="text-right">{row.value}</TableCell>
                    <TableCell className={`text-right ${row.qoq !== null ? getStockColorClass(row.qoq >= 0) : 'text-gray-500'}`}>
                      {row.displayQoQ}
                    </TableCell>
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

// 毛利率/淨利率組件
const ProfitMarginMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: incomeData, isLoading, error } = useIncomeStatement(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) return <div className="text-center py-8">載入中...</div>;
  if (error) return <div className="text-center py-8 text-red-500">無法載入毛利率/淨利率資料</div>;
  if (!incomeData || incomeData.length === 0) return <div className="text-center py-8">無資料</div>;

  // 取最近 5 季資料
  const last5Quarters = incomeData.slice(0, 5);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last5Quarters].reverse().map((item) => ({
    quarter: `${item.calendarYear}/${item.period}`,
    grossProfitRatio: parseFloat(((item.grossProfitRatio || 0) * 100).toFixed(1)),
    netIncomeRatio: parseFloat(((item.netIncomeRatio || 0) * 100).toFixed(1)),
  }));

  return (
    <div className="space-y-6">
      {/* 毛利率/淨利率長條圖 */}
      <Card>
        <CardHeader>
          <CardTitle>毛利率/淨利率長條圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis
                label={{ value: '百分比 (%)', angle: -90, position: 'insideLeft' }}
                domain={[0, 60]}
              />
              <Tooltip />
              <Legend />
              <Bar dataKey="grossProfitRatio" name="毛利率 (%)" fill="#3b82f6" />
              <Bar dataKey="netIncomeRatio" name="淨利率 (%)" fill="#a855f7" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => (
          <Card key={index}>
            <CardContent className="pt-6">
              <div className="text-center space-y-2">
                <div className="text-sm text-gray-500">
                  {item.calendarYear}/{item.period}
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-600">毛利率</div>
                  <div className="text-2xl font-bold text-blue-600">
                    {((item.grossProfitRatio || 0) * 100).toFixed(1)}%
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-xs text-gray-600">淨利率</div>
                  <div className="text-2xl font-bold text-purple-600">
                    {((item.netIncomeRatio || 0) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財務明細</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>年/季</TableHead>
                  <TableHead className="text-right">營業毛利</TableHead>
                  <TableHead className="text-right">毛利率(%)</TableHead>
                  <TableHead className="text-right">稅後淨利</TableHead>
                  <TableHead className="text-right">淨利率(%)</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {incomeData.map((item, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      {item.calendarYear}/{item.period}
                    </TableCell>
                    <TableCell className="text-right">
                      {((item.grossProfit || 0) / 1e8).toFixed(2)} 億
                    </TableCell>
                    <TableCell className="text-right text-blue-600">
                      {((item.grossProfitRatio || 0) * 100).toFixed(1)}%
                    </TableCell>
                    <TableCell className="text-right">
                      {((item.netIncome || 0) / 1e8).toFixed(2)} 億
                    </TableCell>
                    <TableCell className="text-right text-purple-600">
                      {((item.netIncomeRatio || 0) * 100).toFixed(1)}%
                    </TableCell>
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

/**
 * ROE 組件
 */
const ROEMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: ratiosData, isLoading, error } = useFinancialRatios(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入 ROE 資料</div>;
  }

  if (!ratiosData || ratiosData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 取最近 8 季資料
  const last8Quarters = ratiosData.slice(0, 8);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last8Quarters].reverse().map((item, index, array) => {
    const roe = parseFloat(((item.returnOnEquity || 0) * 100).toFixed(1));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevRoe = (array[index - 1].returnOnEquity || 0) * 100;
      if (prevRoe !== 0) {
        qoq = parseFloat((((roe - prevRoe) / Math.abs(prevRoe)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      roe,
      qoq,
    };
  });

  // 取最近 5 季資料用於卡片
  const last5Quarters = ratiosData.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* ROE 趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>ROE 趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: 'ROE (%)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="roe" name="ROE (%)" fill="#10b981" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => {
          const roe = ((item.returnOnEquity || 0) * 100).toFixed(1);
          
          // 計算 QoQ
          let qoq: string = '-';
          if (index < last5Quarters.length - 1) {
            const prevRoe = (last5Quarters[index + 1].returnOnEquity || 0) * 100;
            if (prevRoe !== 0) {
              const qoqValue = (((parseFloat(roe) - prevRoe) / Math.abs(prevRoe)) * 100).toFixed(2);
              qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
            }
          }

          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500">ROE</div>
                    <div className="text-2xl font-bold text-green-600">{roe}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">QoQ</div>
                    <div className="text-sm font-semibold">{qoq}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-green-600">ROE(%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ratiosData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-green-600">
                    {((item.returnOnEquity || 0) * 100).toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * ROA 組件
 */
const ROAMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: ratiosData, isLoading, error } = useFinancialRatios(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入 ROA 資料</div>;
  }

  if (!ratiosData || ratiosData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 取最近 8 季資料
  const last8Quarters = ratiosData.slice(0, 8);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last8Quarters].reverse().map((item, index, array) => {
    const roa = parseFloat(((item.returnOnAssets || 0) * 100).toFixed(1));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevRoa = (array[index - 1].returnOnAssets || 0) * 100;
      if (prevRoa !== 0) {
        qoq = parseFloat((((roa - prevRoa) / Math.abs(prevRoa)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      roa,
      qoq,
    };
  });

  // 取最近 5 季資料用於卡片
  const last5Quarters = ratiosData.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* ROA 趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>ROA 趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: 'ROA (%)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="roa" name="ROA (%)" fill="#f59e0b" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => {
          const roa = ((item.returnOnAssets || 0) * 100).toFixed(1);
          
          // 計算 QoQ
          let qoq: string = '-';
          if (index < last5Quarters.length - 1) {
            const prevRoa = (last5Quarters[index + 1].returnOnAssets || 0) * 100;
            if (prevRoa !== 0) {
              const qoqValue = (((parseFloat(roa) - prevRoa) / Math.abs(prevRoa)) * 100).toFixed(2);
              qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
            }
          }

          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500">ROA</div>
                    <div className="text-2xl font-bold text-amber-600">{roa}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">QoQ</div>
                    <div className="text-sm font-semibold">{qoq}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-amber-600">ROA(%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {ratiosData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-amber-600">
                    {((item.returnOnAssets || 0) * 100).toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * 總資產組件
 */
const TotalAssetsMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: balanceData, isLoading, error } = useBalanceSheet(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入總資產資料</div>;
  }

  if (!balanceData || balanceData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 過濾掉未來的財報季度（只顯示當前日期之前的季度）
  const currentDate = new Date();
  const filteredBalanceData = balanceData.filter(item => {
    const year = item.calendarYear;
    const period = item.period;
    let endMonth;
    if (period === 'Q1') endMonth = 3;
    else if (period === 'Q2') endMonth = 6;
    else if (period === 'Q3') endMonth = 9;
    else if (period === 'Q4') endMonth = 12;
    else return false;
    const quarterEndDate = new Date(year, endMonth, 0);
    return quarterEndDate <= currentDate;
  });

  // 取最近 6 季資料來計算 QoQ，但只顯示 5 季
  const last6Quarters = filteredBalanceData.slice(0, 6);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last6Quarters].reverse().map((item, index, array) => {
    const totalAssets = parseFloat((item.totalAssets / 1e8).toFixed(2));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevAssets = array[index - 1].totalAssets / 1e8;
      if (prevAssets !== 0) {
        qoq = parseFloat((((totalAssets - prevAssets) / Math.abs(prevAssets)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      totalAssets,
      qoq,
    };
  }).slice(1); // 移除第一筆（最舊的一季），只保留最近 5 季

  // 取最近 6 季資料用於卡片計算 QoQ
  const last6QuartersForCard = filteredBalanceData.slice(0, 6);
  
  // 反轉順序（從舊到新）
  const last6QuartersReversed = [...last6QuartersForCard].reverse();
  
  // 計算每一季的 QoQ（包括第一季）
  const quarterDataWithQoQ = last6QuartersReversed.map((item, index) => {
    const totalAssets = (item.totalAssets / 1e8).toFixed(2);
    let qoq: string = '-';
    
    if (index > 0) {
      const prevAssets = last6QuartersReversed[index - 1].totalAssets / 1e8;
      if (prevAssets !== 0) {
        const qoqValue = (((parseFloat(totalAssets) - prevAssets) / Math.abs(prevAssets)) * 100).toFixed(2);
        qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
      }
    }
    
    return {
      ...item,
      totalAssets,
      qoq
    };
  });
  
  // 移除最舊的一季，只顯示最近 5 季
  const last5QuartersToDisplay = quarterDataWithQoQ.slice(1);

  return (
    <div className="space-y-6">
      {/* 總資產趋勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>總資產趋勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '總資產 (億)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="totalAssets" name="總資產 (億)" fill="#3b82f6" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5QuartersToDisplay.map((item, index) => {

          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500">總資產</div>
                    <div className="text-2xl font-bold text-blue-600">{item.totalAssets} 億</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">QoQ</div>
                    <div className="text-sm font-semibold">{item.qoq}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-blue-600">總資產(億)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {balanceData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-blue-600">
                    ${(item.totalAssets / 1e8).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * 總負債組件
 */
const TotalLiabilitiesMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: balanceData, isLoading, error } = useBalanceSheet(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入總負債資料</div>;
  }

  if (!balanceData || balanceData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 過濾掉未來的財報季度（只顯示當前日期之前的季度）
  const currentDate = new Date();
  const filteredBalanceData = balanceData.filter(item => {
    const year = item.calendarYear;
    const period = item.period;
    let endMonth;
    if (period === 'Q1') endMonth = 3;
    else if (period === 'Q2') endMonth = 6;
    else if (period === 'Q3') endMonth = 9;
    else if (period === 'Q4') endMonth = 12;
    else return false;
    const quarterEndDate = new Date(year, endMonth, 0);
    return quarterEndDate <= currentDate;
  });

  // 取最近 6 季資料來計算 QoQ，但只顯示 5 季
  const last6Quarters = filteredBalanceData.slice(0, 6);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last6Quarters].reverse().map((item, index, array) => {
    const totalLiabilities = parseFloat((item.totalLiabilities / 1e8).toFixed(2));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevLiabilities = array[index - 1].totalLiabilities / 1e8;
      if (prevLiabilities !== 0) {
        qoq = parseFloat((((totalLiabilities - prevLiabilities) / Math.abs(prevLiabilities)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      totalLiabilities,
      qoq,
    };
  }).slice(1); // 移除第一筆（最舊的一季），只保留最近 5 季

  // 取最近 6 季資料用於卡片計算 QoQ
  const last6QuartersForCard = filteredBalanceData.slice(0, 6);
  
  // 反轉順序（從舊到新）
  const last6QuartersReversed = [...last6QuartersForCard].reverse();
  
  // 計算每一季的 QoQ（包括第一季）
  const quarterDataWithQoQ = last6QuartersReversed.map((item, index) => {
    const totalLiabilities = (item.totalLiabilities / 1e8).toFixed(2);
    let qoq: string = '-';
    
    if (index > 0) {
      const prevLiabilities = last6QuartersReversed[index - 1].totalLiabilities / 1e8;
      if (prevLiabilities !== 0) {
        const qoqValue = (((parseFloat(totalLiabilities) - prevLiabilities) / Math.abs(prevLiabilities)) * 100).toFixed(2);
        qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
      }
    }
    
    return {
      ...item,
      totalLiabilities,
      qoq
    };
  });
  
  // 移除最舊的一季，只顯示最近 5 季
  const last5QuartersToDisplay = quarterDataWithQoQ.slice(1);

  return (
    <div className="space-y-6">
      {/* 總負債趋勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>總負債趋勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '總負債 (億)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="totalLiabilities" name="總負債 (億)" fill="#ef4444" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#f59e0b" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5QuartersToDisplay.map((item, index) => {

          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500">總負債</div>
                    <div className="text-2xl font-bold text-red-600">{item.totalLiabilities} 億</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">QoQ</div>
                    <div className="text-sm font-semibold">{item.qoq}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-red-600">總負債(億)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {balanceData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-red-600">
                    ${(item.totalLiabilities / 1e8).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * 股東權益組件
 */
const StockholdersEquityMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: balanceData, isLoading, error } = useBalanceSheet(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入股東權益資料</div>;
  }

  if (!balanceData || balanceData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 過濾掉未來的財報季度（只顯示當前日期之前的季度）
  const currentDate = new Date();
  const filteredBalanceData = balanceData.filter(item => {
    // 解析財報季度的日期
    const year = item.calendarYear;
    const period = item.period; // 'Q1', 'Q2', 'Q3', 'Q4'
    
    // 計算季度的結束月份
    let endMonth;
    if (period === 'Q1') endMonth = 3;  // 3月
    else if (period === 'Q2') endMonth = 6;  // 6月
    else if (period === 'Q3') endMonth = 9;  // 9月
    else if (period === 'Q4') endMonth = 12; // 12月
    else return false; // 無效的 period
    
    // 建立季度結束日期（季度最後一天）
    const quarterEndDate = new Date(year, endMonth, 0); // 月份的最後一天
    
    // 只顯示季度結束日期在當前日期之前的財報
    return quarterEndDate <= currentDate;
  });

  // 取最近 6 季資料用於圖表 QoQ 計算
  const last6QuartersForChart = filteredBalanceData.slice(0, 6);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last6QuartersForChart].reverse().map((item, index, array) => {
    const stockholdersEquity = parseFloat((item.totalStockholdersEquity / 1e8).toFixed(2));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevEquity = array[index - 1].totalStockholdersEquity / 1e8;
      if (prevEquity !== 0) {
        qoq = parseFloat((((stockholdersEquity - prevEquity) / Math.abs(prevEquity)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      stockholdersEquity,
      qoq,
    };
  }).slice(1); // 移除最舊的一季，只顯示最近 5 季

  // 取最近 6 季資料用於卡片 QoQ 計算
  const last6QuartersForCard = filteredBalanceData.slice(0, 6);
  // 反轉順序（從舊到新）
  const last6QuartersReversed = [...last6QuartersForCard].reverse();
  
  // 計算每一季的 QoQ
  const quarterDataWithQoQ = last6QuartersReversed.map((item, index) => {
    const equity = (item.totalStockholdersEquity / 1e8).toFixed(2);
    let qoq: string = '-';
    
    if (index > 0) {
      const prevEquity = last6QuartersReversed[index - 1].totalStockholdersEquity / 1e8;
      if (prevEquity !== 0) {
        const qoqValue = (((parseFloat(equity) - prevEquity) / Math.abs(prevEquity)) * 100).toFixed(2);
        qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
      }
    }
    
    return { ...item, equity, qoq };
  });
  
  // 只顯示最近 5 季（移除最舊的一季）
  const last5QuartersToDisplay = quarterDataWithQoQ.slice(1);

  return (
    <div className="space-y-6">
      {/* 股東權益趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>股東權益趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '股東權益 (億美元)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="stockholdersEquity" name="股東權益 (億)" fill="#10b981" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5QuartersToDisplay.map((item, index) => (
          <Card key={index}>
            <CardHeader>
              <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div>
                  <div className="text-xs text-gray-500">股東權益</div>
                  <div className="text-2xl font-bold text-green-600">{item.equity} 億</div>
                </div>
                <div>
                  <div className="text-xs text-gray-500">QoQ</div>
                  <div className="text-sm font-semibold">{item.qoq}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-green-600">股東權益(億美元)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {balanceData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-green-600">
                    ${(item.totalStockholdersEquity / 1e8).toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * 負債比率組件
 */
const DebtRatioMetric: React.FC<{ symbol: string }> = ({ symbol }) => {
  const { data: balanceData, isLoading, error } = useBalanceSheet(symbol);
  const { getStockColorClass } = useColorMode();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (error) {
    return <div className="text-center p-8 text-red-500">無法載入負債比率資料</div>;
  }

  if (!balanceData || balanceData.length === 0) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  // 取最近 8 季資料
  const last8Quarters = balanceData.slice(0, 8);

  // 準備圖表資料（反轉順序以便按時間順序顯示）
  const chartData = [...last8Quarters].reverse().map((item, index, array) => {
    const debtRatio = parseFloat(((item.totalLiabilities / item.totalAssets) * 100).toFixed(1));
    
    // 計算 QoQ
    let qoq: number | null = null;
    if (index > 0) {
      const prevRatio = (array[index - 1].totalLiabilities / array[index - 1].totalAssets) * 100;
      if (prevRatio !== 0) {
        qoq = parseFloat((((debtRatio - prevRatio) / Math.abs(prevRatio)) * 100).toFixed(2));
      }
    }

    return {
      quarter: `${item.calendarYear}/${item.period}`,
      debtRatio,
      qoq,
    };
  });

  // 取最近 5 季資料用於卡片
  const last5Quarters = balanceData.slice(0, 5);

  return (
    <div className="space-y-6">
      {/* 負債比率趨勢圖 */}
      <Card>
        <CardHeader>
          <CardTitle>負債比率趨勢圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <ComposedChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="quarter" />
              <YAxis yAxisId="left" label={{ value: '負債比率 (%)', angle: -90, position: 'insideLeft' }} />
              <YAxis yAxisId="right" orientation="right" label={{ value: 'QoQ (%)', angle: 90, position: 'insideRight' }} />
              <Tooltip />
              <Legend />
              <Bar yAxisId="left" dataKey="debtRatio" name="負債比率 (%)" fill="#a855f7" />
              <Line yAxisId="right" type="monotone" dataKey="qoq" name="QoQ (%)" stroke="#ef4444" strokeWidth={2} />
            </ComposedChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* 最近 5 季卡片 */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {last5Quarters.map((item, index) => {
          const debtRatio = ((item.totalLiabilities / item.totalAssets) * 100).toFixed(1);
          
          // 計算 QoQ
          let qoq: string = '-';
          if (index < last5Quarters.length - 1) {
            const prevRatio = (last5Quarters[index + 1].totalLiabilities / last5Quarters[index + 1].totalAssets) * 100;
            if (prevRatio !== 0) {
              const qoqValue = (((parseFloat(debtRatio) - prevRatio) / Math.abs(prevRatio)) * 100).toFixed(2);
              qoq = `${parseFloat(qoqValue) >= 0 ? '+' : ''}${qoqValue}%`;
            }
          }

          return (
            <Card key={index}>
              <CardHeader>
                <CardTitle className="text-sm">{item.calendarYear}/{item.period}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div>
                    <div className="text-xs text-gray-500">負債比率</div>
                    <div className="text-2xl font-bold text-purple-600">{debtRatio}%</div>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">QoQ</div>
                    <div className="text-sm font-semibold">{qoq}</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* 財報明細表 */}
      <Card>
        <CardHeader>
          <CardTitle>財報明細</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>年/季</TableHead>
                <TableHead className="text-right text-purple-600">負債比率(%)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {balanceData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell>{item.calendarYear}/{item.period}</TableCell>
                  <TableCell className="text-right text-purple-600">
                    {((item.totalLiabilities / item.totalAssets) * 100).toFixed(1)}%
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
};

/**
 * 財務報表主組件
 */
const FinancialReportContent: React.FC<FinancialReportContentProps> = ({ symbol }) => {
  return (
    <Card className="w-full">
      <CardContent className="p-6">
        {/* 主分頁：損益表、現金流量表、財務比率表、資產負債表 */}
        <Tabs defaultValue="income" className="w-full">
          <TabsList className="grid w-full grid-cols-4 mb-6">
            <TabsTrigger value="income">損益表</TabsTrigger>
            <TabsTrigger value="cashflow">現金流量表</TabsTrigger>
            <TabsTrigger value="ratios">財務比率表</TabsTrigger>
            <TabsTrigger value="balance">資產負債表</TabsTrigger>
          </TabsList>

          {/* 損益表分頁 */}
          <TabsContent value="income">
            {/* 損益表的子分頁：營業總收入、營業利益、稅前純益 */}
            <Tabs defaultValue="revenue" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="revenue">營業總收入</TabsTrigger>
                <TabsTrigger value="operating">營業利益</TabsTrigger>
                <TabsTrigger value="pretax">稅前純益</TabsTrigger>
              </TabsList>

              {/* 營業總收入 */}
              <TabsContent value="revenue">
                <IncomeStatementMetric symbol={symbol} metricKey="revenue" metricLabel="營業總收入" />
              </TabsContent>

              {/* 營業利益 */}
              <TabsContent value="operating">
                <IncomeStatementMetric symbol={symbol} metricKey="operatingIncome" metricLabel="營業利益" />
              </TabsContent>

              {/* 稅前純益 */}
              <TabsContent value="pretax">
                <IncomeStatementMetric symbol={symbol} metricKey="incomeBeforeTax" metricLabel="稅前純益" />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* 現金流量表分頁 */}
          <TabsContent value="cashflow">
            {/* 現金流量表的子分頁：營業淨額、投資淨額、融資淨額 */}
            <Tabs defaultValue="operating" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="operating">營業淨額</TabsTrigger>
                <TabsTrigger value="investing">投資淨額</TabsTrigger>
                <TabsTrigger value="financing">融資淨額</TabsTrigger>
              </TabsList>

              {/* 營業淨額 */}
              <TabsContent value="operating">
                <CashFlowStatementMetric symbol={symbol} metricKey="netCashProvidedByOperatingActivities" metricLabel="營業淨額" />
              </TabsContent>

              {/* 投資淨額 */}
              <TabsContent value="investing">
                <CashFlowStatementMetric symbol={symbol} metricKey="netCashUsedForInvestingActivites" metricLabel="投資淨額" />
              </TabsContent>

              {/* 融資淨額 */}
              <TabsContent value="financing">
                <CashFlowStatementMetric symbol={symbol} metricKey="netCashUsedProvidedByFinancingActivities" metricLabel="融資淨額" />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* 財務比率表分頁 */}
          <TabsContent value="ratios">
            {/* 財務比率表的子分頁：EPS、流動比率、毛利率/淨利率、ROE、ROA */}
            <Tabs defaultValue="eps" className="w-full">
              <TabsList className="grid w-full grid-cols-5 mb-6">
                <TabsTrigger value="eps">EPS</TabsTrigger>
                <TabsTrigger value="current">流動比率</TabsTrigger>
                <TabsTrigger value="margin">毛利率/淨利率</TabsTrigger>
                <TabsTrigger value="roe">ROE</TabsTrigger>
                <TabsTrigger value="roa">ROA</TabsTrigger>
              </TabsList>

              {/* EPS */}
              <TabsContent value="eps">
                <EPSMetric symbol={symbol} />
              </TabsContent>

              {/* 流動比率 */}
              <TabsContent value="current">
                <CurrentRatioMetric symbol={symbol} />
              </TabsContent>

              {/* 毛利率/淨利率 */}
              <TabsContent value="margin">
                <ProfitMarginMetric symbol={symbol} />
              </TabsContent>

              {/* ROE */}
              <TabsContent value="roe">
                <ROEMetric symbol={symbol} />
              </TabsContent>

              {/* ROA */}
              <TabsContent value="roa">
                <ROAMetric symbol={symbol} />
              </TabsContent>
            </Tabs>
          </TabsContent>

          {/* 資產負債表分頁 */}
          <TabsContent value="balance">
            {/* 資產負債表的子分頁：總資產、總負債、股東權益、負債比率 */}
            <Tabs defaultValue="assets" className="w-full">
              <TabsList className="grid w-full grid-cols-4 mb-6">
                <TabsTrigger value="assets">總資產</TabsTrigger>
                <TabsTrigger value="liabilities">總負債</TabsTrigger>
                <TabsTrigger value="equity">股東權益</TabsTrigger>
                <TabsTrigger value="debtratio">負債比率</TabsTrigger>
              </TabsList>

              {/* 總資產 */}
              <TabsContent value="assets">
                <TotalAssetsMetric symbol={symbol} />
              </TabsContent>

              {/* 總負債 */}
              <TabsContent value="liabilities">
                <TotalLiabilitiesMetric symbol={symbol} />
              </TabsContent>

              {/* 股東權益 */}
              <TabsContent value="equity">
                <StockholdersEquityMetric symbol={symbol} />
              </TabsContent>

              {/* 負債比率 */}
              <TabsContent value="debtratio">
                <DebtRatioMetric symbol={symbol} />
              </TabsContent>
            </Tabs>
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
};

export default FinancialReportContent;


