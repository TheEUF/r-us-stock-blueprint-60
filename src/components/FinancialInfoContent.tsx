import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ComposedChart } from 'recharts';
import { useMobile } from '@/hooks/use-mobile';
import { useColorMode } from '@/contexts/ColorModeContext';

interface FinancialInfoContentProps {
  symbol?: string;
}

// Mock financial data - Extended from 2020 Q1 to 2025 Q2
const getFinancialData = (type: 'revenue' | 'operating' | 'pretax') => {
  const baseData = [
    { quarter: '2025/Q2', revenue: 950, operating: 420, pretax: 380, qoq: 4.63 },
    { quarter: '2025/Q1', revenue: 908, operating: 398, pretax: 355, qoq: -23.32 },
    { quarter: '2024/Q4', revenue: 875, operating: 385, pretax: 342, qoq: -8.85 },
    { quarter: '2024/Q3', revenue: 960, operating: 422, pretax: 375, qoq: 3.11 },
    { quarter: '2024/Q2', revenue: 931, operating: 409, pretax: 364, qoq: -5.94 },
    { quarter: '2024/Q1', revenue: 990, operating: 435, pretax: 387, qoq: 4.21 },
    { quarter: '2023/Q4', revenue: 950, operating: 417, pretax: 371, qoq: -1.04 },
    { quarter: '2023/Q3', revenue: 960, operating: 422, pretax: 375, qoq: 2.88 },
    { quarter: '2023/Q2', revenue: 933, operating: 410, pretax: 365, qoq: -2.61 },
    { quarter: '2023/Q1', revenue: 958, operating: 421, pretax: 374, qoq: 0.84 },
    { quarter: '2022/Q4', revenue: 950, operating: 417, pretax: 371, qoq: -0.94 },
    { quarter: '2022/Q3', revenue: 959, operating: 421, pretax: 374, qoq: 2.67 },
    { quarter: '2022/Q2', revenue: 934, operating: 410, pretax: 365, qoq: -2.51 },
    { quarter: '2022/Q1', revenue: 958, operating: 421, pretax: 374, qoq: 0.74 },
    { quarter: '2021/Q4', revenue: 951, operating: 418, pretax: 372, qoq: -0.84 },
    { quarter: '2021/Q3', revenue: 959, operating: 421, pretax: 374, qoq: 2.57 },
    { quarter: '2021/Q2', revenue: 935, operating: 411, pretax: 366, qoq: -2.41 },
    { quarter: '2021/Q1', revenue: 958, operating: 421, pretax: 374, qoq: 0.64 },
    { quarter: '2020/Q4', revenue: 952, operating: 418, pretax: 372, qoq: -0.73 },
    { quarter: '2020/Q3', revenue: 959, operating: 421, pretax: 374, qoq: 2.46 },
    { quarter: '2020/Q2', revenue: 936, operating: 411, pretax: 366, qoq: -2.30 },
    { quarter: '2020/Q1', revenue: 958, operating: 421, pretax: 374, qoq: 0.53 },
  ];
  
  return baseData.map(item => ({
    quarter: item.quarter,
    value: item[type],
    qoq: item.qoq
  }));
};

// Mock cash flow data - Extended from 2020 Q1 to 2025 Q2
const getCashFlowData = (type: 'operatingCash' | 'investingCash' | 'financingCash') => {
  const baseData = [
    { quarter: '2025/Q2', operatingCash: 925, investingCash: 31, financingCash: -305, qoq: 2.78 },
    { quarter: '2025/Q1', operatingCash: 908, investingCash: 29, financingCash: -290, qoq: 3.76 },
    { quarter: '2024/Q4', operatingCash: 875, investingCash: 30, financingCash: -250, qoq: -8.85 },
    { quarter: '2024/Q3', operatingCash: 960, investingCash: 28, financingCash: -310, qoq: 3.11 },
    { quarter: '2024/Q2', operatingCash: 931, investingCash: 27, financingCash: -280, qoq: -5.94 },
    { quarter: '2024/Q1', operatingCash: 990, investingCash: 32, financingCash: -295, qoq: 4.21 },
    { quarter: '2023/Q4', operatingCash: 950, investingCash: 29, financingCash: -275, qoq: -1.04 },
    { quarter: '2023/Q3', operatingCash: 960, investingCash: 31, financingCash: -285, qoq: 2.88 },
    { quarter: '2023/Q2', operatingCash: 933, investingCash: 28, financingCash: -260, qoq: -2.61 },
    { quarter: '2023/Q1', operatingCash: 958, investingCash: 30, financingCash: -270, qoq: 0.84 },
    { quarter: '2022/Q4', operatingCash: 950, investingCash: 27, financingCash: -255, qoq: -0.94 },
    { quarter: '2022/Q3', operatingCash: 959, investingCash: 29, financingCash: -265, qoq: 2.67 },
    { quarter: '2022/Q2', operatingCash: 934, investingCash: 26, financingCash: -245, qoq: -2.51 },
    { quarter: '2022/Q1', operatingCash: 958, investingCash: 28, financingCash: -250, qoq: 0.74 },
    { quarter: '2021/Q4', operatingCash: 951, investingCash: 25, financingCash: -235, qoq: -0.84 },
    { quarter: '2021/Q3', operatingCash: 959, investingCash: 27, financingCash: -240, qoq: 2.57 },
    { quarter: '2021/Q2', operatingCash: 935, investingCash: 24, financingCash: -225, qoq: -2.41 },
    { quarter: '2021/Q1', operatingCash: 958, investingCash: 26, financingCash: -230, qoq: 0.64 },
    { quarter: '2020/Q4', operatingCash: 952, investingCash: 23, financingCash: -220, qoq: -0.73 },
    { quarter: '2020/Q3', operatingCash: 959, investingCash: 25, financingCash: -215, qoq: 2.46 },
    { quarter: '2020/Q2', operatingCash: 936, investingCash: 22, financingCash: -210, qoq: -2.30 },
    { quarter: '2020/Q1', operatingCash: 958, investingCash: 24, financingCash: -205, qoq: 0.53 },
  ];
  
  return baseData.map(item => ({
    quarter: item.quarter,
    value: item[type],
    qoq: item.qoq
  }));
};

