import { useState } from "react";
import { mockEarningsCalls } from "@/data/mockEarningsCalls";
import { EarningsCall, EarningsCallFilters } from "@/types/earningsCall";
import { EarningsCallCard } from "@/components/EarningsCallCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Search, TrendingUp, TrendingDown, Calendar, Building2 } from "lucide-react";

export default function EarningsCalls() {
  const [selectedCall, setSelectedCall] = useState<EarningsCall>(mockEarningsCalls[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<EarningsCallFilters>({
    country: "all",
    dateRange: "30days",
    industry: "all",
    sortBy: "date"
  });

  const filteredCalls = mockEarningsCalls.filter(call => {
    const matchesSearch = call.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         call.companyName.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  const isPositive = selectedCall.priceChange >= 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto p-4">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">法說會逐字稿中心</h1>
          <p className="text-muted-foreground">查看最新的企業法說會逐字稿、AI智能摘要和財務指標</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左側：列表 */}
          <div className="lg:col-span-1 space-y-4">
            {/* 搜尋和篩選 */}
            <Card>
              <CardContent className="p-4 space-y-3">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="搜尋公司或代碼..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-9"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Select value={filters.country} onValueChange={(value) => setFilters({...filters, country: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部國家</SelectItem>
                      <SelectItem value="US">US 美國</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filters.dateRange} onValueChange={(value) => setFilters({...filters, dateRange: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7days">最近 7 天</SelectItem>
                      <SelectItem value="30days">最近 30 天</SelectItem>
                      <SelectItem value="90days">最近 90 天</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filters.industry} onValueChange={(value) => setFilters({...filters, industry: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">全部產業</SelectItem>
                      <SelectItem value="tech">科技</SelectItem>
                      <SelectItem value="finance">金融</SelectItem>
                    </SelectContent>
                  </Select>
                  <Select value={filters.sortBy} onValueChange={(value) => setFilters({...filters, sortBy: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="date">日期排序</SelectItem>
                      <SelectItem value="change">漲跌排序</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* 法說會列表 */}
            <div className="space-y-3">
              {filteredCalls.map((call) => (
                <EarningsCallCard
                  key={call.id}
                  call={call}
                  isSelected={selectedCall.id === call.id}
                  onClick={() => setSelectedCall(call)}
                />
              ))}
            </div>
          </div>

          {/* 右側：詳情 */}
          <div className="lg:col-span-2 space-y-4">
            {/* 基本資訊 */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-2xl font-bold">{selectedCall.symbol}</CardTitle>
                    <p className="text-muted-foreground mt-1">{selectedCall.companyName}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">${selectedCall.stockPrice.toFixed(2)}</div>
                    <div className={`text-sm flex items-center justify-end gap-1 ${isPositive ? "text-green-600" : "text-red-600"}`}>
                      {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                      {isPositive ? "+" : ""}{selectedCall.priceChange.toFixed(2)} ({isPositive ? "+" : ""}{selectedCall.priceChangePercent.toFixed(2)}%)
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {selectedCall.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Building2 className="h-4 w-4" />
                    {selectedCall.industry}
                  </div>
                  <Badge>{selectedCall.quarter} {selectedCall.year}</Badge>
                </div>
              </CardHeader>
            </Card>

            {/* AI 智能摘要 */}
            <Card>
              <CardHeader>
                <CardTitle>AI 智能摘要</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">一句話總結</h3>
                  <p className="text-sm">{selectedCall.summary.oneLine}</p>
                </div>
                <Separator />
                <div>
                  <h3 className="font-semibold mb-2">重點摘要</h3>
                  <ul className="space-y-1">
                    {selectedCall.summary.keyPoints.map((point, index) => (
                      <li key={index} className="text-sm flex items-start gap-2">
                        <span className="text-primary mt-1">•</span>
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <Separator />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h3 className="font-semibold mb-2 text-green-600">機會</h3>
                    <ul className="space-y-1">
                      {selectedCall.summary.opportunities.map((opp, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <TrendingUp className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                          <span>{opp}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-2 text-red-600">風險</h3>
                    <ul className="space-y-1">
                      {selectedCall.summary.risks.map((risk, index) => (
                        <li key={index} className="text-sm flex items-start gap-2">
                          <TrendingDown className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                          <span>{risk}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 財務指標 */}
            <Card>
              <CardHeader>
                <CardTitle>財務指標</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground">營收 (百萬美元)</p>
                    <p className="text-lg font-semibold">${selectedCall.financialMetrics.revenue.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">營收 YoY</p>
                    <p className={`text-lg font-semibold ${selectedCall.financialMetrics.revenueYoY >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {selectedCall.financialMetrics.revenueYoY >= 0 ? "+" : ""}{selectedCall.financialMetrics.revenueYoY.toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">營收 QoQ</p>
                    <p className={`text-lg font-semibold ${selectedCall.financialMetrics.revenueQoQ >= 0 ? "text-green-600" : "text-red-600"}`}>
                      {selectedCall.financialMetrics.revenueQoQ >= 0 ? "+" : ""}{selectedCall.financialMetrics.revenueQoQ.toFixed(1)}%
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">毛利率</p>
                    <p className="text-lg font-semibold">{selectedCall.financialMetrics.grossMargin.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">營益率</p>
                    <p className="text-lg font-semibold">{selectedCall.financialMetrics.operatingMargin.toFixed(1)}%</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">EPS</p>
                    <p className="text-lg font-semibold">${selectedCall.financialMetrics.eps.toFixed(2)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* 完整逐字稿 */}
            <Card>
              <CardHeader>
                <CardTitle>完整逐字稿</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  <p className="whitespace-pre-wrap text-sm">{selectedCall.transcript}</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
