import React from 'react';
import { Loader2, AlertCircle, TrendingUp, TrendingDown } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { useMobile } from '@/hooks/use-mobile';
import { useAnalystEstimates, useAnalystGrades } from '../hooks/useAnalystData';
import { calculateGradeDistribution } from '../services/analystService';

interface AnalystOpinionContentProps {
  symbol: string;
}

/**
 * 格式化數字為千分位
 */
const formatNumber = (num: number | undefined): string => {
  if (num === undefined || num === null || isNaN(num)) return '-';
  return num.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
};

/**
 * 格式化大數字（億）
 */
const formatLargeNumber = (num: number | undefined): string => {
  if (num === undefined || num === null || isNaN(num)) return '-';
  const billion = num / 1_000_000_000;
  return `$${billion.toFixed(2)}B`;
};

/**
 * 格式化日期
 */
const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('zh-TW', { year: 'numeric', month: '2-digit', day: '2-digit' });
};

/**
 * 評級進度條組件
 */
const RecommendationBar = ({ label, count, total, color }: { 
  label: string; 
  count: number; 
  total: number; 
  color: string; 
}) => {
  const percentage = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 text-sm text-right font-medium">{count}</div>
      <div className="flex-1 space-y-1">
        <div className="flex justify-between text-sm">
          <span className={color}>{label}</span>
          <span className="text-muted-foreground">{percentage.toFixed(0)}%</span>
        </div>
        <Progress value={percentage} className="h-2" />
      </div>
    </div>
  );
};