// Mock financial ratios data - EPS data
const getFinancialRatiosData = () => {
  return [
    { quarter: '2025/Q1', netIncome: 908, eps: 1.65, pe: 34.30, industryShare: 100, qoq: 2.0 },
    { quarter: '2024/Q4', netIncome: 875, eps: 1.62, pe: 33.80, industryShare: 98, qoq: -1.5 },
    { quarter: '2024/Q3', netIncome: 960, eps: 1.65, pe: 35.10, industryShare: 102, qoq: 3.0 },
    { quarter: '2024/Q2', netIncome: 931, eps: 1.60, pe: 34.00, industryShare: 99, qoq: -2.0 },
    { quarter: '2024/Q1', netIncome: 990, eps: 1.63, pe: 34.50, industryShare: 101, qoq: 1.5 },
  ];
};

// Mock liquidity ratio data
const getLiquidityRatioData = () => {
  return [
    { quarter: '2025/Q1', eps: 1.65, currentRatio: 2.45, qoq: 1.2 },
    { quarter: '2024/Q4', eps: 1.62, currentRatio: 2.42, qoq: -0.8 },
    { quarter: '2024/Q3', eps: 1.65, currentRatio: 2.44, qoq: 0.4 },
    { quarter: '2024/Q2', eps: 1.60, currentRatio: 2.43, qoq: -1.6 },
    { quarter: '2024/Q1', eps: 1.63, currentRatio: 2.47, qoq: 0.8 },
  ];
};

// Mock profitability data
const getProfitabilityData = () => {
  return [
    { quarter: '2025/Q1', grossProfit: 420, grossMargin: 46.3, netIncome: 908, netMargin: 37.8 },
    { quarter: '2024/Q4', grossProfit: 398, grossMargin: 45.5, netIncome: 875, netMargin: 36.8 },
    { quarter: '2024/Q3', grossProfit: 432, grossMargin: 45.0, netIncome: 960, netMargin: 38.5 },
    { quarter: '2024/Q2', grossProfit: 419, grossMargin: 45.0, netIncome: 931, netMargin: 37.2 },
    { quarter: '2024/Q1', grossProfit: 445, grossMargin: 45.0, netIncome: 990, netMargin: 38.8 },
  ];
};

// Mock ROE data
const getROEData = () => {
  return [
    { quarter: '2025/Q1', roe: 32.5, roa: 18.2, netIncome: 908, equity: 2795, assets: 4987, qoq: 2.1 },
    { quarter: '2024/Q4', roe: 31.8, roa: 17.8, netIncome: 875, equity: 2751, assets: 4915, qoq: -1.5 },
    { quarter: '2024/Q3', roe: 32.3, roa: 18.5, netIncome: 960, equity: 2973, assets: 5188, qoq: 1.9 },
    { quarter: '2024/Q2', roe: 31.7, roa: 17.9, netIncome: 931, equity: 2938, assets: 5202, qoq: -2.2 },
    { quarter: '2024/Q1', roe: 32.4, roa: 18.3, netIncome: 990, equity: 3056, assets: 5409, qoq: 1.6 },
  ];
};

// Mock ROA data
const getROAData = () => {
  return [
    { quarter: '2025/Q1', roe: 32.5, roa: 18.2, netIncome: 908, equity: 2795, assets: 4987, qoq: 2.2 },
    { quarter: '2024/Q4', roe: 31.8, roa: 17.8, netIncome: 875, equity: 2751, assets: 4915, qoq: -3.8 },
    { quarter: '2024/Q3', roe: 32.3, roa: 18.5, netIncome: 960, equity: 2973, assets: 5188, qoq: 3.4 },
    { quarter: '2024/Q2', roe: 31.7, roa: 17.9, netIncome: 931, equity: 2938, assets: 5202, qoq: -2.2 },
    { quarter: '2024/Q1', roe: 32.4, roa: 18.3, netIncome: 990, equity: 3056, assets: 5409, qoq: 1.9 },
  ];
};

