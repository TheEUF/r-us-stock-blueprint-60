import { useState } from "react";
import { useNavigate } from 'react-router-dom';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Bell, Star, MoreHorizontal, TrendingUp, TrendingDown } from "lucide-react";
import { WatchlistStock } from "@/data/watchlistData";
import { useNavigation } from "@/contexts/NavigationContext";
import { useColorMode } from "@/contexts/ColorModeContext";
import { getStockLogoUrl, getFmpLogoUrl } from "@/utils/logoUtils";

interface WatchlistTableProps {
  stocks: WatchlistStock[];
  isEditMode: boolean;
  selectedStocks: string[];
  onSelectionChange: (selected: string[]) => void;
  sortBy: string;
}

export function WatchlistTable({ 
  stocks, 
  isEditMode, 
  selectedStocks, 
  onSelectionChange,
  sortBy 
}: WatchlistTableProps) {
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);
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

  const handleRowClick = (symbol: string, e: React.MouseEvent) => {
    // Don't navigate if clicking on checkbox or action buttons
    if ((e.target as HTMLElement).closest('input') || 
        (e.target as HTMLElement).closest('button') ||
        (e.target as HTMLElement).closest('.dropdown')) {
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

  const MiniChart = ({ data }: { data: number[] }) => (
    <svg width="60" height="20" className="inline-block">
      {data.map((value, index) => {
        const x = (index / (data.length - 1)) * 56 + 2;
        const y = 18 - ((value - Math.min(...data)) / (Math.max(...data) - Math.min(...data))) * 16;
        return (
          <circle
            key={index}
            cx={x}
            cy={y}
            r="1"
            fill="currentColor"
            opacity={0.6}
          />
        );
      })}
    </svg>
  );

  return (
    <div className="rounded-lg border border-border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="hover:bg-transparent">
            {isEditMode && (
              <TableHead className="w-12">
                <Checkbox
                  checked={selectedStocks.length === stocks.length && stocks.length > 0}
                  onCheckedChange={(checked) => {
                    onSelectionChange(checked ? stocks.map(s => s.symbol) : []);
                  }}
                />
              </TableHead>
            )}
            <TableHead className="text-left">代號/名稱</TableHead>
            <TableHead className="text-right">現價</TableHead>
            <TableHead className="text-right">漲跌幅</TableHead>
            <TableHead className="text-right">漲跌額</TableHead>
            <TableHead className="text-right">成交量</TableHead>
            <TableHead className="text-right">市值</TableHead>
            <TableHead className="text-right">52W距離</TableHead>
            <TableHead className="text-center">走勢</TableHead>
            <TableHead className="text-center">操作</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedStocks.map((stock) => (
            <TableRow
              key={stock.symbol}
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onMouseEnter={() => setHoveredRow(stock.symbol)}
              onMouseLeave={() => setHoveredRow(null)}
              onClick={(e) => handleRowClick(stock.symbol, e)}
            >
              {isEditMode && (
                <TableCell>
                  <Checkbox
                    checked={selectedStocks.includes(stock.symbol)}
                    onCheckedChange={() => handleSelectStock(stock.symbol)}
                  />
                </TableCell>
              )}
              
              <TableCell className="font-medium">
                <div className="flex items-center gap-3">
                  {/* Logo - 優先使用本地圖片，失敗時使用 FMP API */}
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
                  {/* 股票代號和名稱 */}
                  <div className="flex flex-col">
                    <div className="font-semibold text-foreground">{stock.symbol}</div>
                    <div className="text-sm text-muted-foreground">{stock.name}</div>
                    {stock.tags && (
                      <div className="flex gap-1 mt-1">
                        {stock.tags.map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </TableCell>
              
              <TableCell className="text-right font-mono">
                <div className="font-semibold">${stock.price.toFixed(2)}</div>
                {stock.prePost && (
                  <div className="text-xs text-muted-foreground">
                    盤前: ${stock.prePost.pre.toFixed(2)}
                  </div>
                )}
              </TableCell>
              
              <TableCell className="text-right">
                <div 
                  className="flex items-center justify-end gap-1"
                  style={{ 
                    color: getStockColor(stock.changePct >= 0)
                  }}
                >
                  {stock.changePct >= 0 ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                  <span className="font-medium">{stock.changePct >= 0 ? '+' : ''}{stock.changePct.toFixed(2)}%</span>
                </div>
              </TableCell>
              
              <TableCell 
                className="text-right font-mono"
                style={{ 
                  color: getStockColor(stock.change >= 0)
                }}
              >
                {stock.change >= 0 ? '+' : ''}${stock.change.toFixed(2)}
              </TableCell>
              
              <TableCell className="text-right font-mono text-sm">
                {formatNumber(stock.volume)}
              </TableCell>
              
              <TableCell className="text-right font-mono text-sm">
                ${formatNumber(stock.marketCap)}
              </TableCell>
              
              <TableCell className={`text-right ${stock.fiftyTwoWeekFromHighPct >= -10 ? 'text-success' : stock.fiftyTwoWeekFromHighPct <= -20 ? 'text-destructive' : 'text-foreground'}`}>
                {stock.fiftyTwoWeekFromHighPct.toFixed(1)}%
              </TableCell>
              
              <TableCell className="text-center">
                <div className="text-muted-foreground">
                  <MiniChart data={stock.spark} />
                </div>
              </TableCell>
              
              <TableCell className="text-center">
                <div className="flex items-center justify-center gap-1">
                  {(hoveredRow === stock.symbol || isEditMode) && (
                    <>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Star className="h-4 w-4" />
                      </Button>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <Bell className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                  
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>加入分組</DropdownMenuItem>
                      <DropdownMenuItem>設定提醒</DropdownMenuItem>
                      <DropdownMenuItem className="text-destructive">
                        移除
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}