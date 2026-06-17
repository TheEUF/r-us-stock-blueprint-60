import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useNavigation } from "@/contexts/NavigationContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MarketIndicesSection } from "./MarketIndicesSection";
import { StockListItem } from "./StockListItem";
import { MomentumStockItem } from "./MomentumStockItem";
import { MostActiveStocksList } from "./MostActiveStocksList";
import { BottomNavigation } from "./BottomNavigation";
import { AnalystRankingsList } from "./AnalystRankingsList";
import { FiveForceRankingsList } from "./FiveForceRankingsList";
import { MomentumRankingsList } from "./MomentumRankingsList";
import { RealtimeMarketIndexCard } from "./RealtimeMarketIndexCard";
import { stockCategories, stockData } from "@/data/mockData";
import { Search } from "lucide-react";
import { NewsTicker } from "./NewsTicker";
export function InvestmentHomepage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { savePageState, getPageState } = useNavigation();
  
  // 從 NavigationContext 初始化 activeCategory，避免覆蓋已保存的狀態
  const [activeCategory, setActiveCategory] = useState(() => {
    const savedState = getPageState('/');
    return savedState?.activeCategory || "hot";
  });

  // 當頁籤改變時，保存狀態
  useEffect(() => {
    savePageState('/', { activeCategory });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeCategory]);

  // 統一的個股點擊處理函數 - 確保在導航前保存頁籤狀態
  const handleStockClick = (symbol: string) => {
    // 保存當前頁籤狀態
    savePageState('/', { activeCategory });
    // 導航到個股頁面
    navigate(`/stock/${symbol}`);
  };

  const [searchQuery, setSearchQuery] = useState("");
  const currentStocks = stockData[activeCategory as keyof typeof stockData];
  const displayedStocks = currentStocks.slice(0, 20);
  return <div className="min-h-screen bg-background">
      {/* Desktop Layout */}
      <div className="hidden md:block">
        <div className="p-6 space-y-6">
          {/* Market Indices Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <MarketIndicesSection />
          </div>

          {/* Stock Categories and List */}
          <div>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg font-semibold">股票排行</CardTitle>
              </CardHeader>
              <CardContent>
                {/* 快訊區域 - 桌面版 */}
                <NewsTicker />

                <div>
                   <div 
                     className="w-full py-2 scrollbar-hide"
                     style={{ 
                       display: 'flex',
                       gap: '8px',
                       width: '100%',
                       overflowX: 'auto',
                       scrollbarWidth: 'none',
                       msOverflowStyle: 'none',
                       WebkitOverflowScrolling: 'touch'
                     }}
                   >
                    {stockCategories.map(category => (
                      <button
                        key={category.id}
                        onClick={() => setActiveCategory(category.id)}
                        className={`text-sm rounded-full transition-all whitespace-nowrap ${
                          activeCategory === category.id
                            ? 'bg-[#333333] text-white font-semibold'
                            : 'bg-[#F3F4F6] text-[#666666] font-normal hover:bg-gray-200'
                        }`}
                        style={{ 
                          height: '34px',
                          paddingLeft: '16px',
                          paddingRight: '16px',
                          minWidth: 'fit-content',
                          flexShrink: '0'
                        }}
                      >
                        {category.name}
                      </button>
                    ))}
                  </div>
                  
                  <div className="mt-4">
                    {activeCategory === "hot" ? (
                      <MostActiveStocksList onStockClick={handleStockClick} />
                    ) : activeCategory === "analyst" ? (
                      <AnalystRankingsList onStockClick={handleStockClick} />
                    ) : activeCategory === "strength" ? (
                      <FiveForceRankingsList onStockClick={handleStockClick} />
                    ) : activeCategory === "momentum" ? (
                      <MomentumRankingsList onStockClick={handleStockClick} />
                    ) : (
                      <div className="space-y-0">
                        {displayedStocks.map(stock => (
                          <StockListItem key={stock.symbol} {...stock} />
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Mobile Layout */}
      <div className="md:hidden pb-16 bg-background min-h-screen">
        {/* Top Bar with Overview Icon and Search */}
        
        
        <div className="p-3 space-y-2">
          {/* Market Indices - 2x2 Grid (田型) - 使用 FMP API */}
          <div className="grid grid-cols-2 gap-1.5">
            <MarketIndicesSection />
          </div>

          {/* 快訊區域 */}
          <NewsTicker />

          {/* Category Chips - Horizontal Scroll */}
          <div>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {stockCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`text-sm rounded-full transition-all whitespace-nowrap flex-1 ${
                    activeCategory === category.id
                      ? 'bg-[#333333] text-white font-semibold'
                      : 'bg-[#F3F4F6] text-[#666666] font-normal hover:bg-gray-200'
                  }`}
                  style={{ 
                    height: '34px',
                    paddingLeft: '16px',
                    paddingRight: '16px'
                  }}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>

          {/* Stock List */}
          <Card className="border-0 shadow-sm">
            <CardContent className="p-0">
              {activeCategory === "hot" ? (
                <MostActiveStocksList onStockClick={handleStockClick} />
              ) : activeCategory === "analyst" ? (
                <AnalystRankingsList onStockClick={handleStockClick} />
              ) : activeCategory === "strength" ? (
                <FiveForceRankingsList onStockClick={handleStockClick} />
              ) : activeCategory === "momentum" ? (
                <MomentumRankingsList onStockClick={handleStockClick} />
              ) : (
                <div className="divide-y divide-border/30">
                  {displayedStocks.map(stock => (
                    <StockListItem key={stock.symbol} {...stock} />
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <BottomNavigation />
      </div>
    </div>;
}