const AnalystOpinionContent: React.FC<AnalystOpinionContentProps> = ({ symbol }) => {
  const isMobile = useMobile();
  
  // 取得分析師預估和評級資料
  const { data: estimates, isLoading: estimatesLoading, error: estimatesError } = useAnalystEstimates(symbol, 5);
  const { data: grades, isLoading: gradesLoading, error: gradesError } = useAnalystGrades(symbol, 20);

  // 載入中狀態
  if (estimatesLoading || gradesLoading) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-blue-600 mb-2" />
        <p className="text-sm text-gray-500">載入分析師資料中...</p>
      </div>
    );
  }

  // 錯誤狀態
  if (estimatesError && gradesError) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <AlertCircle className="h-8 w-8 text-red-600 mb-2" />
        <p className="text-sm text-gray-500">載入分析師資料時發生錯誤</p>
      </div>
    );
  }

  // 計算評級分布
  const gradeDistribution = grades && grades.length > 0 
    ? calculateGradeDistribution(grades) 
    : { strongBuy: 0, buy: 0, hold: 0, sell: 0, strongSell: 0, total: 0 };

  // 取得最新的預估資料
  const latestEstimate = estimates && estimates.length > 0 ? estimates[0] : null;

  // 手機版
  if (isMobile) {
    return (
      <div className="px-4 space-y-6">
        {/* 評級分布 */}
        {grades && grades.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">分析師評級分布</CardTitle>
              <p className="text-sm text-gray-500">基於最近 {grades.length} 個評級</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <RecommendationBar 
                label="強力買入" 
                count={gradeDistribution.strongBuy} 
                total={gradeDistribution.total}
                color="text-green-600"
              />
              <RecommendationBar 
                label="買入" 
                count={gradeDistribution.buy} 
                total={gradeDistribution.total}
                color="text-green-500"
              />
              <RecommendationBar 
                label="持有" 
                count={gradeDistribution.hold} 
                total={gradeDistribution.total}
                color="text-yellow-600"
              />
              <RecommendationBar 
                label="賣出" 
                count={gradeDistribution.sell} 
                total={gradeDistribution.total}
                color="text-red-500"
              />
              <RecommendationBar 
                label="強力賣出" 
                count={gradeDistribution.strongSell} 
                total={gradeDistribution.total}
                color="text-red-600"
              />
            </CardContent>
          </Card>
        )}

        {/* 分析師預估 */}
        {latestEstimate && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">分析師預估</CardTitle>
              <p className="text-sm text-gray-500">預估年度: {formatDate(latestEstimate.date)}</p>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>項目</TableHead>
                    <TableHead className="text-right">低</TableHead>
                    <TableHead className="text-right">平均</TableHead>
                    <TableHead className="text-right">高</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">營收</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedRevenueLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedRevenueAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedRevenueHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EPS</TableCell>
                    <TableCell className="text-right">${formatNumber(latestEstimate.estimatedEpsLow)}</TableCell>
                    <TableCell className="text-right font-semibold">${formatNumber(latestEstimate.estimatedEpsAvg)}</TableCell>
                    <TableCell className="text-right">${formatNumber(latestEstimate.estimatedEpsHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EBITDA</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedEbitdaLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedEbitdaAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedEbitdaHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">淨利</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedNetIncomeLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedNetIncomeAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedNetIncomeHigh)}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className="mt-4 text-xs text-gray-500">
                <p>營收預估分析師數: {latestEstimate.numberAnalystEstimatedRevenue}</p>
                <p>EPS 預估分析師數: {latestEstimate.numberAnalystsEstimatedEps}</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* 最近評級變化 */}
        {grades && grades.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">最近評級變化</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {grades.slice(0, 10).map((grade, index) => (
                  <div key={index} className="border-b pb-3 last:border-b-0">
                    <div className="flex justify-between items-start mb-1">
                      <span className="font-semibold text-sm">{grade.gradingCompany}</span>
                      <span className="text-xs text-gray-500">{formatDate(grade.date)}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <span className="text-gray-600">{grade.previousGrade}</span>
                      {grade.newGrade !== grade.previousGrade && (
                        <>
                          {grade.newGrade.toLowerCase().includes('buy') || grade.newGrade.toLowerCase().includes('overweight') ? (
                            <TrendingUp className="h-4 w-4 text-red-600" />
                          ) : grade.newGrade.toLowerCase().includes('sell') || grade.newGrade.toLowerCase().includes('underweight') ? (
                            <TrendingDown className="h-4 w-4 text-green-600" />
                          ) : null}
                        </>
                      )}
                      <span className="font-semibold text-blue-600">{grade.newGrade}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* 無資料狀態 */}
        {(!grades || grades.length === 0) && (!estimates || estimates.length === 0) && (
          <div className="flex flex-col items-center justify-center py-12">
            <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
            <p className="text-sm text-gray-500">暫無分析師資料</p>
          </div>
        )}
      </div>
    );
  }

  // 桌面版
  return (
    <div className="px-6 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* 評級分布 */}
        {grades && grades.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>分析師評級分布</CardTitle>
              <p className="text-sm text-gray-500">基於最近 {grades.length} 個評級</p>
            </CardHeader>
            <CardContent className="space-y-3">
              <RecommendationBar 
                label="強力買入" 
                count={gradeDistribution.strongBuy} 
                total={gradeDistribution.total}
                color="text-green-600"
              />
              <RecommendationBar 
                label="買入" 
                count={gradeDistribution.buy} 
                total={gradeDistribution.total}
                color="text-green-500"
              />
              <RecommendationBar 
                label="持有" 
                count={gradeDistribution.hold} 
                total={gradeDistribution.total}
                color="text-yellow-600"
              />
              <RecommendationBar 
                label="賣出" 
                count={gradeDistribution.sell} 
                total={gradeDistribution.total}
                color="text-red-500"
              />
              <RecommendationBar 
                label="強力賣出" 
                count={gradeDistribution.strongSell} 
                total={gradeDistribution.total}
                color="text-red-600"
              />
            </CardContent>
          </Card>
        )}

        {/* 分析師預估 */}
        {latestEstimate && (
          <Card>
            <CardHeader>
              <CardTitle>分析師預估</CardTitle>
              <p className="text-sm text-gray-500">預估年度: {formatDate(latestEstimate.date)}</p>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>項目</TableHead>
                    <TableHead className="text-right">低</TableHead>
                    <TableHead className="text-right">平均</TableHead>
                    <TableHead className="text-right">高</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-medium">營收</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedRevenueLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedRevenueAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedRevenueHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EPS</TableCell>
                    <TableCell className="text-right">${formatNumber(latestEstimate.estimatedEpsLow)}</TableCell>
                    <TableCell className="text-right font-semibold">${formatNumber(latestEstimate.estimatedEpsAvg)}</TableCell>
                    <TableCell className="text-right">${formatNumber(latestEstimate.estimatedEpsHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">EBITDA</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedEbitdaLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedEbitdaAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedEbitdaHigh)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-medium">淨利</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedNetIncomeLow)}</TableCell>
                    <TableCell className="text-right font-semibold">{formatLargeNumber(latestEstimate.estimatedNetIncomeAvg)}</TableCell>
                    <TableCell className="text-right">{formatLargeNumber(latestEstimate.estimatedNetIncomeHigh)}</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
              <div className="mt-4 text-xs text-gray-500">
                <p>營收預估分析師數: {latestEstimate.numberAnalystEstimatedRevenue}</p>
                <p>EPS 預估分析師數: {latestEstimate.numberAnalystsEstimatedEps}</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* 最近評級變化 */}
      {grades && grades.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>最近評級變化</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>日期</TableHead>
                  <TableHead>分析機構</TableHead>
                  <TableHead>原評級</TableHead>
                  <TableHead>新評級</TableHead>
                  <TableHead className="text-center">變化</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {grades.slice(0, 15).map((grade, index) => (
                  <TableRow key={index}>
                    <TableCell>{formatDate(grade.date)}</TableCell>
                    <TableCell className="font-medium">{grade.gradingCompany}</TableCell>
                    <TableCell className="text-gray-600">{grade.previousGrade}</TableCell>
                    <TableCell className="font-semibold text-blue-600">{grade.newGrade}</TableCell>
                    <TableCell className="text-center">
                      {grade.newGrade !== grade.previousGrade && (
                        <>
                          {grade.newGrade.toLowerCase().includes('buy') || grade.newGrade.toLowerCase().includes('overweight') ? (
                            <TrendingUp className="h-4 w-4 text-red-600 inline" />
                          ) : grade.newGrade.toLowerCase().includes('sell') || grade.newGrade.toLowerCase().includes('underweight') ? (
                            <TrendingDown className="h-4 w-4 text-green-600 inline" />
                          ) : (
                            <span className="text-gray-400">-</span>
                          )}
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* 無資料狀態 */}
      {(!grades || grades.length === 0) && (!estimates || estimates.length === 0) && (
        <div className="flex flex-col items-center justify-center py-12">
          <AlertCircle className="h-8 w-8 text-gray-400 mb-2" />
          <p className="text-sm text-gray-500">暫無分析師資料</p>
        </div>
      )}
    </div>
  );
};

export default AnalystOpinionContent;

