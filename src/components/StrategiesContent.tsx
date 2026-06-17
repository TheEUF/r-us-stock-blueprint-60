import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { AnalystStockList } from "@/components/AnalystStockList";
import { SeasonalStockList } from "@/components/SeasonalStockList";
import { PopularStockList } from "@/components/PopularStockList";
import { FinancialStockList } from "@/components/FinancialStockList";
import { InstitutionalStockList } from "@/components/InstitutionalStockList";
import { ETFStockList } from "@/components/ETFStockList";
import { FiveForcesStockList } from "@/components/FiveForcesStockList";
import { MomentumStockList } from "@/components/MomentumStockList";
import InstitutionSelector from "@/components/InstitutionSelector";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigation } from "@/contexts/NavigationContext";

const strategies = [
  { id: "analyst", name: "分析師選股", active: true },
  { id: "seasonal", name: "季節性選股", active: false },
  { id: "fiveforce", name: "五力選股", active: false },
  { id: "trending", name: "熱門排行", active: false },
  { id: "financial", name: "財報選股", active: false },
  { id: "momentum", name: "動能選股", active: false },
  { id: "institutional", name: "投資大師", active: false },
  { id: "etf", name: "ETF", active: false },
];

  const analystFilters = [
    { id: "buy", name: "買進", color: "bg-success" },
    { id: "outperform", name: "表現佳", color: "bg-blue-500" },
    { id: "hold", name: "持有", color: "bg-yellow-500" },
    { id: "underperform", name: "表現差", color: "bg-orange-500" },
    { id: "sell", name: "賣出", color: "bg-destructive" },
  ];

export function StrategiesContent() {
  const { getPageState } = useNavigation();
  const savedState = getPageState('/strategies');
  
  const [selectedStrategy, setSelectedStrategy] = useState("analyst");
  const [selectedFilter, setSelectedFilter] = useState("buy");
  const [selectedMonth, setSelectedMonth] = useState(savedState?.selectedMonth || new Date().getMonth() + 1); // 當前月份
  const [stockCount, setStockCount] = useState(20); // 熱門排行顯示數量
  const [selectedCategory, setSelectedCategory] = useState("growth"); // 財報選股類別
  const [selectedIndustry, setSelectedIndustry] = useState("all"); // 財報選股產業
  const isMobile = useIsMobile();

  // 恢復滾動位置
  useEffect(() => {
    if (savedState?.scrollPosition) {
      window.scrollTo(0, savedState.scrollPosition);
    }
  }, [savedState]);

  return (
    <div className="w-full h-full overflow-hidden">
      <div className="px-3 md:px-6 pt-0 pb-3 md:pb-6 space-y-1 md:space-y-2 w-full h-full overflow-y-auto custom-scrollbar">

        {/* Strategy Tabs - Only this section can scroll horizontally */}
        <div className="w-full overflow-hidden">
          <div className="overflow-x-auto scrollbar-hide">
            <div className="flex space-x-2 p-2 bg-muted rounded-lg" style={{ width: 'max-content' }}>
              {strategies.map((strategy) => (
                <button
                  key={strategy.id}
                  onClick={() => setSelectedStrategy(strategy.id)}
                  className={`px-4 md:px-6 py-3 rounded-md text-sm md:text-base font-normal transition-all whitespace-nowrap flex-shrink-0 touch-target ${
                    selectedStrategy === strategy.id
                      ? "bg-background text-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-background/50"
                  }`}
                >
                  {strategy.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Content Area - Fixed width, no horizontal scroll */}
        <div className="space-y-1 w-full overflow-hidden min-w-0">
          {selectedStrategy === "analyst" ? (
          <>
            {/* Analyst Filters */}
            <div className="flex space-x-2">
              {analystFilters.map((filter) => (
                <Badge
                  key={filter.id}
                  variant={selectedFilter === filter.id ? "default" : "outline"}
                  className={`cursor-pointer transition-colors ${
                    selectedFilter === filter.id
                      ? "bg-primary text-primary-foreground"
                      : "hover:bg-primary/10"
                  }`}
                  onClick={() => setSelectedFilter(filter.id)}
                >
                  {filter.name}
                </Badge>
              ))}
            </div>

            {/* Analyst Stock List */}
            <AnalystStockList filter={selectedFilter} />
          </>
        ) : selectedStrategy === "seasonal" ? (
          <>
            {/* Month Selection */}
            <div className="space-y-3 w-full">
              <div className="grid grid-cols-4 xs:grid-cols-6 gap-2 md:gap-3 w-full">
                {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                  <button
                    key={month}
                    onClick={() => setSelectedMonth(month)}
                    className={`px-3 md:px-4 py-2 md:py-3 rounded-md text-sm md:text-base font-medium transition-all touch-target w-full ${
                      selectedMonth === month
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground"
                    }`}
                  >
                    {month}月
                  </button>
                ))}
              </div>
            </div>

            {/* Seasonal Stock List */}
            <SeasonalStockList selectedMonth={selectedMonth} />
          </>
        ) : selectedStrategy === "trending" ? (
          <>
            {/* Popular Stock List */}
            <PopularStockList stockCount={stockCount} />
          </>
        ) : selectedStrategy === "financial" ? (
          <>
            {/* Financial Stock List */}
            <FinancialStockList 
              selectedCategory={selectedCategory}
              selectedIndustry={selectedIndustry}
              onCategoryChange={setSelectedCategory}
              onIndustryChange={setSelectedIndustry}
            />
          </>
        ) : selectedStrategy === "institutional" ? (
          <>
            {/* Investment Master Representatives */}
            <InstitutionSelector />
          </>
        ) : selectedStrategy === "fiveforce" ? (
          <>
            {/* Five Forces Stock List */}
            <FiveForcesStockList />
          </>
        ) : selectedStrategy === "momentum" ? (
          <>
            {/* Momentum Stock List */}
            <MomentumStockList stockCount={20} />
          </>
        ) : selectedStrategy === "etf" ? (
          <>
            {/* ETF Stock List */}
            <ETFStockList />
          </>
        ) : (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              {strategies.find(s => s.id === selectedStrategy)?.name} 功能開發中...
            </p>
          </div>
          )}
        </div>
      </div>
    </div>
  );
}