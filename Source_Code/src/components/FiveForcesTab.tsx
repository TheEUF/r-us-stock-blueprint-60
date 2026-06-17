import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useFinancialRatios } from '@/hooks/useFinancialRatios';
import { useBalanceSheet } from '@/hooks/useBalanceSheet';
import { useStockDetail } from '@/hooks/useStockDetail';
import { Loader2, TrendingUp, DollarSign, AlertTriangle, Calculator, BarChart3 } from 'lucide-react';
import { RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, Tooltip } from 'recharts';

interface FiveForcesTabProps {
  symbol: string;
}

interface ForceScore {
  category: string;
  score: number;
  fullMark: number;
}

const FiveForcesTab: React.FC<FiveForcesTabProps> = ({ symbol }) => {
  const { data: ratiosData, isLoading: ratiosLoading } = useFinancialRatios(symbol);
  const { data: balanceData, isLoading: balanceLoading } = useBalanceSheet(symbol);
  const { data: stockData, isLoading: stockLoading } = useStockDetail(symbol);

  const isLoading = ratiosLoading || balanceLoading || stockLoading;

  // 計算五力評分
  const fiveForces = useMemo<ForceScore[]>(() => {
    if (!ratiosData || !balanceData || !stockData) {
      return [];
    }

    const latestRatio = ratiosData[0];
    const latestBalance = balanceData[0];

    // 1. 競爭力評分 (基於 ROE 和市場表現)
    const roe = latestRatio?.returnOnEquity || 0;
    const competitivenessScore = Math.min(100, Math.max(0, (roe / 0.2) * 100)); // ROE 20% = 100分

    // 2. 盈利評分 (基於 ROA 和毛利率)
    const roa = latestRatio?.returnOnAssets || 0;
    const grossProfitMargin = latestRatio?.grossProfitMargin || 0;
    const profitabilityScore = Math.min(100, ((roa / 0.15) * 50 + (grossProfitMargin / 0.5) * 50)); // ROA 15% + 毛利率 50%

    // 3. 風險評分 (基於負債比率和流動比率，分數越高風險越低)
    const debtRatio = latestBalance?.totalDebt && latestBalance?.totalAssets 
      ? (latestBalance.totalDebt / latestBalance.totalAssets) 
      : 0;
    const currentRatio = latestRatio?.currentRatio || 0;
    const riskScore = Math.min(100, ((1 - Math.min(1, debtRatio)) * 50 + Math.min(currentRatio / 2, 1) * 50)); // 低負債 + 高流動性

    // 4. 估值評分 (基於 P/E 和 P/B，適中的估值得高分)
    const pe = stockData?.pe || 0;
    const pb = latestRatio?.priceToBookRatio || 0;
    const peScore = pe > 0 && pe < 30 ? (1 - Math.abs(pe - 15) / 15) * 100 : 50; // 理想 P/E = 15
    const pbScore = pb > 0 && pb < 5 ? (1 - Math.abs(pb - 2) / 2) * 100 : 50; // 理想 P/B = 2
    const valuationScore = Math.min(100, (peScore + pbScore) / 2);

    // 5. 籌碼與技術評分 (基於成交量和價格變化)
    const volume = stockData?.volume || 0;
    const avgVolume = stockData?.avgVolume || 1;
    const volumeRatio = volume / avgVolume;
    const priceChange = stockData?.changesPercentage || 0;
    const technicalScore = Math.min(100, (Math.min(volumeRatio, 2) / 2) * 50 + (priceChange > 0 ? 50 : 30));

    return [
      { category: '競爭力', score: Math.round(competitivenessScore), fullMark: 100 },
      { category: '盈利', score: Math.round(profitabilityScore), fullMark: 100 },
      { category: '風險', score: Math.round(riskScore), fullMark: 100 },
      { category: '估值', score: Math.round(valuationScore), fullMark: 100 },
      { category: '籌碼與技術', score: Math.round(technicalScore), fullMark: 100 }
    ];
  }, [ratiosData, balanceData, stockData]);

  // 計算詳細指標
  const detailedMetrics = useMemo(() => {
    if (!ratiosData || !balanceData || !stockData) {
      return null;
    }

    const latestRatio = ratiosData[0];
    const latestBalance = balanceData[0];

    return {
      // 競爭力
      competitiveness: {
        roe: latestRatio?.returnOnEquity || 0,
        marketCap: stockData?.marketCapRaw || 0,
        revenue: latestBalance?.totalAssets || 0,
      },
      // 盈利
      profitability: {
        roa: latestRatio?.returnOnAssets || 0,
        grossProfitMargin: latestRatio?.grossProfitMargin || 0,
        netProfitMargin: latestRatio?.netProfitMargin || 0,
        operatingProfitMargin: latestRatio?.operatingProfitMargin || 0,
      },
      // 風險
      risk: {
        debtRatio: latestBalance?.totalDebt && latestBalance?.totalAssets 
          ? (latestBalance.totalDebt / latestBalance.totalAssets) * 100
          : 0,
        currentRatio: latestRatio?.currentRatio || 0,
        quickRatio: latestRatio?.quickRatio || 0,
      },
      // 估值
      valuation: {
        pe: stockData?.pe || 0,
        pb: latestRatio?.priceToBookRatio || 0,
        ps: latestRatio?.priceToSalesRatio || 0,
        priceToFreeCashFlowsRatio: latestRatio?.priceToFreeCashFlowsRatio || 0,
      },
      // 籌碼與技術
      technical: {
        volume: stockData?.volume || 0,
        avgVolume: stockData?.avgVolume || 0,
        volumeRatio: stockData?.volume && stockData?.avgVolume 
          ? (stockData.volume / stockData.avgVolume) 
          : 0,
        priceChange: stockData?.changesPercentage || 0,
      },
    };
  }, [ratiosData, balanceData, stockData]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (fiveForces.length === 0 || !detailedMetrics) {
    return <div className="text-center p-8 text-gray-500">無資料</div>;
  }

  const getScoreColor = (score: number) => {
    if (score >= 70) return 'text-green-600';
    if (score >= 40) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreBgColor = (score: number) => {
    if (score >= 70) return 'bg-green-100';
    if (score >= 40) return 'bg-yellow-100';
    return 'bg-red-100';
  };

  return (
    <div className="space-y-6">
      {/* 五力雷達圖 */}
      <Card>
        <CardHeader>
          <CardTitle>五力分析雷達圖</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={400}>
            <RadarChart data={fiveForces}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
              <Radar
                name="評分"
                dataKey="score"
                stroke="#3b82f6"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
          <div className="mt-4 text-center text-sm text-gray-500">
            評分範圍：0-100 分（分數越高表現越好）
          </div>
        </CardContent>
      </Card>

      {/* 五力詳細分析 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* 1. 競爭力 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">競爭力</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-4 ${getScoreColor(fiveForces[0].score)}`}>
              {fiveForces[0].score} 分
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">ROE (股東權益報酬率)</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.competitiveness.roe || 0) * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">市值</span>
                <span className="font-medium">
                  ${(Number(detailedMetrics.competitiveness.marketCap || 0) / 1e9).toFixed(2)}B
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 2. 盈利 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">盈利</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-4 ${getScoreColor(fiveForces[1].score)}`}>
              {fiveForces[1].score} 分
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">ROA (資產報酬率)</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.profitability.roa || 0) * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">毛利率</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.profitability.grossProfitMargin || 0) * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">淨利率</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.profitability.netProfitMargin || 0) * 100).toFixed(2)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 3. 風險 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">風險</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-4 ${getScoreColor(fiveForces[2].score)}`}>
              {fiveForces[2].score} 分
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">負債比率</span>
                <span className="font-medium">
                  {Number(detailedMetrics.risk.debtRatio || 0).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">流動比率</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.risk.currentRatio || 0) * 100).toFixed(2)}%
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">速動比率</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.risk.quickRatio || 0) * 100).toFixed(2)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 4. 估值 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">估值</CardTitle>
            <Calculator className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-4 ${getScoreColor(fiveForces[3].score)}`}>
              {fiveForces[3].score} 分
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">P/E (本益比)</span>
                <span className="font-medium">
                  {Number(detailedMetrics.valuation.pe || 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">P/B (股價淨值比)</span>
                <span className="font-medium">
                  {Number(detailedMetrics.valuation.pb || 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">P/S (股價營收比)</span>
                <span className="font-medium">
                  {Number(detailedMetrics.valuation.ps || 0).toFixed(2)}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 5. 籌碼與技術 */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-base font-medium">籌碼與技術</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className={`text-2xl font-bold mb-4 ${getScoreColor(fiveForces[4].score)}`}>
              {fiveForces[4].score} 分
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-500">成交量</span>
                <span className="font-medium">
                  {(Number(detailedMetrics.technical.volume || 0) / 1e6).toFixed(2)}M
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">量比</span>
                <span className="font-medium">
                  {Number(detailedMetrics.technical.volumeRatio || 0).toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-500">漲跌幅</span>
                <span className={`font-medium ${detailedMetrics.technical.priceChange >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {detailedMetrics.technical.priceChange >= 0 ? '+' : ''}
                  {Number(detailedMetrics.technical.priceChange || 0).toFixed(2)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* 綜合評分 */}
        <Card className="md:col-span-2 lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-base font-medium">綜合評分</CardTitle>
          </CardHeader>
          <CardContent>
            {(() => {
              const avgScore = Math.round(
                fiveForces.reduce((sum, force) => sum + force.score, 0) / fiveForces.length
              );
              return (
                <>
                  <div className={`text-4xl font-bold mb-4 ${getScoreColor(avgScore)}`}>
                    {avgScore} 分
                  </div>
                  <div className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getScoreBgColor(avgScore)} ${getScoreColor(avgScore)}`}>
                    {avgScore >= 70 ? '優秀' : avgScore >= 40 ? '中等' : '需改善'}
                  </div>
                  <div className="mt-4 text-xs text-gray-500">
                    基於五個維度的平均評分
                  </div>
                </>
              );
            })()}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default FiveForcesTab;

