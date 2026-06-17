import React, { useState, useEffect } from 'react';
import { getStockQuote } from "@/services/stockQuoteService";
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { seasonalStocks } from '@/data/seasonalData';
import { useNavigation } from '@/contexts/NavigationContext';
import { getStockLogoUrl, getFmpLogoUrl } from '@/utils/logoUtils';

interface SeasonalStockListProps {
  selectedMonth: number;
}

export function SeasonalStockList({ selectedMonth }: SeasonalStockListProps) {
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  const [sortField, setSortField] = useState<'averageReturn' | 'winRate' | 'maxGain' | 'maxLoss'>('averageReturn');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [expandedStocks, setExpandedStocks] = useState<Set<string>>(new Set());
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});

  const rawStocks = seasonalStocks[selectedMonth] || [];

  useEffect(() => {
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
  }, [selectedMonth]);

  const mergedStocks = rawStocks.map(stock => {
    const quote = realtimeQuotes[stock.symbol];
    return quote ? { ...stock, ...quote } : stock;
  });
  
  // 排序股票數據
  const stocks = mergedStocks.sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
  });
  
  const handleStockClick = (symbol: string) => {
    // 保存當前頁面狀態
    savePageState('/strategies', {
      selectedMonth,
      scrollPosition: window.scrollY,
      sortField,
      sortOrder
    });
    navigate(`/stock/${symbol}`);
  };

  const handleSort = (field: 'averageReturn' | 'winRate' | 'maxGain' | 'maxLoss') => {
    if (sortField === field) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortOrder('desc');
    }
  };

  const toggleExpanded = (symbol: string, event: React.MouseEvent) => {
    event.stopPropagation();
    setExpandedStocks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(symbol)) {
        newSet.delete(symbol);
      } else {
        newSet.add(symbol);
      }
      return newSet;
    });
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

  if (stocks.length === 0) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground mb-4">本月無符合條件個股</p>
        <p className="text-sm text-muted-foreground">請選擇其他月份查看</p>
      </div>
    );
  }

  if (isMobile) {
    return (
      <div>
        {/* 標題行 */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
          <div className="grid grid-cols-5 gap-4 items-center">
            <div className="col-span-2 text-left">
              <div className="text-xs text-gray-500"></div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('averageReturn')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'averageReturn' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                平均報酬
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('winRate')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'winRate' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                勝率
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('maxGain')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'maxGain' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                最大漲跌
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
            <div key={`${stock.symbol}-${index}`}>
              <div 
                className={`grid grid-cols-5 gap-4 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
                }`}
                onClick={() => handleStockClick(stock.symbol)}
              >
                {/* Logo + Stock Info */}
                <div className="col-span-2 flex items-center">
                  <div className="w-8 h-8 flex-shrink-0 mr-2 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                    {renderCompanyLogo(stock.symbol)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-gray-900 truncate">{stock.symbol}</div>
                    <div className="text-xs text-gray-500 truncate">{stock.name}</div>
                  </div>
                </div>
                
                {/* 平均報酬 */}
                <div className="text-center">
                  <div className={`text-sm font-medium ${
                    stock.averageReturn >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stock.averageReturn >= 0 ? '+' : ''}{stock.averageReturn.toFixed(1)}%
                  </div>
                </div>
                
                {/* 勝率 */}
                <div className="text-center">
                  <div className="text-sm font-medium text-foreground">{stock.winRate}%</div>
                </div>
                
                {/* 最大漲跌 */}
                <div className="text-center">
                  <div className="text-sm font-medium text-green-600">+{stock.maxGain.toFixed(1)}%</div>
                  <div className="text-sm font-medium text-red-600">{stock.maxLoss.toFixed(1)}%</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 股票列表 */}
      <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-gray-900">股票</th>
                <th className="text-right py-3 px-4 text-sm font-medium text-gray-900">股價</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-900">平均報酬率</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-900">勝率</th>
                <th className="text-center py-3 px-4 text-sm font-medium text-gray-900">操作</th>
              </tr>
            </thead>
            <tbody>
              {stocks.map((stock, index) => (
                <tr key={`${stock.symbol}-${index}`} className="border-b border-gray-200 last:border-b-0">
                  <td className="py-3 px-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 flex-shrink-0 mr-3 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                        {renderCompanyLogo(stock.symbol)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-gray-900">{stock.symbol}</div>
                        <div className="text-xs text-gray-500">{stock.name}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <div className="text-sm font-medium text-foreground">${stock.price.toFixed(2)}</div>
                    <div className={`text-xs ${
                      stock.averageReturn >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.averageReturn >= 0 ? '+' : ''}{stock.averageReturn.toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <div className={`text-sm font-medium ${
                      stock.averageReturn >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.averageReturn >= 0 ? '+' : ''}{stock.averageReturn.toFixed(2)}%
                    </div>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
                      {stock.winRate}%
                    </span>
                  </td>
                  <td className="py-3 px-4 text-center">
                    <button
                      onClick={(e) => toggleExpanded(stock.symbol, e)}
                      className="p-1 hover:bg-gray-100 rounded-full transition-colors"
                    >
                      {expandedStocks.has(stock.symbol) ? (
                        <ChevronUp className="h-4 w-4 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-4 w-4 text-gray-500" />
                      )}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}