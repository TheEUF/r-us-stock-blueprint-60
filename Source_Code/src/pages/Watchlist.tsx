import { useState, useEffect } from "react";
import { AppSidebar } from "@/components/AppSidebar";
import { TopBar } from "@/components/TopBar";
import { BottomNavigation } from "@/components/BottomNavigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { SidebarInset } from "@/components/ui/sidebar";
import { useWatchlist } from "@/hooks/useWatchlist";
import { AddWatchlistStockDialog } from "@/components/AddWatchlistStockDialog";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/contexts/NavigationContext";
import { useColorMode } from "@/contexts/ColorModeContext";

// 群組定義
const WATCHLIST_GROUPS = [
  { id: 1, name: '群組一' },
  { id: 2, name: '群組二' },
  { id: 3, name: '群組三' },
  { id: 4, name: '群組四' },
  { id: 5, name: '群組五' },
];

// Watchlist page component
export default function Watchlist() {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState, getPageState } = useNavigation();
  const { getStockColorClass } = useColorMode();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [activeGroup, setActiveGroup] = useState(1);
  const { isLoading, addStock, deleteStock, getStocksByGroup } = useWatchlist();

  // 從 NavigationContext 恢復群組狀態
  useEffect(() => {
    const savedState = getPageState('/watchlist');
    if (savedState?.activeGroup) {
      setActiveGroup(savedState.activeGroup);
    }
  }, []);

  // 當群組改變時，保存狀態
  useEffect(() => {
    savePageState('/watchlist', { activeGroup });
  }, [activeGroup]);

  const currentGroupStocks = getStocksByGroup(activeGroup);

  const handleAddStock = async (symbol: string) => {
    return await addStock(symbol, activeGroup);
  };

  const handleDeleteStock = (symbol: string) => {
    if (confirm(`確定要刪除 ${symbol} 嗎？`)) {
      deleteStock(symbol, activeGroup);
    }
  };

  const formatPrice = (price: number | undefined) => {
    if (price === undefined) return "-";
    return `$${price.toFixed(2)}`;
  };

  const formatChange = (change: number | undefined) => {
    if (change === undefined) return "-";
    const sign = change >= 0 ? "+" : "";
    return `${sign}${change.toFixed(2)}`;
  };

  const formatChangePercent = (changePercent: number | undefined) => {
    if (changePercent === undefined) return "-";
    const sign = changePercent >= 0 ? "+" : "";
    return `${sign}${changePercent.toFixed(2)}%`;
  };

  const renderStockList = () => {
    if (isLoading && currentGroupStocks.length === 0) {
      return (
        <div className="text-center py-12">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          <p className="mt-2 text-gray-500">載入中...</p>
        </div>
      );
    }

    if (currentGroupStocks.length === 0) {
      return (
        <Card className="p-12 text-center">
          <div className="text-gray-400 mb-4">
            <svg
              className="mx-auto h-12 w-12"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            此群組尚無自選股
          </h3>
          <p className="text-gray-500 mb-4">
            點擊「新增自選」按鈕開始添加股票
          </p>
        </Card>
      );
    }

    return (
      <div className="space-y-2">
        {currentGroupStocks.map((stock) => (
          <Card
            key={`${stock.symbol}-${stock.group}`}
            className="p-4 hover:shadow-md transition-shadow cursor-pointer"
            onClick={() => {
              // 保存當前群組狀態
              savePageState('/watchlist', { activeGroup });
              navigate(`/stock/${stock.symbol}`);
            }}
          >
            <div className="flex items-center justify-between">
              {/* Left: Logo and Info */}
              <div className="flex items-center gap-4 flex-1">
                {stock.logo ? (
                  <img
                    src={stock.logo}
                    alt={stock.symbol}
                    className="w-12 h-12 rounded-lg object-contain bg-gray-50"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-lg bg-gray-200 flex items-center justify-center">
                    <span className="text-gray-500 font-semibold text-sm">
                      {stock.symbol.substring(0, 2)}
                    </span>
                  </div>
                )}

                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-lg">{stock.symbol}</h3>
                  </div>
                  <p className="text-sm text-gray-500">{stock.name}</p>
                </div>
              </div>

              {/* Right: Price and Change */}
              <div className="text-right mr-4">
                <div className="text-xl font-semibold">
                  {formatPrice(stock.price)}
                </div>
                <div
                  className={`flex items-center justify-end gap-1 text-sm ${
                    getStockColorClass(stock.change !== undefined && stock.change >= 0)
                  }`}
                >
                  {stock.change && stock.change >= 0 ? (
                    <TrendingUp className="h-3 w-3" />
                  ) : (
                    <TrendingDown className="h-3 w-3" />
                  )}
                  <span>{formatChange(stock.change)}</span>
                  <span>({formatChangePercent(stock.changePercent)})</span>
                </div>
              </div>

              {/* Delete Button */}
              <Button
                variant="ghost"
                size="sm"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteStock(stock.symbol);
                }}
                className="text-gray-400 hover:text-red-500 hover:bg-red-50"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            </div>
          </Card>
        ))}
      </div>
    );
  };

  if (isMobile) {
    return (
      <div className="h-screen bg-background w-full overflow-hidden flex flex-col">
        <div className="fixed top-0 left-0 right-0 z-50">
          <TopBar />
        </div>
        <main className="flex-1 pt-[50px] pb-16 w-full overflow-y-auto custom-scrollbar">
          {/* 群組標籤和新增按鈕 */}
          <div className="bg-background border-b border-[#E0E0E0] px-3 py-2">
            <div className="flex items-center gap-2 w-full">
              <Tabs 
                value={activeGroup.toString()} 
                onValueChange={(value) => setActiveGroup(parseInt(value))} 
                className="flex-1"
              >
                <TabsList className="bg-transparent h-9 p-0 gap-1 flex w-full">
                  {WATCHLIST_GROUPS.map((group) => (
                    <TabsTrigger
                      key={group.id}
                      value={group.id.toString()}
                      className="h-9 px-2 rounded-full text-xs font-medium transition-all data-[state=active]:bg-[#333333] data-[state=active]:text-white data-[state=active]:font-semibold data-[state=inactive]:bg-[#F3F4F6] data-[state=inactive]:text-[#666666] data-[state=inactive]:font-normal flex-1"
                    >
                      {group.name}
                      {getStocksByGroup(group.id).length > 0 && (
                        <span className="ml-1">
                          ({getStocksByGroup(group.id).length})
                        </span>
                      )}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              
              <Button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-[#0097DC] hover:bg-[#0086C3] text-white h-9 px-3 text-xs font-medium flex items-center gap-1 rounded-full shadow-sm whitespace-nowrap"
              >
                <Plus className="h-3.5 w-3.5" />
                新增
              </Button>
            </div>
          </div>
          
          <div className="p-4">
            {renderStockList()}
          </div>
        </main>
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <BottomNavigation />
        </div>
        <AddWatchlistStockDialog
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddStock}
          groupNumber={activeGroup}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <SidebarInset className="flex-1">
        <TopBar />
        <main className="flex-1 overflow-auto">
          {/* 群組標籤和新增按鈕 */}
          <div className="bg-background border-b border-[#E0E0E0] px-6 py-3">
            <div className="flex items-center gap-4 w-full">
              <Tabs 
                value={activeGroup.toString()} 
                onValueChange={(value) => setActiveGroup(parseInt(value))} 
                className="flex-1"
              >
                <TabsList className="bg-transparent h-10 p-0 gap-2 flex w-full">
                  {WATCHLIST_GROUPS.map((group) => (
                    <TabsTrigger
                      key={group.id}
                      value={group.id.toString()}
                      className="h-10 px-5 rounded-full text-sm font-medium transition-all data-[state=active]:bg-[#333333] data-[state=active]:text-white data-[state=active]:font-semibold data-[state=inactive]:bg-[#F3F4F6] data-[state=inactive]:text-[#666666] data-[state=inactive]:font-normal flex-1"
                    >
                      {group.name}
                      {getStocksByGroup(group.id).length > 0 && (
                        <span className="ml-2">
                          ({getStocksByGroup(group.id).length})
                        </span>
                      )}
                    </TabsTrigger>
                  ))}
                </TabsList>
              </Tabs>
              
              <Button
                onClick={() => setIsAddModalOpen(true)}
                className="bg-[#0097DC] hover:bg-[#0086C3] text-white h-10 px-5 text-sm font-medium flex items-center gap-2 rounded-full shadow-sm whitespace-nowrap"
              >
                <Plus className="h-4 w-4" />
                新增自選
              </Button>
            </div>
          </div>
          
          <div className="p-6">
            {renderStockList()}
          </div>
        </main>
      </SidebarInset>
      <AddWatchlistStockDialog
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddStock}
        groupNumber={activeGroup}
      />
    </div>
  );
}
