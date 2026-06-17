import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { 
  getRandomInstitutions, 
  getInstitutionHoldings, 
  getInstitutionById,
  type Institution,
  type InstitutionalHolding 
} from "@/data/institutionalData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

type SortField = 'holdingChange' | 'portfolioWeight' | 'changePercent' | 'price';
type SortOrder = 'asc' | 'desc';

export function InstitutionalStockList() {
  const { savePageState } = useNavigation();
  const [selectedInstitutions, setSelectedInstitutions] = useState<Institution[]>(() => 
    getRandomInstitutions(12)
  );
  const [selectedInstitution, setSelectedInstitution] = useState<Institution | null>(null);
  const [holdings, setHoldings] = useState<InstitutionalHolding[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sortField, setSortField] = useState<SortField>('holdingChange');
  const [sortOrder, setSortOrder] = useState<SortOrder>('desc');
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});
  const isMobile = useIsMobile();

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
  
  const handleStockClick = (symbol: string) => {
    savePageState('/strategies', {
      selectedStrategy: 'institutional',
      selectedInstitution: selectedInstitution?.id,
      sortField,
      sortOrder,
      scrollPosition: window.scrollY
    });
    navigate(`/stock/${symbol}`);
  };

  // 預設選中第一個機構
  useEffect(() => {
    if (selectedInstitutions.length > 0 && !selectedInstitution) {
      handleSelectInstitution(selectedInstitutions[0]);
    }
  }, [selectedInstitutions]);


  // 選擇機構並載入持股
  const handleSelectInstitution = (institution: Institution) => {
    setIsLoading(true);
    setSelectedInstitution(institution);
    
    setTimeout(() => {
      const institutionHoldings = getInstitutionHoldings(institution.id);
      setHoldings(institutionHoldings);
      setIsLoading(false);
    }, 500);
  };

  useEffect(() => {
    if (holdings.length === 0) return;

    const fetchQuotes = async () => {
      const symbols = holdings.map(s => s.symbol);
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
  }, [holdings]);

  // 返回機構列表
  const handleBackToInstitutions = () => {
    setSelectedInstitution(null);
    setHoldings([]);
    setSortField('holdingChange');
    setSortOrder('desc');
  };

  // 排序處理
  const handleSort = (field: SortField) => {
    let newSortOrder: SortOrder;
    
    if (sortField === field) {
      newSortOrder = sortOrder === 'asc' ? 'desc' : 'asc';
      setSortOrder(newSortOrder);
    } else {
      newSortOrder = 'desc';
      setSortField(field);
      setSortOrder(newSortOrder);
    }

    const mergedHoldings = holdings.map(stock => {
      const quote = realtimeQuotes[stock.symbol];
      return quote ? { ...stock, ...quote } : stock;
    });

    const sortedHoldings = [...mergedHoldings].sort((a, b) => {
      let aValue: number;
      let bValue: number;
      
      switch (field) {
        case 'holdingChange':
          aValue = a.holdingChange;
          bValue = b.holdingChange;
          break;
        case 'portfolioWeight':
          aValue = a.portfolioWeight;
          bValue = b.portfolioWeight;
          break;
        case 'changePercent':
          aValue = a.changePercent;
          bValue = b.changePercent;
          break;
        case 'price':
          aValue = a.price;
          bValue = b.price;
          break;
        default:
          return 0;
      }
      
      return newSortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    });
    setHoldings(sortedHoldings);
  };

  // 格式化數字顯示
  const formatPrice = (price: number) => `$${price.toFixed(2)}`;
  const formatPercentage = (value: number) => `${value > 0 ? '+' : ''}${value.toFixed(2)}%`;
  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toFixed(0);
  };

  return (
    <div className="space-y-2">
      {/* 機構選擇區 */}
      <div className="space-y-3">
        
        {/* 機構卡片 - 兩行排列，可左右滑動 */}
        <ScrollArea className="w-full">
          <div className="grid grid-rows-2 grid-flow-col gap-3 pb-2">
            {selectedInstitutions.map((institution) => (
              <Card 
                key={institution.id}
                className={`cursor-pointer transition-all duration-200 min-w-[160px] ${
                  selectedInstitution?.id === institution.id
                    ? 'border-[#0097DC] bg-[#0097DC]/5 shadow-md'
                    : 'hover:shadow-md hover:border-border/60'
                }`}
                onClick={() => handleSelectInstitution(institution)}
              >
                <CardContent className="p-3">
                  <div className="flex items-center space-x-2">
                    <img 
                      src={institution.logo} 
                      alt={institution.name}
                      className="w-6 h-6 flex-shrink-0"
                      onError={(e) => {
                        // 如果 logo 載入失敗，顯示預設文字
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                    <div className="min-w-0 flex-1">
                      <p className={`font-bold text-sm leading-tight ${
                        selectedInstitution?.id === institution.id
                          ? 'text-[#0097DC]'
                          : 'text-[#1A1A1A]'
                      }`}>
                        {institution.name}
                      </p>
                      <p className="text-xs text-[#666666] leading-tight">
                        {institution.nameEn}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
      </div>

      {/* 持股明細 */}
      {isLoading ? (
        <div className="space-y-3">
          <Skeleton className="h-6 w-40" />
          {Array.from({ length: 5 }).map((_, index) => (
            <div key={index} className="p-4 bg-background rounded-lg border space-y-2">
              <div className="flex justify-between">
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-4 w-16" />
              </div>
              <div className="flex justify-between">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-6 w-12 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : selectedInstitution && holdings.length > 0 ? (
        <div>
          {/* 更新日期 */}
          <div className="flex justify-end mb-1">
            <div className="text-xs text-gray-500">更新日期: 2024-01-15</div>
          </div>
          
          {/* 小標區塊 */}
          <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
            <div className="grid grid-cols-5 gap-2 items-center">
              <div className="col-span-2 text-left">
                <div className="text-xs text-gray-500"></div>
              </div>
              <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5 ml-2" onClick={() => handleSort('holdingChange')}>
                <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                  sortField === 'holdingChange' ? 'text-orange-500' : 'text-gray-500'
                }`}>
                  持倉增減
                  <div className="ml-1 flex flex-col -space-y-1">
                    <span className="text-[10px] leading-none">△</span>
                    <span className="text-[10px] leading-none">▽</span>
                  </div>
                </div>
              </div>
              <div className="text-center cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5 ml-1" onClick={() => handleSort('portfolioWeight')}>
                <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
                  sortField === 'portfolioWeight' ? 'text-orange-500' : 'text-gray-500'
                }`}>
                  持倉比例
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
            </div>
          </div>
          
          {/* 股票列表 */}
          <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
            {holdings.map((holding, index) => (
              <div
                key={`${holding.symbol}-${index}`}
                className={`grid grid-cols-5 gap-2 items-center px-4 py-4 cursor-pointer hover:bg-gray-50 transition-colors ${
                  index !== holdings.length - 1 ? 'border-b border-gray-200' : ''
                }`}
                onClick={() => handleStockClick(holding.symbol)}
              >
                {/* Logo + Ticker */}
                <div className="col-span-2 flex items-center">
                  <div className="w-8 h-8 flex-shrink-0 mr-2 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                    {renderCompanyLogo(holding.symbol)}
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-gray-900 truncate">{holding.symbol}</div>
                    <div className="text-xs text-gray-500 truncate">{holding.companyName}</div>
                  </div>
                </div>
                
                {/* 持倉增減 */}
                <div className="text-center ml-2">
                  <div className="text-sm font-medium text-foreground">
                    {formatPercentage(holding.holdingChange)}
                  </div>
                </div>
                
                {/* 持倉比例 */}
                <div className="text-center ml-1">
                  <div className="text-sm font-medium text-foreground">{holding.portfolioWeight}%</div>
                </div>
                
                {/* 股價 + 漲跌幅 */}
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{formatPrice(holding.price)}</div>
                  <div className={`text-xs ${
                    holding.changePercent >= 0 ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {holding.changePercent >= 0 ? '+' : ''}{holding.changePercent.toFixed(2)}%
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : selectedInstitution ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground">此機構無公開持股資料</p>
        </div>
      ) : null}
    </div>
  );

}