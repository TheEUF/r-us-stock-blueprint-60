import { useState } from "react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { getSortedETFStocks, ETFSortMode, type ETFStock } from "@/data/etfData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useNavigation } from "@/contexts/NavigationContext";

const sortModes = [
  { id: "popular" as ETFSortMode, name: "熱門排行" },
  { id: "performance" as ETFSortMode, name: "漲幅排行" }
];

export function MomentumScreener() {
  const [sortMode, setSortMode] = useState<ETFSortMode>("popular");
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const { savePageState } = useNavigation();
  

  // 獲取公司域名
  const getCompanyDomain = (ticker: string) => {
    const domainMap: Record<string, string> = {
      "SPY": "spdr.com",
      "QQQ": "invesco.com",
      "IWM": "ishares.com",
      "VTI": "vanguard.com",
      "VEA": "vanguard.com",
      "VWO": "vanguard.com",
      "AGG": "ishares.com",
      "TLT": "ishares.com",
      "GLD": "spdr.com",
      "SLV": "ishares.com",
      "XLF": "spdr.com",
      "XLK": "spdr.com",
      "XLE": "spdr.com",
      "XLV": "spdr.com",
      "XLI": "spdr.com",
      "XLY": "spdr.com",
      "XLP": "spdr.com",
      "XLU": "spdr.com",
      "XLB": "spdr.com",
      "XLRE": "spdr.com",
      "EFA": "ishares.com",
      "EEM": "ishares.com",
      "VUG": "vanguard.com",
      "VTV": "vanguard.com",
      "VYM": "vanguard.com",
      "VIG": "vanguard.com",
      "VOO": "vanguard.com",
      "BND": "vanguard.com",
      "BNDX": "vanguard.com",
      "VTEB": "vanguard.com",
      "VGSH": "vanguard.com",
      "VGIT": "vanguard.com",
      "VGLT": "vanguard.com",
      "VCSH": "vanguard.com",
      "VCIT": "vanguard.com",
      "VCLT": "vanguard.com",
      "VWOB": "vanguard.com",
      "VWITX": "vanguard.com",
      "VTSAX": "vanguard.com",
      "VTIAX": "vanguard.com",
      "VBTLX": "vanguard.com"
    };
    return domainMap[ticker] || "example.com";
  };

  // 獲取公司logo
  const getCompanyLogo = (ticker: string) => {
    const domain = getCompanyDomain(ticker);
    return `https://logo.clearbit.com/${domain}`;
  };
  
  const baseStocks = getSortedETFStocks(sortMode);
  
  // 根據用戶點擊的欄位進行額外排序
  const sortedStocks = sortField ? [...baseStocks].sort((a, b) => {
    let aValue: number;
    let bValue: number;
    
    switch (sortField) {
      case 'performance1W':
        aValue = a.performance1W;
        bValue = b.performance1W;
        break;
      case 'performance1M':
        aValue = a.performance1M;
        bValue = b.performance1M;
        break;
      case 'price':
        aValue = a.price;
        bValue = b.price;
        break;
      case 'momentumScore':
        aValue = a.momentumScore;
        bValue = b.momentumScore;
        break;
      case 'sharpeRatio':
        // 使用 managementFee 作為夏普比率的替代
        aValue = a.managementFee;
        bValue = b.managementFee;
        break;
      default:
        return 0;
    }
    
    return sortDirection === 'asc' ? aValue - bValue : bValue - aValue;
  }) : baseStocks;
  
  const handleStockClick = (ticker: string) => {
    savePageState('/strategies', {
      selectedStrategy: 'momentum',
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
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-1">
        <div className="grid grid-cols-12 gap-4 items-center text-xs text-gray-500">
          <div className="col-span-4 text-left">股票名稱</div>
          <div className="col-span-2 text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
            <div className={`flex items-center justify-center whitespace-nowrap ${
              sortField === 'price' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              股價
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="col-span-2 text-center whitespace-nowrap">1週/1月績效</div>
          <div className="col-span-2 text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('sharpeRatio')}>
            <div className={`flex items-center justify-center whitespace-nowrap ${
              sortField === 'sharpeRatio' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              夏普比率
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
                    </div>
                      </div>
                    </div>
          <div className="col-span-2 text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('momentumScore')}>
            <div className={`flex items-center justify-center whitespace-nowrap ${
              sortField === 'momentumScore' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              動能分數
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
        {sortedStocks.map((stock, index) => (
          <div 
            key={`${stock.ticker}-${index}`} 
            className={`grid grid-cols-12 gap-4 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
              index !== sortedStocks.length - 1 ? 'border-b border-gray-200' : ''
            }`}
            onClick={() => handleStockClick(stock.ticker)}
          >
            {/* Logo + 股票名稱/代碼 */}
            <div className="col-span-4 flex items-center gap-3">
              <div className="w-10 h-10 flex-shrink-0">
                <img 
                  src={getCompanyLogo(stock.ticker)} 
                  alt={stock.ticker}
                  className="w-full h-full rounded-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                <div className="w-full h-full bg-gray-200 rounded-full flex items-center justify-center text-xs font-bold hidden">
                  {stock.ticker.charAt(0)}
                </div>
              </div>
                    <div className="min-w-0">
                <div className="text-sm font-bold text-gray-900 truncate">{stock.name}</div>
                <div className="text-xs text-gray-500">{stock.ticker}</div>
              </div>
            </div>
            
            {/* 股價/漲跌幅 */}
            <div className="col-span-2 text-center">
              <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
              <div className={`text-xs font-medium ${
                stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
              }`}>
                {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                    </div>
                  </div>

            {/* 1週 / 1月績效 */}
            <div className="col-span-2 text-center">
              <div className="flex flex-col items-center gap-0.5">
                <div className="text-sm font-medium">
                  {formatPerformance(stock.performance1W)}
                </div>
                <div className="text-sm font-medium">
                  {formatPerformance(stock.performance1M)}
                </div>
                        </div>
                      </div>

            {/* 夏普比率 */}
            <div className="col-span-2 text-center">
              <div className="text-sm font-medium text-gray-900">{stock.managementFee.toFixed(2)}</div>
                      </div>
                      
            {/* 動能分數 */}
            <div className="col-span-2 flex justify-center">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold ${
                stock.momentumScore >= 80 ? 'bg-red-100 text-red-700' :
                stock.momentumScore >= 60 ? 'bg-orange-100 text-orange-700' :
                stock.momentumScore >= 40 ? 'bg-yellow-100 text-yellow-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {stock.momentumScore}
              </span>
            </div>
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
            <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-xs font-bold shrink-0">
              {stock.ticker.charAt(0)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-medium text-foreground">{stock.ticker}</div>
              <div className="text-sm text-muted-foreground truncate">{stock.name}</div>
                        </div>
                      </div>
                      
          <ScrollArea className="w-full">
            <div className="flex space-x-4 pb-2">
              <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                <span className="text-xs text-muted-foreground">股價</span>
                <span className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</span>
              </div>
              <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                <span className="text-xs text-muted-foreground">漲跌幅</span>
                <span className={`text-sm font-medium ${
                  stock.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stock.changePercent >= 0 ? '+' : ''}{stock.changePercent.toFixed(2)}%
                </span>
                          </div>
              <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                <span className="text-xs text-muted-foreground">1週</span>
                <span className="text-sm font-medium">{formatPerformance(stock.performance1W)}</span>
                          </div>
              <div className="flex flex-col items-center space-y-1 min-w-[70px]">
                <span className="text-xs text-muted-foreground">1月</span>
                <span className="text-sm font-medium">{formatPerformance(stock.performance1M)}</span>
                          </div>
              <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                <span className="text-xs text-muted-foreground">動能分數</span>
                <span className={`inline-block px-2 py-0.5 rounded-full text-xs font-bold ${
                  stock.momentumScore >= 80 ? 'bg-red-100 text-red-700' :
                  stock.momentumScore >= 60 ? 'bg-orange-100 text-orange-700' :
                  stock.momentumScore >= 40 ? 'bg-yellow-100 text-yellow-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {stock.momentumScore}
                </span>
                    </div>
              <div className="flex flex-col items-center space-y-1 min-w-[80px]">
                <span className="text-xs text-muted-foreground">夏普比率</span>
                <span className="text-sm font-medium">{stock.managementFee.toFixed(2)}</span>
                  </div>
                </div>
            <ScrollBar orientation="horizontal" />
          </ScrollArea>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-1">
      {/* ETF List */}
      {false ? renderMobileCards() : renderDesktopTable()}
      </div>
  );
}