const FinancialInfoContent: React.FC<FinancialInfoContentProps> = ({ symbol = "AAPL" }) => {
  const [selectedStatement, setSelectedStatement] = useState("income");
  const [selectedMetric, setSelectedMetric] = useState("revenue");
  const isMobile = useMobile();
  const { getStockColorClass } = useColorMode();

  // Function to determine color based on value - positive = red, negative = green, neutral = black
  const getValueColor = (value: number, isNeutral: boolean = false) => {
    if (isNeutral) return "text-foreground";
    return value > 0 ? "text-green-500" : "text-red-500";
  };

  // Auto-select default tabs based on statement
  React.useEffect(() => {
    if (selectedStatement === "income") {
      setSelectedMetric("revenue");
    } else if (selectedStatement === "cashflow") {
      setSelectedMetric("operatingCash");
    } else if (selectedStatement === "ratio") {
      setSelectedMetric("eps");
    }
  }, [selectedStatement]);

  const statements = [
    { id: "income", label: "損益表" },
    { id: "cashflow", label: "現金流量表" },
    { id: "ratio", label: "財務比率表" },
    { id: "balance", label: "資產負債表" }
  ];

  const incomeMetrics = [
    { id: "revenue", label: "營業總收入" },
    { id: "operating", label: "營業利益" },
    { id: "pretax", label: "稅前純益" }
  ];

  const cashflowMetrics = [
    { id: "operatingCash", label: "營業淨額" },
    { id: "investingCash", label: "投資淨額" },
    { id: "financingCash", label: "融資淨額" }
  ];

  const ratioMetrics = [
    { id: "eps", label: "EPS" },
    { id: "liquidity", label: "流動比率" },
    { id: "profitability", label: "毛利率/淨利率" },
    { id: "roe", label: "ROE" },
    { id: "roa", label: "ROA" }
  ];

  const formatValue = (value: number, type: 'currency' | 'percentage' = 'currency') => {
    if (type === 'percentage') {
      return value >= 0 ? `+${value.toFixed(2)}%` : `${value.toFixed(2)}%`;
    }
    return `${value} 億`;
  };

  const getMetricLabel = (metric: string) => {
    switch (metric) {
      case 'revenue': return '營業總收入';
      case 'operating': return '營業利益';
      case 'pretax': return '稅前純益';
      case 'operatingCash': return '營業淨額';
      case 'investingCash': return '投資淨額';
      case 'financingCash': return '融資淨額';
      default: return '營業總收入';
    }
  };

  const getCashFlowLabels = () => {
    return {
      operatingCash: '營業現金流',
      investingCash: '投資淨額',
      financingCash: '融資淨額'
    };
  };

  const currentData = selectedStatement === "income" 
    ? getFinancialData(selectedMetric as 'revenue' | 'operating' | 'pretax')
    : getCashFlowData(selectedMetric as 'operatingCash' | 'investingCash' | 'financingCash');

  const getChangeColor = (value: number) => {
    // For QoQ changes: use color mode
    return getStockColorClass(value >= 0);
  };

  if (isMobile) {
    return (
      <div className="space-y-4">
        {/* Financial Statement Selector */}
        <div className="flex bg-muted p-1 rounded-lg overflow-x-auto">
          {statements.map((statement) => (
            <button
              key={statement.id}
              onClick={() => setSelectedStatement(statement.id)}
              className={`flex-1 min-w-0 py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                selectedStatement === statement.id
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              {statement.label}
            </button>
          ))}
        </div>

        {selectedStatement === "income" && (
          <>
            {/* Income Statement Metrics */}
            <div className="flex bg-muted p-1 rounded-lg overflow-x-auto">
              {incomeMetrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`flex-1 min-w-0 py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    selectedMetric === metric.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>

            {/* Chart Legend */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span>{getMetricLabel(selectedMetric)}</span>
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
                  <CardTitle className="text-lg">{getMetricLabel(selectedMetric)}趨勢</CardTitle>
                  <span className="text-sm text-muted-foreground">美元</span>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={currentData.slice(0, 5).reverse()}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                      <XAxis 
                        dataKey="quarter" 
                        stroke="#1a1a1a"
                        fontSize={12}
                      />
                      <YAxis 
                        yAxisId="left"
                        stroke="#666666"
                        fontSize={12}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        stroke="#666666"
                        fontSize={12}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e5e5',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar 
                        yAxisId="left"
                        dataKey="value" 
                        fill="hsl(var(--primary))"
                        name={`${getMetricLabel(selectedMetric)} (億)`}
                      />
                      <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="qoq" 
                        stroke="#9E5CC3"
                        strokeWidth={2}
                        name="QoQ (%)"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Data Overview */}
            <div className="grid grid-cols-1 gap-3">
              {currentData.slice(0, 3).map((data, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">{getMetricLabel(selectedMetric)} {formatValue(data.value)}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                          QoQ {formatValue(data.qoq, 'percentage')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Financial Details Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">財務明細</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="text-foreground">年/季</TableHead>
                      <TableHead className="text-foreground">{getMetricLabel(selectedMetric)}</TableHead>
                      <TableHead className="text-foreground">QoQ(%)</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {currentData.map((data, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{data.quarter}</TableCell>
                        <TableCell>{formatValue(data.value)}</TableCell>
                        <TableCell className={getChangeColor(data.qoq)}>
                          {formatValue(data.qoq, 'percentage')}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}

        {selectedStatement === "cashflow" && (
          <>
            {/* Cash Flow Statement Metrics */}
            <div className="flex bg-muted p-1 rounded-lg overflow-x-auto">
              {cashflowMetrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`flex-1 min-w-0 py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    selectedMetric === metric.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>

            {/* Chart Legend */}
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-primary rounded"></div>
                <span>{getMetricLabel(selectedMetric)}</span>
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
                  <CardTitle className="text-lg">{getMetricLabel(selectedMetric)}趨勢</CardTitle>
                  <span className="text-sm text-muted-foreground">美元</span>
                </div>
              </CardHeader>
              <CardContent className="p-4">
                <div className="h-64">
                  <ResponsiveContainer width="100%" height="100%">
                    <ComposedChart data={currentData.slice(0, 5).reverse()}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                      <XAxis 
                        dataKey="quarter" 
                        stroke="#1a1a1a"
                        fontSize={12}
                      />
                      <YAxis 
                        yAxisId="left"
                        stroke="#666666"
                        fontSize={12}
                      />
                      <YAxis 
                        yAxisId="right"
                        orientation="right"
                        stroke="#666666"
                        fontSize={12}
                      />
                      <Tooltip 
                        contentStyle={{
                          backgroundColor: 'white',
                          border: '1px solid #e5e5e5',
                          borderRadius: '8px'
                        }}
                      />
                      <Bar 
                        yAxisId="left"
                        dataKey="value" 
                        fill="hsl(var(--primary))"
                        name={`${getMetricLabel(selectedMetric)} (億)`}
                      />
                      <Line 
                        yAxisId="right"
                        type="monotone" 
                        dataKey="qoq" 
                        stroke="#9E5CC3"
                        strokeWidth={2}
                        name="QoQ (%)"
                      />
                    </ComposedChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            {/* Data Overview */}
            <div className="grid grid-cols-1 gap-3">
              {currentData.slice(0, 3).map((data, index) => (
                <Card key={index}>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">{getMetricLabel(selectedMetric)} {formatValue(data.value)}</p>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                          QoQ {formatValue(data.qoq, 'percentage')}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Cash Flow Details Table */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">現金流量明細</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-muted/50">
                      <TableHead className="text-foreground">年/季</TableHead>
                      <TableHead className="text-foreground">營業現金流</TableHead>
                      <TableHead className="text-foreground">投資淨額</TableHead>
                      <TableHead className="text-foreground">融資淨額</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {getCashFlowData('operatingCash').map((_, index) => {
                      const operatingData = getCashFlowData('operatingCash')[index];
                      const investingData = getCashFlowData('investingCash')[index];
                      const financingData = getCashFlowData('financingCash')[index];
                      
                      return (
                        <TableRow key={index}>
                        <TableCell className="font-medium">{operatingData.quarter}</TableCell>
                        <TableCell className={getValueColor(operatingData.value)}>
                          {formatValue(operatingData.value)}
                        </TableCell>
                        <TableCell className={getValueColor(investingData.value)}>
                          {formatValue(investingData.value)}
                        </TableCell>
                        <TableCell className={getValueColor(financingData.value)}>
                          {formatValue(financingData.value)}
                        </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </>
        )}

        {selectedStatement === "ratio" && (
          <>
            {/* Financial Ratios Metrics */}
            <div className="flex bg-muted p-1 rounded-lg overflow-x-auto">
              {ratioMetrics.map((metric) => (
                <button
                  key={metric.id}
                  onClick={() => setSelectedMetric(metric.id)}
                  className={`flex-1 min-w-0 py-2 px-3 text-sm font-medium rounded-md transition-colors whitespace-nowrap ${
                    selectedMetric === metric.id
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {metric.label}
                </button>
              ))}
            </div>

            {selectedMetric === "eps" && (
              <>
                {/* Chart Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <span>EPS</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>EPS QoQ</span>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">EPS直條圖 + 增長率折線圖</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={getFinancialRatiosData().reverse()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                          <XAxis 
                            dataKey="quarter" 
                            stroke="#1a1a1a"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="left"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e5e5',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar 
                            yAxisId="left"
                            dataKey="eps" 
                            fill="hsl(var(--primary))"
                            name="EPS (元)"
                          />
                          <Line 
                            yAxisId="right"
                            type="monotone" 
                            dataKey="qoq" 
                            stroke="#9E5CC3"
                            strokeWidth={2}
                            name="EPS QoQ (%)"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Overview */}
                <div className="grid grid-cols-1 gap-3">
                  {getFinancialRatiosData().slice(0, 3).map((data, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-foreground">{data.quarter}</p>
                            <p className="text-sm text-muted-foreground">EPS {data.eps}元</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                              QoQ {formatValue(data.qoq, 'percentage')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* EPS Details Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">財務明細</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-foreground">年/季</TableHead>
                          <TableHead className="text-foreground">稅後淨利</TableHead>
                          <TableHead className="text-foreground">EPS(元)</TableHead>
                          <TableHead className="text-foreground">本益比</TableHead>
                          <TableHead className="text-foreground">同業佔比(%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getFinancialRatiosData().map((data, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{data.quarter}</TableCell>
                            <TableCell>{data.netIncome} 億</TableCell>
                            <TableCell className="text-primary font-medium">{data.eps}</TableCell>
                            <TableCell>{data.pe}</TableCell>
                            <TableCell>{data.industryShare}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}

            {selectedMetric === "liquidity" && (
              <>
                {/* Chart Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <span>流動比率</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>流動比率 QoQ</span>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">流動比率直條圖 + 增長率折線圖</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={getLiquidityRatioData().reverse()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                          <XAxis 
                            dataKey="quarter" 
                            stroke="#1a1a1a"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="left"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e5e5',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar 
                            yAxisId="left"
                            dataKey="currentRatio" 
                            fill="hsl(var(--primary))"
                            name="流動比率"
                          />
                          <Line 
                            yAxisId="right"
                            type="monotone" 
                            dataKey="qoq" 
                            stroke="#9E5CC3"
                            strokeWidth={2}
                            name="流動比率 QoQ (%)"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Overview */}
                <div className="grid grid-cols-1 gap-3">
                  {getLiquidityRatioData().slice(0, 3).map((data, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-foreground">{data.quarter}</p>
                            <p className="text-sm text-muted-foreground">流動比率 {data.currentRatio}</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                              QoQ {formatValue(data.qoq, 'percentage')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Liquidity Details Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">財務明細</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-foreground">年/季</TableHead>
                          <TableHead className="text-foreground">EPS</TableHead>
                          <TableHead className="text-foreground">流動比率(%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getLiquidityRatioData().map((data, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{data.quarter}</TableCell>
                            <TableCell className="text-foreground font-medium">{data.eps}</TableCell>
                            <TableCell className="text-primary font-medium">{data.currentRatio}%</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}

            {selectedMetric === "profitability" && (
              <>
                {/* Chart Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <span>毛利率</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>淨利率</span>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">毛利率/淨利率長條圖</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={getProfitabilityData().reverse()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                          <XAxis 
                            dataKey="quarter" 
                            stroke="#1a1a1a"
                            fontSize={12}
                          />
                          <YAxis 
                            stroke="#666666"
                            fontSize={12}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e5e5',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar 
                            dataKey="grossMargin" 
                            fill="hsl(var(--primary))"
                            name="毛利率 (%)"
                          />
                          <Bar 
                            dataKey="netMargin" 
                            fill="#9E5CC3"
                            name="淨利率 (%)"
                          />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Overview */}
                <div className="grid grid-cols-1 gap-3">
                  {getProfitabilityData().slice(0, 3).map((data, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="space-y-2">
                          <p className="font-medium text-foreground">{data.quarter}</p>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">毛利率:</span>
                            <span className="text-sm text-primary">{data.grossMargin}%</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-sm text-muted-foreground">淨利率:</span>
                            <span className="text-sm text-purple-500">{data.netMargin}%</span>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* Profitability Details Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">財務明細</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-foreground">年/季</TableHead>
                          <TableHead className="text-foreground">營業毛利</TableHead>
                          <TableHead className="text-foreground">毛利率(%)</TableHead>
                          <TableHead className="text-foreground">稅後淨利</TableHead>
                          <TableHead className="text-foreground">淨利率(%)</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getProfitabilityData().map((data, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{data.quarter}</TableCell>
                            <TableCell className="text-foreground font-medium">{data.grossProfit} 億</TableCell>
                            <TableCell className="text-primary font-medium">{data.grossMargin}%</TableCell>
                            <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                            <TableCell className="text-purple-500 font-medium">{data.netMargin}%</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}

            {selectedMetric === "roe" && (
              <>
                {/* Chart Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <span>ROE</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>ROE QoQ</span>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">ROE直條圖 + 增長率折線圖</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={getROEData().reverse()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                          <XAxis 
                            dataKey="quarter" 
                            stroke="#1a1a1a"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="left"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e5e5',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar 
                            yAxisId="left"
                            dataKey="roe" 
                            fill="hsl(var(--primary))"
                            name="ROE (%)"
                          />
                          <Line 
                            yAxisId="right"
                            type="monotone" 
                            dataKey="qoq" 
                            stroke="#9E5CC3"
                            strokeWidth={2}
                            name="ROE QoQ (%)"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Overview */}
                <div className="grid grid-cols-1 gap-3">
                  {getROEData().slice(0, 3).map((data, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-foreground">{data.quarter}</p>
                            <p className="text-sm text-muted-foreground">ROE {data.roe}%</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                              QoQ {formatValue(data.qoq, 'percentage')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* ROE Details Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">財務明細</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-foreground">年/季</TableHead>
                          <TableHead className="text-foreground">ROE(%)</TableHead>
                          <TableHead className="text-foreground">ROA(%)</TableHead>
                          <TableHead className="text-foreground">稅後淨利</TableHead>
                          <TableHead className="text-foreground">權益總計</TableHead>
                          <TableHead className="text-foreground">資產總計</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getROEData().map((data, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{data.quarter}</TableCell>
                            <TableCell className="text-primary font-medium">{data.roe}%</TableCell>
                            <TableCell className="text-foreground font-medium">{data.roa}%</TableCell>
                            <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                            <TableCell className="text-foreground font-medium">{data.equity} 億</TableCell>
                            <TableCell className="text-foreground font-medium">{data.assets} 億</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}

            {selectedMetric === "roa" && (
              <>
                {/* Chart Legend */}
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-primary rounded"></div>
                    <span>ROA</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-500 rounded"></div>
                    <span>ROA QoQ</span>
                  </div>
                </div>

                {/* Chart */}
                <Card>
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-center">
                      <CardTitle className="text-lg">ROA直條圖 + 增長率折線圖</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent className="p-4">
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={getROAData().reverse()}>
                          <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                          <XAxis 
                            dataKey="quarter" 
                            stroke="#1a1a1a"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="left"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <YAxis 
                            yAxisId="right"
                            orientation="right"
                            stroke="#666666"
                            fontSize={12}
                          />
                          <Tooltip 
                            contentStyle={{
                              backgroundColor: 'white',
                              border: '1px solid #e5e5e5',
                              borderRadius: '8px'
                            }}
                          />
                          <Bar 
                            yAxisId="left"
                            dataKey="roa" 
                            fill="hsl(var(--primary))"
                            name="ROA (%)"
                          />
                          <Line 
                            yAxisId="right"
                            type="monotone" 
                            dataKey="qoq" 
                            stroke="#9E5CC3"
                            strokeWidth={2}
                            name="ROA QoQ (%)"
                          />
                        </ComposedChart>
                      </ResponsiveContainer>
                    </div>
                  </CardContent>
                </Card>

                {/* Data Overview */}
                <div className="grid grid-cols-1 gap-3">
                  {getROAData().slice(0, 3).map((data, index) => (
                    <Card key={index}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <p className="font-medium text-foreground">{data.quarter}</p>
                            <p className="text-sm text-muted-foreground">ROA {data.roa}%</p>
                          </div>
                          <div className="text-right">
                            <p className={`text-sm ${getChangeColor(data.qoq)}`}>
                              QoQ {formatValue(data.qoq, 'percentage')}
                            </p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                {/* ROA Details Table */}
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">財務明細</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-muted/50">
                          <TableHead className="text-foreground">年/季</TableHead>
                          <TableHead className="text-foreground">ROE(%)</TableHead>
                          <TableHead className="text-foreground">ROA(%)</TableHead>
                          <TableHead className="text-foreground">稅後淨利</TableHead>
                          <TableHead className="text-foreground">權益總計</TableHead>
                          <TableHead className="text-foreground">資產總計</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getROAData().map((data, index) => (
                          <TableRow key={index}>
                            <TableCell className="font-medium">{data.quarter}</TableCell>
                            <TableCell className="text-foreground font-medium">{data.roe}%</TableCell>
                            <TableCell className="text-primary font-medium">{data.roa}%</TableCell>
                            <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                            <TableCell className="text-foreground font-medium">{data.equity} 億</TableCell>
                            <TableCell className="text-foreground font-medium">{data.assets} 億</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </CardContent>
                </Card>
              </>
            )}

            {!["eps", "liquidity", "profitability", "roe", "roa"].includes(selectedMetric) && (
              <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
                <p className="text-muted-foreground">{ratioMetrics.find(m => m.id === selectedMetric)?.label} 開發中</p>
              </div>
            )}
          </>
        )}

        {selectedStatement !== "income" && selectedStatement !== "cashflow" && selectedStatement !== "ratio" && (
          <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
            <p className="text-muted-foreground">{statements.find(s => s.id === selectedStatement)?.label} 開發中</p>
          </div>
        )}
      </div>
    );
  }

  // Web Version
  return (
    <div className="space-y-6">
      {/* Financial Statement Selector */}
      <div className="flex bg-muted p-1 rounded-lg w-fit">
        {statements.map((statement) => (
          <button
            key={statement.id}
            onClick={() => setSelectedStatement(statement.id)}
            className={`py-2 px-4 text-sm font-medium rounded-md transition-colors ${
              selectedStatement === statement.id
                ? 'bg-primary text-primary-foreground'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {statement.label}
          </button>
        ))}
      </div>

      {selectedStatement === "income" && (
        <>
          {/* Income Statement Metrics */}
          <div className="flex bg-muted p-1 rounded-lg w-fit">
            {incomeMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                  selectedMetric === metric.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>

          {/* Chart Legend */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded"></div>
              <span>{getMetricLabel(selectedMetric)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>增長率 QoQ</span>
            </div>
          </div>

          {/* Chart */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>{getMetricLabel(selectedMetric)}趨勢</CardTitle>
                <span className="text-sm text-muted-foreground">美元</span>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={currentData.slice(0, 5).reverse()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                    <XAxis 
                      dataKey="quarter" 
                      stroke="#1a1a1a"
                      fontSize={14}
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="#666666"
                      fontSize={14}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="#666666"
                      fontSize={14}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e5e5',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar 
                      yAxisId="left"
                      dataKey="value" 
                      fill="hsl(var(--primary))"
                      name={`${getMetricLabel(selectedMetric)} (億)`}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="qoq" 
                      stroke="#9E5CC3"
                      strokeWidth={3}
                      name="QoQ (%)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Data Overview */}
          <div className="grid grid-cols-5 gap-4">
            {currentData.slice(0, 5).map((data, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="text-center space-y-2">
                    <p className="font-medium text-foreground">{data.quarter}</p>
                    <p className="text-sm text-muted-foreground">{getMetricLabel(selectedMetric)}</p>
                    <p className="font-bold text-primary">{formatValue(data.value)}</p>
                    <div className="space-y-1">
                      <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                        QoQ {formatValue(data.qoq, 'percentage')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Financial Details Table */}
          <Card>
            <CardHeader>
              <CardTitle>財務明細</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-foreground">年/季</TableHead>
                    <TableHead className="text-foreground">{getMetricLabel(selectedMetric)}</TableHead>
                    <TableHead className="text-foreground">QoQ(%)</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {currentData.map((data, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{data.quarter}</TableCell>
                      <TableCell>{formatValue(data.value)}</TableCell>
                      <TableCell className={getChangeColor(data.qoq)}>
                        {formatValue(data.qoq, 'percentage')}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {selectedStatement === "cashflow" && (
        <>
          {/* Cash Flow Statement Metrics */}
          <div className="flex bg-muted p-1 rounded-lg w-fit">
            {cashflowMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                  selectedMetric === metric.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>

          {/* Chart Legend */}
          <div className="flex items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-primary rounded"></div>
              <span>{getMetricLabel(selectedMetric)}</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-purple-500 rounded"></div>
              <span>增長率 QoQ</span>
            </div>
          </div>

          {/* Chart */}
          <Card>
            <CardHeader className="pb-2">
              <div className="flex justify-between items-center">
                <CardTitle>{getMetricLabel(selectedMetric)}趨勢</CardTitle>
                <span className="text-sm text-muted-foreground">美元</span>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <ComposedChart data={currentData.slice(0, 5).reverse()}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                    <XAxis 
                      dataKey="quarter" 
                      stroke="#1a1a1a"
                      fontSize={14}
                    />
                    <YAxis 
                      yAxisId="left"
                      stroke="#666666"
                      fontSize={14}
                    />
                    <YAxis 
                      yAxisId="right"
                      orientation="right"
                      stroke="#666666"
                      fontSize={14}
                    />
                    <Tooltip 
                      contentStyle={{
                        backgroundColor: 'white',
                        border: '1px solid #e5e5e5',
                        borderRadius: '8px'
                      }}
                    />
                    <Legend />
                    <Bar 
                      yAxisId="left"
                      dataKey="value" 
                      fill="hsl(var(--primary))"
                      name={`${getMetricLabel(selectedMetric)} (億)`}
                    />
                    <Line 
                      yAxisId="right"
                      type="monotone" 
                      dataKey="qoq" 
                      stroke="#9E5CC3"
                      strokeWidth={3}
                      name="QoQ (%)"
                    />
                  </ComposedChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          {/* Data Overview */}
          <div className="grid grid-cols-5 gap-4">
            {currentData.slice(0, 5).map((data, index) => (
              <Card key={index}>
                <CardContent className="p-4">
                  <div className="text-center space-y-2">
                    <p className="font-medium text-foreground">{data.quarter}</p>
                    <p className="text-sm text-muted-foreground">{getMetricLabel(selectedMetric)}</p>
                    <p className="font-bold text-primary">{formatValue(data.value)}</p>
                    <div className="space-y-1">
                      <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                        QoQ {formatValue(data.qoq, 'percentage')}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Cash Flow Details Table */}
          <Card>
            <CardHeader>
              <CardTitle>現金流量明細</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="text-foreground">年/季</TableHead>
                    <TableHead className="text-foreground">營業現金流</TableHead>
                    <TableHead className="text-foreground">投資淨額</TableHead>
                    <TableHead className="text-foreground">融資淨額</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {getCashFlowData('operatingCash').map((_, index) => {
                    const operatingData = getCashFlowData('operatingCash')[index];
                    const investingData = getCashFlowData('investingCash')[index];
                    const financingData = getCashFlowData('financingCash')[index];
                    
                    return (
                      <TableRow key={index}>
                         <TableCell className="font-medium">{operatingData.quarter}</TableCell>
                         <TableCell className={getValueColor(operatingData.value)}>
                           {formatValue(operatingData.value)}
                         </TableCell>
                         <TableCell className={getValueColor(investingData.value)}>
                           {formatValue(investingData.value)}
                         </TableCell>
                         <TableCell className={getValueColor(financingData.value)}>
                           {formatValue(financingData.value)}
                         </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </>
      )}

      {selectedStatement === "ratio" && (
        <>
          {/* Financial Ratios Metrics */}
          <div className="flex bg-muted p-1 rounded-lg w-fit">
            {ratioMetrics.map((metric) => (
              <button
                key={metric.id}
                onClick={() => setSelectedMetric(metric.id)}
                className={`py-2 px-4 text-sm font-medium rounded-md transition-colors ${
                  selectedMetric === metric.id
                    ? 'bg-primary text-primary-foreground'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {metric.label}
              </button>
            ))}
          </div>

          {selectedMetric === "eps" && (
            <>
              {/* Chart Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <span>EPS (Bar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span>EPS QoQ (Line)</span>
                </div>
              </div>

              {/* Chart */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle>EPS直條圖 + QoQ增長率折線圖</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={getFinancialRatiosData().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#1a1a1a"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="left"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="right"
                          orientation="right"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e5e5',
                            borderRadius: '8px'
                          }}
                          formatter={(value, name) => {
                            if (name === 'EPS QoQ (%)') {
                              const numValue = typeof value === 'number' ? value : 0;
                              const color = numValue >= 0 ? '#22C55E' : '#DC2626';
                              return [<span style={{ color }}>{numValue >= 0 ? '+' : ''}{numValue}%</span>, name];
                            }
                            return [value, name];
                          }}
                        />
                        <Legend />
                        <Bar 
                          yAxisId="left"
                          dataKey="eps" 
                          fill="hsl(var(--primary))"
                          name="EPS (元)"
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="qoq" 
                          stroke="#9E5CC3"
                          strokeWidth={3}
                          name="EPS QoQ (%)"
                          dot={{ r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Data Overview */}
              <div className="grid grid-cols-5 gap-4">
                {getFinancialRatiosData().map((data, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">EPS</p>
                        <p className="font-bold text-primary">{data.eps}元</p>
                        <div className="space-y-1">
                          <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                            QoQ {formatValue(data.qoq, 'percentage')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* EPS Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>財務明細</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">年/季</TableHead>
                        <TableHead className="text-foreground">稅後淨利</TableHead>
                        <TableHead className="text-foreground">EPS(元)</TableHead>
                        <TableHead className="text-foreground">本益比</TableHead>
                        <TableHead className="text-foreground">同業佔比(%)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getFinancialRatiosData().map((data, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{data.quarter}</TableCell>
                          <TableCell>{data.netIncome} 億</TableCell>
                          <TableCell className="text-primary font-medium">{data.eps}</TableCell>
                          <TableCell>{data.pe}</TableCell>
                          <TableCell>{data.industryShare}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {selectedMetric === "liquidity" && (
            <>
              {/* Chart Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <span>流動比率 (Bar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span>流動比率 QoQ (Line)</span>
                </div>
              </div>

              {/* Chart */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle>流動比率直條圖 + QoQ增長率折線圖</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={getLiquidityRatioData().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#1a1a1a"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="left"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="right"
                          orientation="right"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e5e5',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar 
                          yAxisId="left"
                          dataKey="currentRatio" 
                          fill="hsl(var(--primary))"
                          name="流動比率"
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="qoq" 
                          stroke="#9E5CC3"
                          strokeWidth={3}
                          name="流動比率 QoQ (%)"
                          dot={{ r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Data Overview */}
              <div className="grid grid-cols-5 gap-4">
                {getLiquidityRatioData().map((data, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">流動比率</p>
                        <p className="font-bold text-primary">{data.currentRatio}</p>
                        <div className="space-y-1">
                          <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                            QoQ {formatValue(data.qoq, 'percentage')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Liquidity Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>財務明細</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">年/季</TableHead>
                        <TableHead className="text-foreground">EPS</TableHead>
                        <TableHead className="text-foreground">流動比率(%)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getLiquidityRatioData().map((data, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{data.quarter}</TableCell>
                          <TableCell className="text-foreground font-medium">{data.eps}</TableCell>
                          <TableCell className="text-primary font-medium">{data.currentRatio}%</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {selectedMetric === "profitability" && (
            <>
              {/* Chart Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <span>毛利率 (Bar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span>淨利率 (Bar)</span>
                </div>
              </div>

              {/* Chart */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle>毛利率/淨利率長條圖</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={getProfitabilityData().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#1a1a1a"
                          fontSize={14}
                        />
                        <YAxis 
                          stroke="#666666"
                          fontSize={14}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e5e5',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar 
                          dataKey="grossMargin" 
                          fill="hsl(var(--primary))"
                          name="毛利率 (%)"
                        />
                        <Bar 
                          dataKey="netMargin" 
                          fill="#9E5CC3"
                          name="淨利率 (%)"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Data Overview */}
              <div className="grid grid-cols-5 gap-4">
                {getProfitabilityData().map((data, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">毛利率</p>
                        <p className="font-bold text-primary">{data.grossMargin}%</p>
                        <p className="text-sm text-muted-foreground">淨利率</p>
                        <p className="font-bold text-purple-500">{data.netMargin}%</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Profitability Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>財務明細</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">年/季</TableHead>
                        <TableHead className="text-foreground">營業毛利</TableHead>
                        <TableHead className="text-foreground">毛利率(%)</TableHead>
                        <TableHead className="text-foreground">稅後淨利</TableHead>
                        <TableHead className="text-foreground">淨利率(%)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getProfitabilityData().map((data, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{data.quarter}</TableCell>
                          <TableCell className="text-foreground font-medium">{data.grossProfit} 億</TableCell>
                          <TableCell className="text-primary font-medium">{data.grossMargin}%</TableCell>
                          <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                          <TableCell className="text-purple-500 font-medium">{data.netMargin}%</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {selectedMetric === "roe" && (
            <>
              {/* Chart Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <span>ROE (Bar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span>ROE QoQ (Line)</span>
                </div>
              </div>

              {/* Chart */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle>ROE直條圖 + QoQ增長率折線圖</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={getROEData().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#1a1a1a"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="left"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="right"
                          orientation="right"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e5e5',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar 
                          yAxisId="left"
                          dataKey="roe" 
                          fill="hsl(var(--primary))"
                          name="ROE (%)"
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="qoq" 
                          stroke="#9E5CC3"
                          strokeWidth={3}
                          name="ROE QoQ (%)"
                          dot={{ r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Data Overview */}
              <div className="grid grid-cols-5 gap-4">
                {getROEData().map((data, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">ROE</p>
                        <p className="font-bold text-primary">{data.roe}%</p>
                        <div className="space-y-1">
                          <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                            QoQ {formatValue(data.qoq, 'percentage')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* ROE Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>財務明細</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">年/季</TableHead>
                        <TableHead className="text-foreground">ROE(%)</TableHead>
                        <TableHead className="text-foreground">ROA(%)</TableHead>
                        <TableHead className="text-foreground">稅後淨利</TableHead>
                        <TableHead className="text-foreground">權益總計</TableHead>
                        <TableHead className="text-foreground">資產總計</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getROEData().map((data, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{data.quarter}</TableCell>
                          <TableCell className="text-primary font-medium">{data.roe}%</TableCell>
                          <TableCell className="text-foreground font-medium">{data.roa}%</TableCell>
                          <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                          <TableCell className="text-foreground font-medium">{data.equity} 億</TableCell>
                          <TableCell className="text-foreground font-medium">{data.assets} 億</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {selectedMetric === "roa" && (
            <>
              {/* Chart Legend */}
              <div className="flex items-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-primary rounded"></div>
                  <span>ROA (Bar)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-purple-500 rounded"></div>
                  <span>ROA QoQ (Line)</span>
                </div>
              </div>

              {/* Chart */}
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-center">
                    <CardTitle>ROA直條圖 + QoQ增長率折線圖</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="p-6">
                  <div className="h-80">
                    <ResponsiveContainer width="100%" height="100%">
                      <ComposedChart data={getROAData().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e5e5" />
                        <XAxis 
                          dataKey="quarter" 
                          stroke="#1a1a1a"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="left"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <YAxis 
                          yAxisId="right"
                          orientation="right"
                          stroke="#666666"
                          fontSize={14}
                        />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: 'white',
                            border: '1px solid #e5e5e5',
                            borderRadius: '8px'
                          }}
                        />
                        <Legend />
                        <Bar 
                          yAxisId="left"
                          dataKey="roa" 
                          fill="hsl(var(--primary))"
                          name="ROA (%)"
                        />
                        <Line 
                          yAxisId="right"
                          type="monotone" 
                          dataKey="qoq" 
                          stroke="#9E5CC3"
                          strokeWidth={3}
                          name="ROA QoQ (%)"
                          dot={{ r: 4 }}
                        />
                      </ComposedChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              {/* Data Overview */}
              <div className="grid grid-cols-5 gap-4">
                {getROAData().map((data, index) => (
                  <Card key={index}>
                    <CardContent className="p-4">
                      <div className="text-center space-y-2">
                        <p className="font-medium text-foreground">{data.quarter}</p>
                        <p className="text-sm text-muted-foreground">ROA</p>
                        <p className="font-bold text-primary">{data.roa}%</p>
                        <div className="space-y-1">
                          <p className={`text-xs ${getChangeColor(data.qoq)}`}>
                            QoQ {formatValue(data.qoq, 'percentage')}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* ROA Details Table */}
              <Card>
                <CardHeader>
                  <CardTitle>財務明細</CardTitle>
                </CardHeader>
                <CardContent>
                  <Table>
                    <TableHeader>
                      <TableRow className="bg-muted/50">
                        <TableHead className="text-foreground">年/季</TableHead>
                        <TableHead className="text-foreground">ROE(%)</TableHead>
                        <TableHead className="text-foreground">ROA(%)</TableHead>
                        <TableHead className="text-foreground">稅後淨利</TableHead>
                        <TableHead className="text-foreground">權益總計</TableHead>
                        <TableHead className="text-foreground">資產總計</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {getROAData().map((data, index) => (
                        <TableRow key={index}>
                          <TableCell className="font-medium">{data.quarter}</TableCell>
                          <TableCell className="text-foreground font-medium">{data.roe}%</TableCell>
                          <TableCell className="text-primary font-medium">{data.roa}%</TableCell>
                          <TableCell className="text-foreground font-medium">{data.netIncome} 億</TableCell>
                          <TableCell className="text-foreground font-medium">{data.equity} 億</TableCell>
                          <TableCell className="text-foreground font-medium">{data.assets} 億</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </CardContent>
              </Card>
            </>
          )}

          {!["eps", "liquidity", "profitability", "roe", "roa"].includes(selectedMetric) && (
            <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
              <p className="text-muted-foreground text-lg">{ratioMetrics.find(m => m.id === selectedMetric)?.label} 開發中</p>
            </div>
          )}
        </>
      )}

      {selectedStatement !== "income" && selectedStatement !== "cashflow" && selectedStatement !== "ratio" && (
        <div className="h-64 bg-muted/30 rounded-lg flex items-center justify-center">
          <p className="text-muted-foreground text-lg">{statements.find(s => s.id === selectedStatement)?.label} 開發中</p>
        </div>
      )}
    </div>
  );
};

export default FinancialInfoContent;