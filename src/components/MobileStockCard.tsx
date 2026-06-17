import { Edit, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stock } from "@/components/PortfolioContent";
import { useNavigate } from 'react-router-dom';
import { useNavigation } from "@/contexts/NavigationContext";

interface MobileStockCardProps {
  stock: Stock;
  onEdit: () => void;
  onDelete: () => void;
}

export function MobileStockCard({ stock, onEdit, onDelete }: MobileStockCardProps) {
  const isPositive = stock.unrealizedGain >= 0;
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  
  const handleCardClick = () => {
    savePageState('/portfolio', {
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${stock.symbol}`);
  };

  const handleEditClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onEdit();
  };

  const handleDeleteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onDelete();
  };
  
  return (
    <div 
      className="bg-card border border-border rounded-2xl p-4 shadow-sm mx-4 mb-3 min-h-[120px] cursor-pointer hover:bg-muted/30 transition-colors" 
      onClick={handleCardClick}
    >
      {/* Header: Stock info + action buttons */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0 pr-2">
          <h3 className="text-lg font-bold text-foreground leading-tight">{stock.symbol}</h3>
          <p className="text-sm text-muted-foreground truncate">{stock.name}</p>
        </div>
        
        <div className="flex space-x-1 flex-shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={handleEditClick}
            className="h-11 w-11 p-0 hover:bg-muted"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={handleDeleteClick}
            className="h-11 w-11 p-0 hover:bg-muted"
          >
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </div>

      {/* Holdings & Cost row */}
      <div className="grid grid-cols-2 gap-4 mb-2">
        <div>
          <div className="text-xs text-muted-foreground">持有股數</div>
          <div className="text-sm font-medium text-foreground">{stock.quantity.toLocaleString()}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">成本價</div>
          <div className="text-sm font-medium text-foreground">${stock.costPrice.toFixed(2)}</div>
        </div>
      </div>

      {/* Current Price & Market Value row */}
      <div className="grid grid-cols-2 gap-4 mb-3">
        <div>
          <div className="text-xs text-muted-foreground">現價</div>
          <div className="text-sm font-semibold text-foreground">${stock.currentPrice.toFixed(2)}</div>
        </div>
        <div>
          <div className="text-xs text-muted-foreground">市值</div>
          <div className="text-sm font-semibold text-foreground">
            ${stock.marketValue.toLocaleString('en-US', { minimumFractionDigits: 2 })}
          </div>
        </div>
      </div>

      {/* Profit/Loss row - full width */}
      <div>
        <span className={`text-sm font-semibold ${isPositive ? 'text-[#22C55E]' : 'text-[#DC2626]'}`}>
          {isPositive ? '+' : ''}${Math.abs(stock.unrealizedGain).toLocaleString('en-US', { minimumFractionDigits: 2 })} ({isPositive ? '+' : ''}{stock.unrealizedGainPct.toFixed(2)}%)
        </span>
      </div>
    </div>
  );
}