import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Stock } from "@/components/PortfolioContent";

interface PortfolioTableProps {
  stocks: Stock[];
  onEdit: (stock: Stock) => void;
  onDelete: (stock: Stock) => void;
}

export function PortfolioTable({ stocks, onEdit, onDelete }: PortfolioTableProps) {
  if (stocks.length === 0) {
    return null;
  }

  return (
    <Card className="bg-white border shadow-sm rounded-lg">
      <CardHeader className="pb-4">
        <CardTitle className="text-lg font-semibold text-black">持倉明細</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div>
          {/* Table Header */}
          <div className="grid grid-cols-7 gap-4 p-4 text-sm font-bold text-black bg-[#F5F5F5] border-b border-[#E0E0E0]">
            <div>名稱</div>
            <div className="text-center">參考價</div>
            <div className="text-center">成本均價</div>
            <div className="text-center">可用股數</div>
            <div className="text-center">損益</div>
            <div className="text-right">損益率</div>
            <div className="text-center">操作</div>
          </div>
          
          {/* Table Rows */}
          {stocks.map((stock, index) => (
            <div 
              key={stock.id} 
              className={`grid grid-cols-7 gap-4 p-4 items-center hover:bg-[#F8F8F8] transition-colors ${
                index !== stocks.length - 1 ? 'border-b border-[#E0E0E0]' : ''
              }`}
            >
              {/* Stock Name */}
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
                stock.unrealizedGain >= 0 ? 'text-[#27AE60]' : 'text-[#E74C3C]'
              }`}>
                {stock.unrealizedGain >= 0 ? '+' : ''}${Math.abs(stock.unrealizedGain).toFixed(2)}
              </div>
              
              {/* P&L Rate */}
              <div className={`text-right font-bold ${
                stock.unrealizedGainPct >= 0 ? 'text-[#27AE60]' : 'text-[#E74C3C]'
              }`}>
                {stock.unrealizedGainPct >= 0 ? '+' : ''}{stock.unrealizedGainPct.toFixed(2)}%
              </div>
              
              {/* Actions */}
              <div className="flex justify-center space-x-1">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onEdit(stock)}
                  className="h-8 w-8 p-0"
                >
                  <Edit className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onDelete(stock)}
                  className="h-8 w-8 p-0"
                >
                  <Trash2 className="h-3 w-3 text-destructive" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}