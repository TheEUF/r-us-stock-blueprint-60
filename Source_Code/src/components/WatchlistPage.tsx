import { useState } from "react";
import { Plus, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useWatchlist, WatchlistStock } from "@/hooks/useWatchlist";
import { AddWatchlistStockDialog } from "./AddWatchlistStockDialog";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

const groups = [
  { id: 1, name: "群組一" },
  { id: 2, name: "群組二" },
  { id: 3, name: "群組三" },
  { id: 4, name: "群組四" },
  { id: 5, name: "群組五" },
];

export function WatchlistPage() {
  const [activeGroup, setActiveGroup] = useState(1);
  const [showAddDialog, setShowAddDialog] = useState(false);
  const { stocks, isLoading, addStock, deleteStock, getStocksByGroup } = useWatchlist();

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

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">自選股</h1>
            <Button
              onClick={() => setShowAddDialog(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              新增自選
            </Button>
          </div>

          {/* Group Tabs */}
          <div className="flex gap-2 mt-4 overflow-x-auto">
            {groups.map((group) => (
              <button
                key={group.id}
                onClick={() => setActiveGroup(group.id)}
                className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                  activeGroup === group.id
                    ? "bg-blue-500 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {group.name}
                {getStocksByGroup(group.id).length > 0 && (
                  <span className="ml-2 text-xs">
                    ({getStocksByGroup(group.id).length})
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-6">
        {isLoading && currentGroupStocks.length === 0 ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <p className="mt-2 text-gray-500">載入中...</p>
          </div>
        ) : currentGroupStocks.length === 0 ? (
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
        ) : (
          <div className="space-y-2">
            {currentGroupStocks.map((stock) => (
              <Card
                key={`${stock.symbol}-${stock.group}`}
                className="p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center justify-between">
                  {/* Left: Logo and Info */}
                  <div className="flex items-center gap-4 flex-1">
                    <div className="w-12 h-12 rounded-lg bg-gray-50 flex items-center justify-center overflow-hidden">
                      <img
                        src={stock.logo}
                        alt={stock.symbol}
                        className="w-full h-full object-contain"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          // 如果本地圖片載入失敗，嘗試使用 FMP API
                          if (!target.src.includes('financialmodelingprep.com')) {
                            target.src = getFmpLogoUrl(stock.symbol);
                          } else {
                            // 如果 FMP API 也失敗，顯示占位符
                            target.style.display = 'none';
                            const parent = target.parentElement;
                            if (parent) {
                              parent.innerHTML = `<span class="text-gray-500 font-semibold text-sm">${stock.symbol.substring(0, 2)}</span>`;
                            }
                          }
                        }}
                      />
                    </div>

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
                        stock.change && stock.change >= 0
                          ? "text-red-500"
                          : "text-green-600"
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
                    onClick={() => handleDeleteStock(stock.symbol)}
                    className="text-gray-400 hover:text-red-500 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Add Stock Dialog */}
      <AddWatchlistStockDialog
        isOpen={showAddDialog}
        onClose={() => setShowAddDialog(false)}
        onAdd={handleAddStock}
        groupNumber={activeGroup}
      />
    </div>
  );
}
