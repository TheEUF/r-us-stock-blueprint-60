import { useState, useMemo, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Search, TrendingUp, TrendingDown, Loader2 } from "lucide-react";
import { mockEarningsCalls } from "@/data/mockEarningsCalls";
import type { EarningsCall } from "@/types/earningsCall";
import { getStockQuote } from "@/services/stockQuoteService";

export function EarningsCallsContent() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("all");
  const [selectedTimeRange, setSelectedTimeRange] = useState("30");
  const [selectedIndustry, setSelectedIndustry] = useState("all");
  const [sortBy, setSortBy] = useState("date");
  const [selectedCall, setSelectedCall] = useState<EarningsCall>(mockEarningsCalls[0]);
  const [prices, setPrices] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});
  const [loadingPrices, setLoadingPrices] = useState(false);

  // 獲取所有法說會相關股票的即時價格
  useEffect(() => {
    const fetchPrices = async () => {
      setLoadingPrices(true);
      const symbols = Array.from(new Set(mockEarningsCalls.map(call => call.symbol)));
      const newPrices: Record<string, { price: number; change: number; changePercent: number }> = {};

      try {
        await Promise.all(
          symbols.map(async (symbol) => {
            const quote = await getStockQuote(symbol);
            if (quote) {
              newPrices[symbol] = {
                price: quote.price,
                change: quote.change,
                changePercent: quote.changesPercentage
              };
            }
          })
        );
        setPrices(newPrices);
      } catch (error) {
        console.error("Error fetching stock prices:", error);
      } finally {
        setLoadingPrices(false);
      }
    };

    fetchPrices();
    
    // 每 60 秒更新一次價格
    const intervalId = setInterval(fetchPrices, 60000);
    return () => clearInterval(intervalId);
  }, []);

  // 篩選和排序法說會
  const filteredCalls = useMemo(() => {
    let filtered = mockEarningsCalls;

    // 搜尋篩選
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(
        (call) =>
          call.companyName.toLowerCase().includes(query) ||
          call.symbol.toLowerCase().includes(query)
      );
    }

    // 國家篩選
    if (selectedCountry !== "all") {
      filtered = filtered.filter((call) => call.country === selectedCountry);
    }

    // 產業篩選
    if (selectedIndustry !== "all") {
      filtered = filtered.filter((call) => call.industry === selectedIndustry);
    }

    // 時間範圍篩選
    const now = new Date();
    const daysAgo = parseInt(selectedTimeRange);
    const cutoffDate = new Date(now.getTime() - daysAgo * 24 * 60 * 60 * 1000);
    filtered = filtered.filter((call) => new Date(call.date) >= cutoffDate);

    // 排序
    filtered.sort((a, b) => {
      if (sortBy === "date") {
        return new Date(b.date).getTime() - new Date(a.date).getTime();
      }
      return 0;
    });

    return filtered;
  }, [searchQuery, selectedCountry, selectedTimeRange, selectedIndustry, sortBy]);

  // 獲取當前顯示的價格資訊
  const getPriceInfo = (symbol: string, fallbackPrice: number, fallbackChange: number, fallbackPercent: number) => {
    if (prices[symbol]) {
      return {
        price: prices[symbol].price,
        change: prices[symbol].change,
        changePercent: prices[symbol].changePercent
      };
    }
    return {
      price: fallbackPrice,
      change: fallbackChange,
      changePercent: fallbackPercent
    };
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-6">
      {/* 左側：法說會列表 */}
      <div className="space-y-4">
        {/* 搜尋框 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="搜尋公司或代碼..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* 篩選器 */}
        <div className="grid grid-cols-2 gap-2">
          <Select value={selectedCountry} onValueChange={setSelectedCountry}>
            <SelectTrigger>
              <SelectValue placeholder="選擇國家" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部國家</SelectItem>
              <SelectItem value="US">US 美國</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedTimeRange} onValueChange={setSelectedTimeRange}>
            <SelectTrigger>
              <SelectValue placeholder="時間範圍" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">最近 7 天</SelectItem>
              <SelectItem value="30">最近 30 天</SelectItem>
              <SelectItem value="90">最近 90 天</SelectItem>
            </SelectContent>
          </Select>

          <Select value={selectedIndustry} onValueChange={setSelectedIndustry}>
            <SelectTrigger>
              <SelectValue placeholder="產業" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部產業</SelectItem>
              <SelectItem value="半導體">半導體</SelectItem>
              <SelectItem value="電動車">電動車</SelectItem>
              <SelectItem value="軟體">軟體</SelectItem>
              <SelectItem value="消費電子">消費電子</SelectItem>
              <SelectItem value="電商">電商</SelectItem>
              <SelectItem value="社群媒體">社群媒體</SelectItem>
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="排序" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">日期排序</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* 法說會卡片列表 */}
        <div className="space-y-3 h-[calc(100vh-300px)] min-h-[500px] overflow-y-auto custom-scrollbar">
          {filteredCalls.map((call) => {
            const priceInfo = getPriceInfo(call.symbol, call.stockPrice, call.priceChange, call.priceChangePercent);
            
            return (
              <Card
                key={call.id}
                className={`cursor-pointer transition-all hover:shadow-md ${
                  selectedCall?.id === call.id ? "ring-2 ring-primary" : ""
                }`}
                onClick={() => setSelectedCall(call)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-lg">{call.symbol}</h3>
                      <p className="text-sm text-muted-foreground">{call.companyName}</p>
                    </div>
                    <div className="text-right">
                      {loadingPrices && !prices[call.symbol] ? (
                        <div className="flex items-center justify-end h-6">
                          <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                        </div>
                      ) : (
                        <>
                          <p className="font-semibold">${priceInfo.price.toFixed(2)}</p>
                          <p
                            className={`text-sm flex items-center gap-1 ${
                              priceInfo.change >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {priceInfo.change >= 0 ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : (
                              <TrendingDown className="h-3 w-3" />
                            )}
                            {priceInfo.change >= 0 ? "+" : ""}
                            {priceInfo.change.toFixed(2)} ({priceInfo.changePercent >= 0 ? "+" : ""}
                            {priceInfo.changePercent.toFixed(2)}%)
                          </p>
                        </>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Badge variant="secondary" className="text-xs">
                      {call.quarter}
                    </Badge>
                    <span>{call.date}</span>
                  </div>
                  <p className="text-sm line-clamp-2">{call.summary.oneLine}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* 右側：法說會詳情 */}
      {selectedCall && (
        <div className="space-y-6">
          {/* 標題和基本資訊 */}
          <div>
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedCall.symbol}</h2>
                <p className="text-lg text-muted-foreground">{selectedCall.companyName}</p>
              </div>
              <div className="text-right">
                {loadingPrices && !prices[selectedCall.symbol] ? (
                  <div className="flex items-center justify-end h-10">
                    <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                  </div>
                ) : (
                  <>
                    {(() => {
                      const priceInfo = getPriceInfo(selectedCall.symbol, selectedCall.stockPrice, selectedCall.priceChange, selectedCall.priceChangePercent);
                      return (
                        <>
                          <p className="text-3xl font-bold">${priceInfo.price.toFixed(2)}</p>
                          <p
                            className={`text-lg flex items-center gap-1 justify-end ${
                              priceInfo.change >= 0 ? "text-green-600" : "text-red-600"
                            }`}
                          >
                            {priceInfo.change >= 0 ? (
                              <TrendingUp className="h-4 w-4" />
                            ) : (
                              <TrendingDown className="h-4 w-4" />
                            )}
                            {priceInfo.change >= 0 ? "+" : ""}
                            {priceInfo.change.toFixed(2)} ({priceInfo.changePercent >= 0 ? "+" : ""}
                            {priceInfo.changePercent.toFixed(2)}%)
                          </p>
                        </>
                      );
                    })()}
                  </>
                )}
              </div>
            </div>
            <div className="flex items-center gap-3 text-sm text-muted-foreground">
              <Badge variant="outline">{selectedCall.date}</Badge>
              <Badge variant="outline">{selectedCall.industry}</Badge>
              <Badge variant="secondary">{selectedCall.quarter}</Badge>
            </div>
          </div>

          <Separator />

          {/* AI 智能摘要 */}
          <div>
            <h3 className="text-xl font-semibold mb-4">AI 智能摘要</h3>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2">一句話總結</h4>
                <p className="text-muted-foreground">{selectedCall.summary.oneLine}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">重點摘要</h4>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground">
                  {selectedCall.summary.keyPoints.map((point, index) => (
                    <li key={index}>{point}</li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold mb-2 text-green-600">機會</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {selectedCall.summary.opportunities.map((opp, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <TrendingUp className="h-4 w-4 text-green-600 mt-0.5 flex-shrink-0" />
                        <span>{opp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-2 text-red-600">風險</h4>
                  <ul className="space-y-1 text-sm text-muted-foreground">
                    {selectedCall.summary.risks.map((risk, index) => (
                      <li key={index} className="flex items-start gap-2">
                        <TrendingDown className="h-4 w-4 text-red-600 mt-0.5 flex-shrink-0" />
                        <span>{risk}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <Separator />

          {/* 財務指標 */}
          <div>
            <h3 className="text-xl font-semibold mb-4">財務指標</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">營收 (百萬美元)</p>
                <p className="text-2xl font-bold">${selectedCall.financialMetrics.revenue.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">營收 YoY</p>
                <p className={`text-2xl font-bold ${selectedCall.financialMetrics.revenueYoY >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {selectedCall.financialMetrics.revenueYoY >= 0 ? "+" : ""}{selectedCall.financialMetrics.revenueYoY}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">營收 QoQ</p>
                <p className={`text-2xl font-bold ${selectedCall.financialMetrics.revenueQoQ >= 0 ? "text-green-600" : "text-red-600"}`}>
                  {selectedCall.financialMetrics.revenueQoQ >= 0 ? "+" : ""}{selectedCall.financialMetrics.revenueQoQ}%
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">毛利率</p>
                <p className="text-2xl font-bold">{selectedCall.financialMetrics.grossMargin}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">營益率</p>
                <p className="text-2xl font-bold">{selectedCall.financialMetrics.operatingMargin}%</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-1">EPS</p>
                <p className="text-2xl font-bold">${selectedCall.financialMetrics.eps}</p>
              </div>
            </div>
          </div>

          <Separator />

          {/* 完整逐字稿 */}
          <div>
            <h3 className="text-xl font-semibold mb-4">完整逐字稿</h3>
            <div className="prose prose-sm max-w-none">
              <p className="text-muted-foreground whitespace-pre-line">{selectedCall.transcript}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
