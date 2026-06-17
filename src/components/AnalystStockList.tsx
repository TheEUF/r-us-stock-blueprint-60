import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Card, CardContent } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { analystStocks } from "@/data/analystData";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

interface AnalystStockListProps {
  filter: string;
}

export function AnalystStockList({ filter }: AnalystStockListProps) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const rawStocks = analystStocks[filter] || [];
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});

  useEffect(() => {
    const fetchQuotes = async () => {
      const symbols = rawStocks.map(s => s.symbol);
      // 為了避免過多請求，我們可以分批或逐個獲取，這裡假設數量不多直接並行
      // 或者如果有批量 API 更好，但 stockQuoteService 似乎是單個獲取
      // 檢查 stockQuoteService 是否有批量獲取功能，如果沒有就用 Promise.all
      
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
    const interval = setInterval(fetchQuotes, 60000); // 每分鐘更新
    return () => clearInterval(interval);
  }, [filter]); // 當 filter 改變時重新獲取

  // 合併靜態數據與即時報價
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
      case 'price':
        aValue = a.price;
        bValue = b.price;
        break;
      case 'targetPrice':
        aValue = a.targetPrice || 0;
        bValue = b.targetPrice || 0;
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
      selectedFilter: filter,
      scrollPosition: window.scrollY,
      sortField,
      sortDirection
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
  const getCompanyLogo = (symbol: string) => {
    return (
      <img 
        src={getStockLogoUrl(symbol)}
        alt={`${symbol} logo`}
        className="w-full h-full object-contain p-1"
        onError={(e) => {
          const target = e.currentTarget;
          // 如果本地圖片載入失敗，嘗試使用 FMP API
          if (!target.src.includes('financialmodelingprep.com')) {
            target.src = getFmpLogoUrl(symbol);
          } else {
            // 如果 FMP API 也失敗，顯示占位符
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

  if (isMobile) {
    return (
      <div>
        {/* 標題行 */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
          <div className="flex items-center">
            <div className="flex-1 min-w-0">
              <div className="text-xs text-gray-500"></div>
            </div>
            <div className="text-right mr-4 cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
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
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('targetPrice')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'targetPrice' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                目標價
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* 股票列表 */}
        <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
          {stocks.map((stock, index) => (
            <div 
              key={`${stock.symbol}-${index}`} 
              className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
              }`}
              onClick={() => handleStockClick(stock.symbol)}
            >
              {/* Logo */}
              <div className="w-8 h-8 flex-shrink-0 mr-3">
                <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-sm">
                  {getCompanyLogo(stock.symbol)}
                </div>
              </div>
              
              {/* Stock Info */}
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-gray-900">{stock.symbol}</div>
                <div className="text-xs text-gray-500 truncate">{stock.name}</div>
              </div>
              
              {/* Price Info */}
              <div className="text-right mr-4">
                <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
                <div className={`text-xs ${
                  stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
                </div>
              </div>
              
              {/* 目標價 */}
              {stock.targetPrice && (
                <div className="text-center">
                  <div className="text-sm font-bold text-gray-900">${stock.targetPrice.toFixed(2)}</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 標題行 */}
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
        <div className="flex items-center">
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500"></div>
          </div>
          <div className="text-right mr-4 cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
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
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('targetPrice')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'targetPrice' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              目標價
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* 股票列表 */}
      <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
        {stocks.map((stock, index) => (
          <div 
            key={`${stock.symbol}-${index}`} 
            className={`flex items-center p-4 cursor-pointer hover:bg-gray-50 transition-colors ${
              index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
            }`}
            onClick={() => handleStockClick(stock.symbol)}
          >
            {/* Logo */}
            <div className="w-10 h-10 flex-shrink-0 mr-3">
              <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-sm">
                {getCompanyLogo(stock.symbol)}
              </div>
            </div>
            
            {/* Stock Info */}
            <div className="flex-1 min-w-0">
              <div className="text-sm font-bold text-gray-900">{stock.symbol}</div>
              <div className="text-xs text-gray-500 truncate">{stock.name}</div>
            </div>
            
            {/* Price Info */}
            <div className="text-right mr-4">
              <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
              <div className={`text-xs ${
                stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%)
              </div>
            </div>
            
            {/* 目標價 */}
            {stock.targetPrice && (
              <div className="text-center">
                <div className="text-sm font-bold text-gray-900">${stock.targetPrice.toFixed(2)}</div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}