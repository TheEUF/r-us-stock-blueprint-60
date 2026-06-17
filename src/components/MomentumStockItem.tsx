import { useNavigate } from 'react-router-dom';
import { useNavigation } from '@/contexts/NavigationContext';

interface MomentumStockItemProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  sharpeRatio?: number;
  weeklyChangePercent?: number;
  logo?: string;
}

export function MomentumStockItem({ 
  symbol, 
  name, 
  price, 
  change, 
  changePercent, 
  sharpeRatio,
  weeklyChangePercent,
  logo
}: MomentumStockItemProps) {
  const isPositive = change >= 0;
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  
  const handleClick = () => {
    savePageState(window.location.pathname, {
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${symbol}`);
  };
  
  return (
    <div 
      className="flex items-center justify-between p-3 hover:bg-muted/30 transition-colors cursor-pointer border-b border-border/30 last:border-b-0"
      onClick={handleClick}
    >
      {/* Left: Logo and Stock Info */}
      <div className="flex items-center space-x-3 w-40 min-w-0">
        {/* Company Logo */}
        {logo && (
          <div className="w-8 h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
            <img 
              src={logo} 
              alt={`${symbol} logo`}
              className="w-full h-full object-cover"
              onError={(e) => {
                const target = e.currentTarget;
                target.style.display = 'none';
              }}
            />
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground text-sm">{symbol}</div>
          <div className="text-xs text-muted-foreground truncate">{name}</div>
        </div>
      </div>

      {/* Center: Sharpe Ratio and Weekly Change */}
      <div className="flex items-center space-x-4 ml-6">
        {/* Sharpe Ratio */}
        {sharpeRatio !== undefined && (
          <div className="flex flex-col items-center py-1 px-1.5 rounded-sm bg-muted/20 min-w-[60px]">
            <div className="text-xs text-muted-foreground text-center whitespace-nowrap">
              夏普比率
            </div>
            <div className="text-xs font-bold text-foreground">
              {sharpeRatio.toFixed(2)}
            </div>
          </div>
        )}

        {/* Weekly change data */}
        {weeklyChangePercent !== undefined && (
          <div className="flex flex-col items-center py-1 px-1.5 rounded-sm bg-muted/20 min-w-[60px]">
            <div className="text-xs text-muted-foreground text-center whitespace-nowrap">
              一週漲跌幅
            </div>
            <div className={`text-xs font-bold ${weeklyChangePercent >= 0 ? 'text-success' : 'text-destructive'}`}>
              {weeklyChangePercent >= 0 ? '+' : ''}{weeklyChangePercent.toFixed(1)}%
            </div>
          </div>
        )}
      </div>

      {/* Right: Price Info */}
      <div className="text-right">
        <div className="font-bold text-sm text-foreground">
          ${price.toFixed(2)}
        </div>
        <div className={`text-xs font-bold ${
          isPositive 
            ? "text-success" 
            : "text-destructive"
        }`}>
          {isPositive ? "+" : ""}{change.toFixed(2)} ({isPositive ? "+" : ""}{changePercent.toFixed(2)}%)
        </div>
      </div>
    </div>
  );
}