import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";
import { financialStockData, industries, categories, type FinancialStock } from "@/data/financialData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

interface FinancialStockListProps {
  selectedCategory: string;
  selectedIndustry: string;
  onCategoryChange: (category: string) => void;
  onIndustryChange: (industry: string) => void;
}

// Simple sparkline component
const Sparkline = ({
  data,
  className = ""
}: {
  data: number[];
  className?: string;
}) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const points = data.map((value, index) => {
    const x = index / (data.length - 1) * 100;
    const y = 100 - (value - min) / range * 100;
    return `${x},${y}`;
  }).join(' ');
  return <div className={`inline-flex items-center justify-center ${className}`}>
      <svg width="80" height="24" viewBox="0 0 100 100" className="overflow-visible">
        <defs>
          <linearGradient id="sparkline-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.3" />
            <stop offset="100%" stopColor="hsl(var(--primary))" stopOpacity="0.1" />
          </linearGradient>
        </defs>
        <polygon points={`0,100 ${points} 100,100`} fill="url(#sparkline-gradient)" />
        <polyline points={points} fill="none" stroke="hsl(var(--primary))" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>;
};

export function FinancialStockList({
  selectedCategory,
  selectedIndustry,
  onCategoryChange,
  onIndustryChange
}: FinancialStockListProps) {
  const [rawResults, setRawResults] = useState<FinancialStock[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});
  const isMobile = useIsMobile();
  const { savePageState } = useNavigation();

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
  const navigate = useNavigate();
  
  const mergedResults = rawResults.map(stock => {
    const quote = realtimeQuotes[stock.symbol];
    return quote ? { ...stock, ...quote } : stock;
  });

  // 排序邏輯
  const results = [...mergedResults].sort((a, b) => {
    if (!sortField) return 0;
    
    let aValue: number;
    let bValue: number;
    
    switch (sortField) {
      case 'price':
        aValue = a.price;
        bValue = b.price;
        break;
      case 'roe':
        aValue = a.roe;
        bValue = b.roe;
        break;
      case 'eps':
        aValue = a.eps;
        bValue = b.eps;
        break;
      case 'peRatio':
        aValue = a.peRatio;
        bValue = b.peRatio;
        break;
      case 'debtRatio':
        aValue = a.debtRatio;
        bValue = b.debtRatio;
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

  const handleQuery = async () => {
    setIsLoading(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const filtered = financialStockData.filter(stock => 
      stock.category === selectedCategory &&
      (selectedIndustry === "all" || stock.industry === selectedIndustry)
    );
    
    setRawResults(filtered);
    setIsLoading(false);
  };

  const handleStockClick = (stock: FinancialStock) => {
    savePageState('/strategies', {
      selectedStrategy: 'financial',
      selectedCategory,
      selectedIndustry,
      sortField,
      sortDirection,
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${stock.symbol}`);
  };

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  // Auto-load data on mount
  useEffect(() => {
    handleQuery();
  }, [selectedCategory, selectedIndustry]);

  useEffect(() => {
    if (rawResults.length === 0) return;

    const fetchQuotes = async () => {
      const symbols = rawResults.map(s => s.symbol);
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
  }, [rawResults]);

  if (isMobile) {
    return <div>
        {/* Filters */}
        <div className="space-y-3 px-3">
          <div className="flex items-center space-x-2">
            <Select value={selectedIndustry} onValueChange={onIndustryChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="選擇產業" />
              </SelectTrigger>
              <SelectContent className="max-h-none overflow-visible">
                {industries.map(industry => <SelectItem key={industry.value} value={industry.value}>
                    {industry.label}
                  </SelectItem>)}
              </SelectContent>
            </Select>
            <Select value={selectedCategory} onValueChange={onCategoryChange}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="選擇類別" />
              </SelectTrigger>
              <SelectContent>
                {categories.map(category => <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={handleQuery} disabled={isLoading} className="bg-primary hover:bg-primary/90">
              {isLoading ? "查詢中..." : "查詢"}
            </Button>
          </div>
        </div>

        {/* 標題行 */}
        <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
          <div className="grid grid-cols-6 gap-4 items-center">
            <div className="col-span-2 text-left">
              <div className="text-xs text-gray-500"></div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('roe')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'roe' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                ROE
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('eps')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'eps' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                EPS
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('peRatio')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'peRatio' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                本益比
                <div className="ml-1 flex flex-col -space-y-1">
                  <span className="text-[10px] leading-none">△</span>
                  <span className="text-[10px] leading-none">▽</span>
                </div>
              </div>
            </div>
            <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
              <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                sortField === 'price' ? 'text-orange-500' : 'text-gray-500'
              }`}>
                股價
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
          <div className="overflow-x-auto">
            {isLoading ? (
              // Loading skeleton
              Array.from({ length: 4 }).map((_, i) => (
                <div key={i} className="grid grid-cols-6 gap-4 items-center px-4 py-3">
                  <div className="col-span-2 flex items-center">
                    <div className="w-8 h-8 bg-gray-200 rounded-full mr-2"></div>
                    <div className="space-y-1">
                      <div className="h-4 w-16 bg-gray-200 rounded"></div>
                      <div className="h-3 w-24 bg-gray-200 rounded"></div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="h-4 w-12 bg-gray-200 rounded mx-auto"></div>
                  </div>
                  <div className="text-center">
                    <div className="h-4 w-12 bg-gray-200 rounded mx-auto"></div>
                  </div>
                  <div className="text-center">
                    <div className="h-4 w-12 bg-gray-200 rounded mx-auto"></div>
                  </div>
                  <div className="text-center">
                    <div className="h-4 w-12 bg-gray-200 rounded mx-auto"></div>
                  </div>
                </div>
              ))
            ) : results.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground">無符合條件，請調整篩選</p>
              </div>
            ) : (
              results.map((stock, index) => (
                <div 
                  key={stock.symbol} 
                  className={`grid grid-cols-6 gap-4 items-center px-4 py-3 cursor-pointer hover:bg-gray-50 transition-colors ${
                    index !== results.length - 1 ? 'border-b border-gray-200' : ''
                  }`}
                  onClick={() => handleStockClick(stock)}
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
                  
                  {/* ROE */}
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{stock.roe.toFixed(1)}%</div>
                  </div>
                  
                  {/* EPS */}
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">${stock.eps.toFixed(2)}</div>
                  </div>
                  
                  {/* 本益比 */}
                  <div className="text-center">
                    <div className="text-sm font-medium text-foreground">{stock.peRatio.toFixed(1)}</div>
                  </div>

                  {/* 股價 */}
                  <div className="text-center">
                    <div className="text-sm font-bold text-foreground">${stock.price.toFixed(2)}</div>
                    <div className={`text-xs ${
                      stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>;
  }

  // Desktop version
  return <div>
      {/* Filters */}
      <div className="flex items-center space-x-4">
        <Select value={selectedIndustry} onValueChange={onIndustryChange}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="選擇產業" />
          </SelectTrigger>
          <SelectContent className="max-h-none overflow-visible">
            {industries.map(industry => <SelectItem key={industry.value} value={industry.value}>
                {industry.label}
              </SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={selectedCategory} onValueChange={onCategoryChange}>
          <SelectTrigger className="w-48">
            <SelectValue placeholder="選擇類別" />
          </SelectTrigger>
          <SelectContent>
            {categories.map(category => <SelectItem key={category.value} value={category.value}>
                {category.label}
              </SelectItem>)}
          </SelectContent>
        </Select>
        <Button onClick={handleQuery} disabled={isLoading} className="bg-primary hover:bg-primary/90">
          {isLoading ? "查詢中..." : "查詢"}
        </Button>
      </div>

      {/* 標題行 */}
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
        <div className="grid grid-cols-6 gap-4 items-center">
          <div className="col-span-2 text-left">
            <div className="text-xs text-gray-500"></div>
          </div>
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('roe')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'roe' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              ROE
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('eps')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'eps' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              EPS
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('peRatio')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'peRatio' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              本益比
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'price' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              股價
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-2">
        {isLoading ?
      // Loading skeleton
      Array.from({
        length: 4
      }).map((_, i) => <div key={i} className="p-3 border rounded-lg bg-card w-full" style={{height: '90px'}}>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div className="space-y-2">
                  <Skeleton className="h-4 w-16" />
                  <Skeleton className="h-3 w-24" />
                </div>
                <div className="text-right">
                  <Skeleton className="h-5 w-20 ml-auto" />
                </div>
              </div>
              <div className="grid grid-cols-4 gap-2 mt-3 pt-3 border-t">
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
                <Skeleton className="h-8 w-full" />
              </div>
            </div>) : results.length === 0 ? <div className="text-center py-8">
            <p className="text-muted-foreground">無符合條件，請調整篩選</p>
          </div> : results.map(stock => <Card 
              key={stock.symbol} 
              onClick={() => handleStockClick(stock)} 
              className="cursor-pointer hover:shadow-md transition-shadow"
              style={{
                backgroundColor: '#FFFFFF',
                borderRadius: '8px',
                boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
                border: '1px solid #E0E0E0',
                height: '90px'
              }}
            >
              <CardContent className="p-3 h-full">
                <div className="flex h-full">
                  {/* Fixed Left: Stock Info */}
                  <div className="flex items-center space-x-2 w-28 flex-shrink-0">
                    <div>
                      <div className="text-sm font-bold text-foreground">{stock.symbol}</div>
                      <div className="text-xs text-muted-foreground truncate">{stock.name}</div>
                    </div>
                  </div>

                  {/* Scrollable Right: Data Fields */}
                  <div className="flex-1 flex items-center overflow-x-auto scrollbar-hide scroll-indicator">
                    <div className="flex items-center space-x-4 pl-3">
                      {/* ROE */}
                      <div className="flex-shrink-0 text-center min-w-16">
                        <div className="text-xs" style={{color: '#666666'}}>ROE</div>
                        <div className="text-sm font-medium text-foreground">{stock.roe.toFixed(1)}%</div>
                      </div>
                      
                      {/* EPS */}
                      <div className="flex-shrink-0 text-center min-w-16">
                        <div className="text-xs" style={{color: '#666666'}}>EPS</div>
                        <div className="text-sm font-medium text-foreground">${stock.eps.toFixed(2)}</div>
                      </div>
                      
                      {/* PE Ratio */}
                      <div className="flex-shrink-0 text-center min-w-16">
                        <div className="text-xs" style={{color: '#666666'}}>本益比</div>
                        <div className="text-sm font-medium text-foreground">{stock.peRatio.toFixed(1)}</div>
                      </div>
                      
                      {/* Debt Ratio */}
                      <div className="flex-shrink-0 text-center min-w-16">
                        <div className="text-xs" style={{color: '#666666'}}>負債比</div>
                        <div className="text-sm font-medium text-foreground">{stock.debtRatio.toFixed(1)}%</div>
                      </div>

                      {/* Price */}
                      <div className="flex-shrink-0 text-center min-w-16">
                        <div className="text-xs" style={{color: '#666666'}}>股價</div>
                        <div className="text-sm font-bold text-foreground">${stock.price.toFixed(2)}</div>
                        <div className={`text-xs ${
                          stock.change >= 0 ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>)}
      </div>
    </div>;
}