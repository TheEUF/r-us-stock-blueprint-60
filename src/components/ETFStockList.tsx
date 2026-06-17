import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Badge } from "@/components/ui/badge";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getSortedETFStocks, ETFSortMode, type ETFStock } from "@/data/etfData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

const sortModes = [
  { id: "popular" as ETFSortMode, name: "熱門排行" },
  { id: "performance" as ETFSortMode, name: "漲幅排行" }
];

export function ETFStockList() {
  const [sortMode, setSortMode] = useState<ETFSortMode>("popular");
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  

  // 與首頁一致的 Logo 處理函數
  const renderCompanyLogo = (ticker: string) => {
    return (
      <img 
        src={getStockLogoUrl(ticker)}
        alt={`${ticker} logo`}
        className="w-full h-full object-contain p-1"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.src.includes('financialmodelingprep.com')) {
            target.src = getFmpLogoUrl(ticker);
          } else {
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `<span class="text-xs font-semibold text-gray-500">${ticker.substring(0, 2)}</span>`;
            }
          }
        }}
      />
    );
  };
  
  const baseStocks = getSortedETFStocks(sortMode);

  useEffect(() => {
    if (baseStocks.length === 0) return;

    const fetchQuotes = async () => {
      const symbols = baseStocks.map(s => s.ticker);
      const quotes: Record<string, any> = {};
      
      await Promise.all(symbols.map(async (symbol) => {
        try {
          const quote = await getStockQuote(symbol);
          if (quote) {
            quotes[symbol] = {
              price: quote.price,
              change: quote.change,
              changePercent: quote.changesPercentage
            };
          }
        } catch (error) {
          console.error(`Failed to fetch quote for ${symbol}`, error);
        }
      }));
      
      setRealtimeQuotes(prev => ({ ...prev, ...quotes }));
    };

    fetchQuotes();
    const interval = setInterval(fetchQuotes, 60000);
    return () => clearInterval(interval);
  }, [baseStocks]);

  const mergedStocks = baseStocks.map(stock => {
    const quote = realtimeQuotes[stock.ticker];
    return quote ? { ...stock, ...quote } : stock;
  });
  
  // 根據用戶點擊的欄位進行額外排序
  const sortedStocks = sortField ? [...mergedStocks].sort((a, b) => {
    let aValue: number;
    let bValue: number;
    
    switch (sortField) {
      case 'volume':
        aValue = a.volume;
        bValue = b.volume;
        break;
      case 'turnover':
        aValue = a.turnover;
        bValue = b.turnover;
        break;
      case 'performance1D':
        aValue = a.performance1D;
        bValue = b.performance1D;
        break;
      case 'performance1W':
        aValue = a.performance1W;
        bValue = b.performance1W;
        break;
      case 'performance1M':
        aValue = a.performance1M;
        bValue = b.performance1M;
        break;
      case 'aum':
        aValue = a.aum;
        bValue = b.aum;
        break;
      default:
        return 0;
    }
    
    return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
  }) : baseStocks;
  
  const handleStockClick = (ticker: string) => {
    savePageState('/strategies', {
      selectedStrategy: 'etf',
      sortMode,
      sortField,
      sortDirection,
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${ticker}`);
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const formatNumber = (num: number, suffix = "") => {
    if (num >= 1000) {
      return `${(num / 1000).toFixed(1)}K${suffix}`;
    } else if (num >= 1) {
      return `${num.toFixed(1)}${suffix}`;
    } else {
      return `${num.toFixed(2)}${suffix}`;
    }
  };

  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `${(volume / 1000000).toFixed(1)}M`;
    } else if (volume >= 1000) {
      return `${(volume / 1000).toFixed(1)}K`;
    } else {
      return volume.toString();
    }
  };

  const formatPerformance = (performance: number) => {
    const isPositive = performance > 0;
    const color = isPositive ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400";
    const sign = isPositive ? "+" : "";
    return (
      <span className={color}>
        {sign}{performance.toFixed(2)}%
      </span>
    );
  };

  const renderDesktopTable = () => (
    <div>
      {/* 小標區塊 */}
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
              {sortMode === "popular" ? (
          <div className="grid grid-cols-7 gap-2 items-center">
            <div className="col-span-2 text-left">
              <div className="text-xs text-gray-500"></div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('volume')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'volume' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                成交量
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('turnover')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'turnover' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                成交金額
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('performance1D')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'performance1D' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                近1日
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('performance1W')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'performance1W' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                近1週
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('aum')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'aum' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                資產規模
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-7 gap-2 items-center">
            <div className="col-span-2 text-left">
              <div className="text-xs text-gray-500"></div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('performance1D')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'performance1D' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                近1日
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('performance1W')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'performance1W' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                近1週
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('performance1M')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'performance1M' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                近1月
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('aum')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'aum' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                資產規模
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* 股票列表 */}
      <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
            {sortedStocks.map((stock, index) => (
          <div 
            key={`${stock.ticker}-${index}`} 
            className={`grid grid-cols-7 gap-2 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
              index !== sortedStocks.length - 1 ? 'border-b border-gray-200' : ''
            }`}
            onClick={() => handleStockClick(stock.ticker)}
          >
            {/* Logo + Ticker */}
            <div className="col-span-2 flex items-center">
              <div className="w-8 h-8 flex-shrink-0 mr-2 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                {renderCompanyLogo(stock.ticker)}
              </div>
              <div className="min-w-0">
                <div className="text-sm font-bold text-gray-900 truncate">{stock.ticker}</div>
                <div className="text-xs text-gray-500 truncate">{stock.name}</div>
              </div>
            </div>
            
                {sortMode === "popular" ? (
                  <>
                {/* Volume */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{formatVolume(stock.volume)}</div>
                </div>
                
                {/* Turnover */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{formatNumber(stock.turnover)}</div>
                </div>
                
                {/* Performance 1D */}
                <div className="text-center">
                  <div className="text-sm font-medium">{formatPerformance(stock.performance1D)}</div>
                </div>
                
                {/* Performance 1W */}
                <div className="text-center">
                  <div className="text-sm font-medium">{formatPerformance(stock.performance1W)}</div>
                </div>
                
                {/* AUM */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{formatNumber(stock.aum)}</div>
                </div>
                  </>
                ) : (
                  <>
                {/* Performance 1D */}
                <div className="text-center">
                  <div className="text-sm font-medium">{formatPerformance(stock.performance1D)}</div>
                </div>
                
                {/* Performance 1W */}
                <div className="text-center">
                  <div className="text-sm font-medium">{formatPerformance(stock.performance1W)}</div>
                </div>
                
                {/* Performance 1M */}
                <div className="text-center">
                  <div className="text-sm font-medium">{formatPerformance(stock.performance1M)}</div>
                </div>
                
                {/* AUM */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{formatNumber(stock.aum)}</div>
                </div>
                  </>
                )}
          </div>
            ))}
      </div>
    </div>
  );

  const renderMobileCards = () => (
    <div className="space-y-3 px-6">
      {sortedStocks.map((stock, index) => (
        <div key={stock.id} className="border rounded-lg p-4 bg-card cursor-pointer hover:bg-muted/50 transition-colors w-full" onClick={() => handleStockClick(stock.ticker)}>
          <div className="flex items-start gap-3 mb-3">
            <Badge variant={index < 3 ? "default" : "secondary"} className="w-8 h-8 rounded-full p-0 flex items-center justify-center shrink-0">
              {index + 1}
            </Badge>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground">{stock.ticker}</div>
              <div className="text-sm text-muted-foreground truncate">{stock.name}</div>
            </div>
          </div>
          
          <ScrollArea className="w-full">
            <div className="flex space-x-4 pb-2">
              {sortMode === "popular" ? (
                <>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">成交量</span>
                    <span className="text-sm font-medium">{formatVolume(stock.volume)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">成交金額</span>
                    <span className="text-sm font-medium">{formatNumber(stock.turnover)}億</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1日</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1D)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1週</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1W)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1月</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1M)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1年</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1Y)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">資產規模</span>
                    <span className="text-sm font-medium">{formatNumber(stock.aum)}億</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">管理費</span>
                    <span className="text-sm font-medium text-muted-foreground">{stock.managementFee}%</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1日</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1D)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1週</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1W)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1月</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1M)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">近1年</span>
                    <span className="text-sm font-medium">{formatPerformance(stock.performance1Y)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">資產規模</span>
                    <span className="text-sm font-medium">{formatNumber(stock.aum)}億</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                    <span className="text-xs text-muted-foreground">管理費</span>
                    <span className="text-sm font-medium text-muted-foreground">{stock.managementFee}%</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">成交量</span>
                    <span className="text-sm font-medium">{formatVolume(stock.volume)}</span>
                  </div>
                  <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                    <span className="text-xs text-muted-foreground">成交金額</span>
                    <span className="text-sm font-medium">{formatNumber(stock.turnover)}億</span>
                  </div>
                </>
              )}
            </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-1">
      {/* Sort Mode Selection */}
      <div className="flex space-x-2">
        {sortModes.map((mode) => (
          <Badge
            key={mode.id}
            variant={sortMode === mode.id ? "default" : "outline"}
            className={`cursor-pointer transition-colors ${
              sortMode === mode.id
                ? "bg-primary text-primary-foreground"
                : "hover:bg-primary/10"
            }`}
            onClick={() => setSortMode(mode.id)}
          >
            {mode.name}
          </Badge>
        ))}
      </div>

      {/* ETF List */}
      {false ? renderMobileCards() : renderDesktopTable()}
    </div>
  );
}