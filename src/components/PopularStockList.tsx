import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Button } from "@/components/ui/button";
import { Shuffle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { getRandomPopularStocks, PopularStock } from "@/data/popularData";
import { StockChart } from "@/components/MiniChart";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

interface PopularStockListProps {
  stockCount: number;
}

export function PopularStockList({ stockCount }: PopularStockListProps) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const [rawStocks, setRawStocks] = useState<PopularStock[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});

  useEffect(() => {
    if (rawStocks.length === 0) return;

    const fetchQuotes = async () => {
      const symbols = rawStocks.map(s => s.symbol);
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
  }, [rawStocks]);

  const mergedStocks = rawStocks.map(stock => {
    const quote = realtimeQuotes[stock.symbol];
    return quote ? { ...stock, ...quote } : stock;
  });
  
  // 排序邏輯
  const stocks = [...mergedStocks].sort((a, b) => {
    if (!sortField) return 0;
    
    let aValue: number;
    let bValue: number;
    
    switch (sortField) {
      case 'volume':
        aValue = parseFloat(a.volume.replace(/[KMB]/g, '')) || 0;
        bValue = parseFloat(b.volume.replace(/[KMB]/g, '')) || 0;
        break;
      case 'turnoverRate':
        aValue = a.turnoverRate;
        bValue = b.turnoverRate;
        break;
      case 'marketCap':
        aValue = parseFloat(a.marketCap.replace(/[KMB]/g, '')) || 0;
        bValue = parseFloat(b.marketCap.replace(/[KMB]/g, '')) || 0;
        break;
      case 'price':
        aValue = a.price;
        bValue = b.price;
        break;
      default:
        return 0;
    }
    
    if (sortDirection === 'asc') {
      return aValue - bValue;
    } else {
      return bValue - aValue;
    }
  });
  
  const handleStockClick = (symbol: string) => {
    savePageState('/strategies', {
      selectedStrategy: 'trending',
      sortField,
      sortDirection,
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${symbol}`);
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // 與首頁一致的 Logo 處理函數
  const renderCompanyLogo = (symbol: string) => {
    return (
      <img 
        src={getStockLogoUrl(symbol)}
        alt={`${symbol} logo`}
        className="w-full h-full object-contain p-1"
        onError={(e) => {
          const target = e.currentTarget;
          if (!target.src.includes('financialmodelingprep.com')) {
            target.src = getFmpLogoUrl(symbol);
          } else {
            target.style.display = 'none';
            const parent = target.parentElement;
            if (parent) {
              parent.innerHTML = `<span class="text-xs font-semibold text-gray-500">${symbol.substring(0, 2)}</span>`;
            }
          }
        }}
      />
    );
  };

  const refreshStocks = async () => {
    setIsRefreshing(true);
    try {
      const newStocks = await getRandomPopularStocks(stockCount);
      setRawStocks(newStocks);
    } catch (error) {
      console.error("Failed to refresh stocks:", error);
    } finally {
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    refreshStocks();
  }, [stockCount]);

  if (isMobile) {
    return (
      <div>
        {/* 標題行 */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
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
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('turnoverRate')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'turnoverRate' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                換手率
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('marketCap')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'marketCap' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                市值
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-right cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
              <div className={`text-xs flex items-center justify-end whitespace-nowrap ${
                sortField === 'price' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                股價
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs text-gray-500">走勢</div>
            </div>
          </div>
        </div>
        
        {/* 股票列表 */}
        <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
          <div className="overflow-x-auto">
            {stocks.map((stock, index) => (
              <div 
                key={`${stock.symbol}-${index}`} 
                className={`grid grid-cols-7 gap-2 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
                }`}
                onClick={() => handleStockClick(stock.symbol)}
              >
                {/* Logo + Ticker */}
                <div className="col-span-2 flex items-center">
                  <div className="w-8 h-8 flex-shrink-0 mr-2 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                    {renderCompanyLogo(stock.symbol)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-gray-900 truncate">{stock.symbol}</div>
                    <div className="text-xs text-gray-500 truncate">{stock.name}</div>
                  </div>
                </div>
                
                {/* Volume */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{stock.volume}</div>
                </div>
                
                {/* Turnover Rate */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{stock.turnoverRate}%</div>
                </div>
                
                {/* Market Cap */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{stock.marketCap}</div>
                </div>
                
                {/* Price Info */}
                <div className="text-right flex flex-col items-end">
                  <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
                  <div className={`text-xs ${
                    stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                  </div>
                </div>
                
                {/* Stock Chart */}
                <div className="text-center">
                  <div className="w-12 h-6 mx-auto">
                    <StockChart 
                      symbol={stock.symbol}
                      isPositive={stock.changePercent >= 0}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 標題行 */}
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
        <div className="grid grid-cols-7 gap-4 items-center">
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
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('turnoverRate')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'turnoverRate' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              換手率
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('marketCap')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'marketCap' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              市值
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-right cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
            <div className={`text-xs flex items-center justify-end whitespace-nowrap ${
              sortField === 'price' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              股價
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center">
            <div className="text-xs text-gray-500">走勢</div>
          </div>
        </div>
      </div>
      
      {/* 股票列表 */}
      <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
        <div className="overflow-x-auto">
          {stocks.map((stock, index) => (
            <div 
              key={`${stock.symbol}-${index}`} 
              className={`grid grid-cols-7 gap-4 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
              }`}
              onClick={() => handleStockClick(stock.symbol)}
            >
              {/* Logo + Ticker */}
              <div className="col-span-2 flex items-center">
                <div className="w-10 h-10 flex-shrink-0 mr-3 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                  {renderCompanyLogo(stock.symbol)}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-gray-900 truncate">{stock.symbol}</div>
                  <div className="text-xs text-gray-500 truncate">{stock.name}</div>
                </div>
              </div>
              
              {/* Volume */}
              <div className="text-center">
                <div className="text-sm font-medium text-foreground">{stock.volume}</div>
              </div>
              
              {/* Turnover Rate */}
              <div className="text-center">
                <div className="text-sm font-medium text-foreground">{stock.turnoverRate}%</div>
              </div>
              
              {/* Market Cap */}
              <div className="text-center">
                <div className="text-sm font-medium text-foreground">{stock.marketCap}</div>
              </div>
              
              {/* Price Info */}
              <div className="text-right flex flex-col items-end">
                <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
                <div className={`text-xs ${
                  stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </div>
              </div>
              
              {/* Stock Chart */}
              <div className="text-center">
                <div className="w-16 h-8 mx-auto">
                  <StockChart 
                    symbol={stock.symbol}
                    isPositive={stock.changePercent >= 0}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}