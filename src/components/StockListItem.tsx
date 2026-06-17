import { useNavigate } from 'react-router-dom';
import { useNavigation } from '@/contexts/NavigationContext';
import { useColorMode } from '@/contexts/ColorModeContext';
import { getStockLogoUrl, getFmpLogoUrl } from '@/utils/logoUtils';

interface StockListItemProps {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  turnover?: number;
  volume?: number; // 成交量
  analystScore?: number;
  fiveForcesScore?: number;
  sharpeRatio?: number;
  weeklyChangePercent?: number;
  logo?: string;
  onStockClick?: (symbol: string) => void; // 自定義點擊處理
}

export function StockListItem({ 
  symbol, 
  name, 
  price, 
  change, 
  changePercent, 
  turnover,
  volume,
  analystScore,
  fiveForcesScore,
  sharpeRatio,
  weeklyChangePercent,
  logo,
  onStockClick
}: StockListItemProps) {
  
  // 格式化成交量（例如：10,514,532 -> 10.5M）
  const formatVolume = (vol: number): string => {
    if (vol >= 1_000_000_000) {
      return `${(vol / 1_000_000_000).toFixed(1)}B`;
    } else if (vol >= 1_000_000) {
      return `${(vol / 1_000_000).toFixed(1)}M`;
    } else if (vol >= 1_000) {
      return `${(vol / 1_000).toFixed(1)}K`;
    }
    return vol.toString();
  };
  const isPositive = change >= 0;
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const { getColorClass, getStockColor } = useColorMode();
  
  // 根據顏色模式返回對應的顏色
  const priceColor = getStockColor(isPositive);
  
  const handleClick = () => {
    // 如果提供了自定義點擊處理，使用它
    if (onStockClick) {
      onStockClick(symbol);
      return;
    }
    
    // 否則使用默認的導航邏輯
    // 保存當前頁面的狀態（滾動位置和頁籤）
    const currentState = window.location.pathname === '/' 
      ? { scrollPosition: window.scrollY } // 首頁的 activeCategory 已由 InvestmentHomepage 保存
      : { scrollPosition: window.scrollY };
    
    savePageState(window.location.pathname, currentState);
    navigate(`/stock/${symbol}`);
  };
  
  return (
    <div 
      className="touch-target flex items-center justify-between p-2 md:p-4 hover:bg-muted/30 transition-colors cursor-pointer border-b border-border/30 last:border-b-0"
      onClick={handleClick}
    >
      {/* Left: Logo and Stock Info */}
      <div className="flex items-center space-x-2 md:space-x-3 flex-1 min-w-0">
        {/* Company Logo */}
        {/* Company Logo - 優先使用本地靜態資源 */}
        <div className="w-7 h-7 md:w-8 md:h-8 rounded-full overflow-hidden bg-muted flex-shrink-0">
          <img 
            src={logo || getStockLogoUrl(symbol)}
            alt={`${symbol} logo`}
            className="w-full h-full object-cover"
            onError={(e) => {
              const target = e.currentTarget;
              // 如果本地圖片載入失敗，嘗試使用 FMP API
              if (target.src !== getFmpLogoUrl(symbol)) {
                target.src = getFmpLogoUrl(symbol);
              } else {
                // 如果 FMP API 也失敗，隱藏圖片
                target.style.display = 'none';
              }
            }}
          />
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="font-medium text-foreground text-sm md:text-base">{symbol}</div>
          <div className="text-xs text-muted-foreground truncate">{name}</div>
        </div>
      </div>

      {/* Center: Turnover, Volume and Momentum data - Hidden on mobile */}
      <div className="hidden md:flex flex-col items-center mx-2 space-y-2">
        {/* 成交量 */}
        {volume !== undefined && volume > 0 && (
          <div className="flex flex-col items-center">
            <div className="text-xs text-muted-foreground">成交量</div>
            <div className="text-xs font-medium text-foreground">{formatVolume(volume)}</div>
          </div>
        )}
        
        {/* 換手率 */}
        {turnover && (
          <div className="flex flex-col items-center">
            <div className="text-xs text-muted-foreground">換手率</div>
            <div className="text-xs font-medium text-foreground">{turnover}%</div>
          </div>
        )}
        
        {/* Weekly change data */}
        {weeklyChangePercent !== undefined && (
          <div className="flex items-center">
            <div className="flex flex-col items-center py-1 px-1.5 rounded-sm bg-muted/20 min-w-0">
              <div className="text-xs text-muted-foreground text-center">
                一週漲跌幅
              </div>
              <div className={`text-xs font-bold ${getColorClass(weeklyChangePercent)}`}>
                {weeklyChangePercent >= 0 ? '+' : ''}{weeklyChangePercent.toFixed(1)}%
              </div>
            </div>
          </div>
        )}

        {/* Sharpe Ratio */}
        {sharpeRatio !== undefined && (
          <div className="flex items-center">
            <div className="flex flex-col items-center py-1 px-1.5 rounded-sm bg-muted/20 min-w-0">
              <div className="text-xs text-muted-foreground text-center">
                夏普比率
              </div>
              <div className="text-xs font-bold text-foreground">
                {sharpeRatio.toFixed(2)}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Right: Price Info and Scores */}
      <div className="flex items-center space-x-1 md:space-x-3">
        {/* Price Info */}
        <div className="text-right">
          <div className="font-bold text-sm md:text-base text-foreground">
            ${price.toFixed(2)}
          </div>
          <div 
            className={`text-xs font-bold`}
            style={{ 
              color: priceColor
            }}
          >
            {isPositive ? "+" : ""}{change.toFixed(2)} ({isPositive ? "+" : ""}{changePercent.toFixed(2)}%)
          </div>
        </div>

        {/* Scores - Simplified on mobile */}
        <div className="flex flex-col items-center space-y-0.5 md:space-y-3 ml-4 md:ml-8">
          {analystScore && (
            <span className="inline-block px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-xl font-bold bg-blue-100 text-blue-800">
              {analystScore}
            </span>
          )}
          {fiveForcesScore && (
            <span className="inline-block px-4 py-2 md:px-6 md:py-3 rounded-full text-sm md:text-xl font-bold bg-blue-100 text-blue-800">
              {fiveForcesScore}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}