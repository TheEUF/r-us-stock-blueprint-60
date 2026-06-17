import { useState } from "react";
import { Plus, Edit, Trash2, TrendingUp, TrendingDown } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AddStockModal } from "@/components/AddStockModal";
import { EditStockModal } from "@/components/EditStockModal";
import { DeleteStockDialog } from "@/components/DeleteStockDialog";
import { AddStockPage } from "@/components/AddStockPage";
import { EditStockPage } from "@/components/EditStockPage";
import { SuccessOverlay } from "@/components/SuccessOverlay";
import { MobileStockCard } from "@/components/MobileStockCard";
import { PortfolioSummaryCard } from "@/components/PortfolioSummaryCard";
import { PortfolioTable } from "@/components/PortfolioTable";
import { portfolioStocks } from "@/data/portfolioData";
import { useToast } from "@/hooks/use-toast";

export interface Stock {
  id: string;
  symbol: string;
  name: string;
  quantity: number;
  costPrice: number;
  currentPrice: number;
  marketValue: number;
  unrealizedGain: number;
  unrealizedGainPct: number;
}

export function PortfolioContent() {
  const isMobile = useIsMobile();
  const { toast } = useToast();
  const [stocks, setStocks] = useState<Stock[]>(portfolioStocks);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingStock, setEditingStock] = useState<Stock | null>(null);
  const [deletingStock, setDeletingStock] = useState<Stock | null>(null);
  const [showAddPage, setShowAddPage] = useState(false);
  const [showEditPage, setShowEditPage] = useState(false);
  const [showSuccessOverlay, setShowSuccessOverlay] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

  // Calculate portfolio summary
  const totalValue = stocks.reduce((sum, stock) => sum + stock.marketValue, 0);
  const totalCost = stocks.reduce((sum, stock) => sum + (stock.costPrice * stock.quantity), 0);
  const totalGain = totalValue - totalCost;
  const totalGainPct = totalCost > 0 ? (totalGain / totalCost) * 100 : 0;

  const handleAddStock = (stockData: Omit<Stock, 'id' | 'marketValue' | 'unrealizedGain' | 'unrealizedGainPct'>) => {
    const newStock: Stock = {
      ...stockData,
      id: Date.now().toString(),
      marketValue: stockData.currentPrice * stockData.quantity,
      unrealizedGain: (stockData.currentPrice - stockData.costPrice) * stockData.quantity,
      unrealizedGainPct: ((stockData.currentPrice - stockData.costPrice) / stockData.costPrice) * 100,
    };
    
    setStocks(prev => [...prev, newStock]);
    
    if (isMobile) {
      setShowAddPage(false);
      setSuccessMessage("新增成功");
      setShowSuccessOverlay(true);
    } else {
      setIsAddModalOpen(false);
      toast({
        title: "新增成功",
        description: `${stockData.symbol} 已成功加入投資組合`,
      });
    }
  };

  const handleEditStock = (stockData: Omit<Stock, 'id' | 'marketValue' | 'unrealizedGain' | 'unrealizedGainPct'>) => {
    if (!editingStock) return;
    
    const updatedStock: Stock = {
      ...stockData,
      id: editingStock.id,
      marketValue: stockData.currentPrice * stockData.quantity,
      unrealizedGain: (stockData.currentPrice - stockData.costPrice) * stockData.quantity,
      unrealizedGainPct: ((stockData.currentPrice - stockData.costPrice) / stockData.costPrice) * 100,
    };
    
    setStocks(prev => prev.map(stock => 
      stock.id === editingStock.id ? updatedStock : stock
    ));
    
    if (isMobile) {
      setShowEditPage(false);
      setEditingStock(null);
      setSuccessMessage("庫存更新成功");
      setShowSuccessOverlay(true);
    } else {
      setEditingStock(null);
      toast({
        title: "庫存更新成功",
        description: `${stockData.symbol} 資訊已更新`,
      });
    }
  };

  const handleDeleteStock = () => {
    if (!deletingStock) return;
    
    setStocks(prev => prev.filter(stock => stock.id !== deletingStock.id));
    
    if (isMobile) {
      setDeletingStock(null);
      setSuccessMessage("股票刪除成功");
      setShowSuccessOverlay(true);
    } else {
      toast({
        title: "股票刪除成功",
        description: `${deletingStock.symbol} 已從投資組合中移除`,
      });
      setDeletingStock(null);
    }
  };

  if (isMobile && showAddPage) {
    return (
      <AddStockPage
        onBack={() => setShowAddPage(false)}
        onSave={handleAddStock}
      />
    );
  }

  if (isMobile && showEditPage && editingStock) {
    return (
      <EditStockPage
        stock={editingStock}
        onBack={() => {
          setShowEditPage(false);
          setEditingStock(null);
        }}
        onSave={handleEditStock}
      />
    );
  }

  return (
    <div className="container mx-auto p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">庫存獲利</h1>
        <Button 
          onClick={() => {
            if (isMobile) {
              setShowAddPage(true);
            } else {
              setIsAddModalOpen(true);
            }
          }}
          className="bg-primary hover:bg-primary/90"
        >
          <Plus className="h-4 w-4 mr-2" />
          新增
        </Button>
      </div>

      {/* Portfolio Summary */}
      <PortfolioSummaryCard
        totalCost={totalCost}
        totalValue={totalValue}
        totalGain={totalGain}
        totalGainPct={totalGainPct}
      />

      {/* Stock List */}
      {isMobile ? (
        // Mobile optimized stock cards
        <div className="space-y-0">
          {stocks.length === 0 ? (
            <div className="text-center py-8 mx-4">
              <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-medium text-foreground mb-2">還沒有庫存</h3>
              <p className="text-muted-foreground mb-4">開始建立您的投資組合</p>
              <Button 
                onClick={() => setShowAddPage(true)}
                className="bg-[#0097DC] hover:bg-[#0097DC]/90 text-white"
              >
                <Plus className="h-4 w-4 mr-2" />
                新增第一檔股票
              </Button>
            </div>
          ) : (
            <div className="pt-2">
              {stocks.map((stock) => (
                <MobileStockCard
                  key={stock.id}
                  stock={stock}
                  onEdit={() => {
                    setEditingStock(stock);
                    setShowEditPage(true);
                  }}
                  onDelete={() => setDeletingStock(stock)}
                />
              ))}
            </div>
          )}
        </div>
      ) : (
        // Desktop version
        stocks.length === 0 ? (
          <div className="text-center py-8">
            <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">還沒有庫存</h3>
            <p className="text-muted-foreground mb-4">開始建立您的投資組合</p>
            <Button 
              onClick={() => setIsAddModalOpen(true)}
              className="bg-[#0097DC] hover:bg-[#0097DC]/90"
            >
              <Plus className="h-4 w-4 mr-2" />
              新增第一檔股票
            </Button>
          </div>
        ) : (
          <PortfolioTable
            stocks={stocks}
            onEdit={setEditingStock}
            onDelete={setDeletingStock}
          />
        )
      )}

      {/* Web Modals */}
      {!isMobile && (
        <>
          <AddStockModal
            isOpen={isAddModalOpen}
            onClose={() => setIsAddModalOpen(false)}
            onSave={handleAddStock}
          />
          
          {editingStock && (
            <EditStockModal
              isOpen={!!editingStock}
              stock={editingStock}
              onClose={() => setEditingStock(null)}
              onSave={handleEditStock}
            />
          )}
        </>
      )}

      {/* Delete Confirmation Dialog */}
      {deletingStock && (
        <DeleteStockDialog
          isOpen={!!deletingStock}
          stock={deletingStock}
          onClose={() => setDeletingStock(null)}
          onConfirm={handleDeleteStock}
          isMobile={isMobile}
        />
      )}

      {/* Mobile Success Overlay */}
      {isMobile && showSuccessOverlay && (
        <SuccessOverlay
          message={successMessage}
          onClose={() => setShowSuccessOverlay(false)}
        />
      )}
    </div>
  );
}