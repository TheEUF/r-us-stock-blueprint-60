import { useState, useEffect } from "react";
import { getStockQuote } from "@/services/stockQuoteService";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { getFiveForcesStocks } from "@/data/fiveForcesData";
import { FiveForcesRadarChart } from "@/components/FiveForcesRadarChart";
import { useNavigation } from "@/contexts/NavigationContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

type FilterType = "strong" | "weak" | "custom";
type StrengthType = "strong" | "weak";

interface CustomFilter {
  industry: string;
  marketCapMin: number | null;
  marketCapMax: number | null;
  strength: StrengthType;
}

export function FiveForcesStockList() {
  const { savePageState } = useNavigation();
  const [selectedFilter, setSelectedFilter] = useState<FilterType>("strong");
  const [isCustomModalOpen, setIsCustomModalOpen] = useState(false);
  const [customFilter, setCustomFilter] = useState<CustomFilter>({
    industry: "all",
    marketCapMin: null,
    marketCapMax: null,
    strength: "strong"
  });
  const [sortField, setSortField] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  
  const handleStockClick = (symbol: string) => {
    savePageState('/strategies', {
      selectedStrategy: 'fiveforce',
      selectedFilter,
      customFilter,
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

  const handleCustomFilterApply = () => {
    setSelectedFilter("custom");
    setIsCustomModalOpen(false);
  };

  const rawStocks = getFiveForcesStocks(selectedFilter, customFilter);
  const [realtimeQuotes, setRealtimeQuotes] = useState<Record<string, { price: number; change: number; changePercent: number }>>({});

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
  }, [selectedFilter, customFilter]);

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
      case 'fiveForceScore':
        aValue = a.fiveForceScore;
        bValue = b.fiveForceScore;
        break;
      case 'change':
        aValue = a.change;
        bValue = b.change;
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

  const CustomFilterContent = () => (
    <div className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="industry">產業</Label>
        <Select value={customFilter.industry} onValueChange={(value) => setCustomFilter(prev => ({ ...prev, industry: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="選擇產業" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部</SelectItem>
            <SelectItem value="technology">科技</SelectItem>
            <SelectItem value="finance">金融</SelectItem>
            <SelectItem value="healthcare">醫療</SelectItem>
            <SelectItem value="energy">能源</SelectItem>
            <SelectItem value="consumer">消費</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="marketCapMin">市值範圍 (億美元)</Label>
        <div className="flex space-x-2">
          <Input
            id="marketCapMin"
            type="number"
            placeholder="最小值"
            value={customFilter.marketCapMin || ""}
            onChange={(e) => setCustomFilter(prev => ({ 
              ...prev, 
              marketCapMin: e.target.value ? Number(e.target.value) : null 
            }))}
          />
          <Input
            type="number"
            placeholder="最大值"
            value={customFilter.marketCapMax || ""}
            onChange={(e) => setCustomFilter(prev => ({ 
              ...prev, 
              marketCapMax: e.target.value ? Number(e.target.value) : null 
            }))}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="strength">強弱勢</Label>
        <Select value={customFilter.strength} onValueChange={(value: StrengthType) => setCustomFilter(prev => ({ ...prev, strength: value }))}>
          <SelectTrigger>
            <SelectValue placeholder="選擇強弱勢" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="strong">強勢</SelectItem>
            <SelectItem value="weak">弱勢</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={handleCustomFilterApply} className="w-full">
        套用篩選
      </Button>
    </div>
  );

  const renderDesktopTable = () => (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>股票代碼</TableHead>
            <TableHead>公司名稱</TableHead>
            <TableHead>股價</TableHead>
            <TableHead>漲跌幅</TableHead>
            <TableHead>五力分數</TableHead>
            <TableHead>五角圖</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {stocks.map((stock) => (
            <TableRow key={stock.symbol} className="cursor-pointer hover:bg-muted/50 h-12" onClick={() => handleStockClick(stock.symbol)}>
              <TableCell className="font-bold text-lg">{stock.symbol}</TableCell>
              <TableCell className="text-muted-foreground">{stock.name}</TableCell>
              <TableCell className="font-bold">${stock.price.toFixed(2)}</TableCell>
              <TableCell>
                <Badge 
                  variant="outline"
                  className={`${
                    stock.change >= 0 
                      ? "text-[#22C55E] border-[#22C55E]" 
                      : "text-[#DC2626] border-[#DC2626]"
                  }`}
                >
                  {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
                </Badge>
              </TableCell>
              <TableCell>
                <span className="inline-block px-3 py-1 rounded-full text-sm font-bold bg-blue-100 text-blue-800">
                  {stock.fiveForceScore}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex justify-center">
                  <FiveForcesRadarChart fiveForces={stock.fiveForces} size={70} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );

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

  const renderMobileList = () => (
    <div className="bg-white border border-gray-200 border-t-0 rounded-b-lg overflow-hidden">
      {stocks.map((stock, index) => (
        <div 
          key={stock.symbol} 
          className={`flex items-center py-0.5 px-2 cursor-pointer hover:bg-gray-50 transition-colors ${
            index !== stocks.length - 1 ? 'border-b border-gray-200' : ''
          }`}
          onClick={() => handleStockClick(stock.symbol)}
        >
          {/* Logo + Stock Info */}
          <div className="flex-1 min-w-0 flex items-center">
            <div className="w-8 h-8 flex-shrink-0 mr-3 bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
              {renderCompanyLogo(stock.symbol)}
            </div>
            <div className="min-w-0">
              <div className="text-sm font-bold text-gray-900">{stock.symbol}</div>
              <div className="text-xs text-gray-500 truncate">{stock.name}</div>
            </div>
          </div>
          
          {/* Price Info */}
          <div className="text-center mr-4 w-16">
            <div className="text-sm font-bold text-gray-900">${stock.price.toFixed(2)}</div>
            <div className={`text-xs ${
              stock.change >= 0 ? 'text-green-600' : 'text-red-600'
            }`}>
              {stock.change >= 0 ? '+' : ''}{stock.change.toFixed(2)}%
            </div>
          </div>
          
          {/* 五力分數 */}
          <div className="text-center mr-4 w-16">
            <span className="inline-block px-2 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
              {stock.fiveForceScore}
            </span>
          </div>
          
          {/* 五角圖 */}
          <div className="text-center mr-4 w-16 flex justify-center">
            <FiveForcesRadarChart fiveForces={stock.fiveForces} size={70} />
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <div className="space-y-1">
      {/* Filter Buttons */}
      <div className="flex space-x-2">
        <Badge
          variant={selectedFilter === "strong" ? "default" : "outline"}
          className={`cursor-pointer transition-colors ${
            selectedFilter === "strong"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-primary/10"
          }`}
          onClick={() => setSelectedFilter("strong")}
        >
          強勢
        </Badge>
        <Badge
          variant={selectedFilter === "weak" ? "default" : "outline"}
          className={`cursor-pointer transition-colors ${
            selectedFilter === "weak"
              ? "bg-primary text-primary-foreground"
              : "hover:bg-primary/10"
          }`}
          onClick={() => setSelectedFilter("weak")}
        >
          弱勢
        </Badge>
        
        {/* Custom Filter Trigger */}
        {isMobile ? (
          <Sheet open={isCustomModalOpen} onOpenChange={setIsCustomModalOpen}>
            <SheetTrigger asChild>
              <Badge
                variant={selectedFilter === "custom" ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  selectedFilter === "custom"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-primary/10"
                }`}
              >
                自訂
              </Badge>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[80vh]">
              <SheetHeader>
                <SheetTitle>自訂篩選條件</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <CustomFilterContent />
              </div>
            </SheetContent>
          </Sheet>
        ) : (
          <Dialog open={isCustomModalOpen} onOpenChange={setIsCustomModalOpen}>
            <DialogTrigger asChild>
              <Badge
                variant={selectedFilter === "custom" ? "default" : "outline"}
                className={`cursor-pointer transition-colors ${
                  selectedFilter === "custom"
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-primary/10"
                }`}
              >
                自訂
              </Badge>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>自訂篩選條件</DialogTitle>
              </DialogHeader>
              <CustomFilterContent />
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div>
        {/* 標題行 */}
      <div className="bg-gray-50 border border-gray-200 rounded-t-lg px-4 py-0.5">
        <div className="flex items-center">
          <div className="flex-1 min-w-0">
            <div className="text-xs text-gray-500"></div>
          </div>
          <div className="text-center mr-4 w-16 cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('price')}>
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
          <div className="text-center mr-4 w-16 cursor-pointer hover:bg-gray-100 rounded px-1 py-0.5" onClick={() => handleSort('fiveForceScore')}>
            <div className={`text-xs flex items-center justify-center whitespace-nowrap ${
              sortField === 'fiveForceScore' ? 'text-orange-500' : 'text-gray-500'
            }`}>
              五力分數
              <div className="ml-1 flex flex-col -space-y-1">
                <span className="text-[10px] leading-none">△</span>
                <span className="text-[10px] leading-none">▽</span>
              </div>
            </div>
          </div>
          <div className="text-center mr-4 w-16">
            <div className="text-xs text-gray-500">五角圖</div>
          </div>
        </div>
      </div>

        {/* Stock List */}
        {isMobile ? renderMobileList() : renderDesktopTable()}
      </div>
    </div>
  );
}