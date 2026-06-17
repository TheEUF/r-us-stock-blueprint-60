import { useNavigate } from "react-router-dom";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { WatchlistStock } from "@/data/watchlistData";
import { useNavigation } from "@/contexts/NavigationContext";
import { useColorMode } from "@/contexts/ColorModeContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

interface WatchlistMobileListProps {
  stocks: WatchlistStock[];
  isEditMode: boolean;
  selectedStocks: string[];
  onSelectionChange: (selected: string[]) => void;
  sortBy: string;
}

export function WatchlistMobileList({ 
  stocks, 
  isEditMode, 
  selectedStocks, 
  onSelectionChange,
  sortBy 
}: WatchlistMobileListProps) {
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const { getStockColor } = useColorMode();

  const sortedStocks = [...stocks].sort((a, b) => {
    switch (sortBy) {
      case "changePct":
        return b.changePct - a.changePct;
      case "change":
        return b.change - a.change;
      case "volume":
        return b.volume - a.volume;
      case "price":
        return b.price - a.price;
      case "marketCap":
        return b.marketCap - a.marketCap;
      case "fiftyTwoWeekFromHighPct":
        return a.fiftyTwoWeekFromHighPct - b.fiftyTwoWeekFromHighPct;
      default:
        return 0;
    }
  });

  const handleSelectStock = (symbol: string) => {
    if (selectedStocks.includes(symbol)) {
      onSelectionChange(selectedStocks.filter(s => s !== symbol));
    } else {
      onSelectionChange([...selectedStocks, symbol]);
    }
  };

  const handleCardClick = (symbol: string, e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('input') || 
        (e.target as HTMLElement).closest('button')) {
      return;
    }
    savePageState('/watchlist', {
      sortBy,
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${symbol}`);
  };

  const formatNumber = (num: number) => {
    if (num >= 1e12) return `${(num / 1e12).toFixed(1)}T`;
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toLocaleString();
  };



  return (
    <div className="px-2 py-2 space-y-2">
      {sortedStocks.map((stock, index) => (
        <Card 
          key={`${stock.symbol}-${index}`}
          className="cursor-pointer hover:shadow-md transition-shadow"
          style={{
            backgroundColor: '#FFFFFF',
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            border: '1px solid #E0E0E0',
            minHeight: '100px'
          }}
          onClick={(e) => handleCardClick(stock.symbol, e)}
        >
          <CardContent className="p-3">
            {/* Top Row: Stock Info and Price */}
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2 flex-1 min-w-0">
                {isEditMode && (
                  <Checkbox
                    checked={selectedStocks.includes(stock.symbol)}
                    onCheckedChange={() => handleSelectStock(stock.symbol)}
                    className="mr-1 flex-shrink-0"
                  />
                )}
                {/* Logo */}
                <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <img
                    src={stock.logo}
                    alt={stock.symbol}
                    className="h-full w-full object-contain p-1"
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
                          parent.innerHTML = `<span class="text-sm font-semibold text-foreground">${stock.symbol.substring(0, 2)}</span>`;
                        }
                      }
                    }}
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-sm font-bold text-foreground">{stock.symbol}</div>
                  <div className="text-xs text-muted-foreground truncate">{stock.name}</div>
                </div>
              </div>
              
              <div className="text-right flex-shrink-0">
                <div className="text-sm font-bold text-foreground">${stock.price.toFixed(2)}</div>
                <div 
                  className="text-xs"
                  style={{ 
                    color: getStockColor(stock.changePct >= 0)
                  }}
                >
                  {stock.changePct >= 0 ? '+' : ''}{stock.changePct.toFixed(2)}%
                </div>
              </div>
            </div>

            {/* Bottom Row: Key Metrics */}
            <div className="grid grid-cols-2 gap-3 text-center">
              <div>
                <div className="text-xs text-muted-foreground">漲跌</div>
                <div 
                  className="text-xs font-medium"
                  style={{ 
                    color: getStockColor(stock.change >= 0)
                  }}
                >
                  {stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}
                </div>
              </div>
              
              <div>
                <div className="text-xs text-muted-foreground">成交量</div>
                <div className="text-xs font-medium text-foreground">{formatNumber(stock.volume)}</div>
              </div>
            </div>

            {/* Tags Row */}
            {stock.tags && stock.tags.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1">
                {stock.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}