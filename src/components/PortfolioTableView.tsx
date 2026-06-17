import { useState } from "react";
import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { portfolioStocks } from "@/data/portfolioData";

interface PortfolioTableViewProps {
  searchQuery: string;
}

export function PortfolioTableView({ searchQuery }: PortfolioTableViewProps) {
  const [stocks] = useState(portfolioStocks);

  // Filter stocks based on search query
  const filteredStocks = stocks.filter(stock => 
    stock.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stock.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEdit = (stock: any) => {
    console.log('Edit stock:', stock);
  };

  const handleDelete = (stock: any) => {
    console.log('Delete stock:', stock);
  };

  return (
    <Card className="bg-white border shadow-sm rounded-lg mx-4 mb-4">
      <CardContent className="p-0">
        <div>
          {/* Table Header */}
          <div className="grid grid-cols-7 gap-2 p-4 text-sm font-bold text-black bg-[#F5F5F5] border-b border-[#E0E0E0]">
            <div>名稱</div>
            <div className="text-center">參考價</div>
            <div className="text-center">成本均價</div>
            <div className="text-center">持股數</div>
            <div className="text-center">損益金額</div>
            <div className="text-right">損益率</div>
            <div className="text-center">操作</div>
          </div>
          
          {/* Table Rows */}
          {filteredStocks.map((stock, index) => {
            const totalCost = stock.quantity * stock.costPrice;
            const currentValue = stock.quantity * stock.currentPrice;
            const unrealizedGain = currentValue - totalCost;
            const unrealizedGainPct = (unrealizedGain / totalCost) * 100;
            const isProfit = unrealizedGain >= 0;
            
            return (
              <div 
                key={stock.id} 
                className={`grid grid-cols-7 gap-2 p-4 items-center hover:bg-[#F8F8F8] transition-colors ${
                  index !== filteredStocks.length - 1 ? 'border-b border-[#E0E0E0]' : ''
                }`}
              >
                {/* Stock Name & Symbol */}
                <div>
                  <div className="text-base font-bold text-yellow-500">{stock.symbol}</div>
                  <div className="text-sm text-black">{stock.name}</div>
                </div>
                
                {/* Reference Price */}
                <div className="text-center text-sm text-black">
                  ${stock.currentPrice.toFixed(2)}
                </div>
                
                {/* Cost Average */}
                <div className="text-center text-sm text-black">
                  ${stock.costPrice.toFixed(2)}
                </div>
                
                {/* Shares */}
                <div className="text-center text-sm text-black">
                  {stock.quantity.toLocaleString()}
                </div>
                
                {/* P&L Amount */}
                <div className={`text-center font-bold ${
                  isProfit ? 'text-[#27AE60]' : 'text-[#E74C3C]'
                }`}>
                  {isProfit ? '+' : ''}${Math.abs(unrealizedGain).toFixed(2)}
                </div>
                
                {/* P&L Rate */}
                <div className={`text-right font-bold ${
                  isProfit ? 'text-[#27AE60]' : 'text-[#E74C3C]'
                }`}>
                  {isProfit ? '+' : ''}{unrealizedGainPct.toFixed(2)}%
                </div>
                
                {/* Actions */}
                <div className="flex justify-center space-x-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleEdit(stock)}
                    className="h-8 w-8 p-0"
                  >
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => handleDelete(stock)}
                    className="h-8 w-8 p-0"
                  >
                    <Trash2 className="h-3 w-3 text-destructive" />
                  </Button>
                </div>
              </div>
            );
          })}
          
          {filteredStocks.length === 0 && (
            <div className="p-8 text-center text-[#666666]">
              沒有找到相關股票
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}