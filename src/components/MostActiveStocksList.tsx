/**
 * 交易熱門股票列表元件
 * 顯示成交量最高的股票
 */

import { useMostActiveStocks } from '@/hooks/useMostActiveStocks';
import { StockListItem } from './StockListItem';
import { Loader2, AlertCircle } from 'lucide-react';
import { Alert, AlertDescription } from './ui/alert';

interface MostActiveStocksListProps {
  onStockClick?: (symbol: string) => void;
}

export function MostActiveStocksList({ onStockClick }: MostActiveStocksListProps) {
  const { data: stocks, isLoading, error } = useMostActiveStocks(10);

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
        <span className="ml-2 text-sm text-gray-500">載入交易熱門股票...</span>
      </div>
    );
  }

  // 錯誤狀態
  if (error) {
    return (
      <Alert variant="destructive" className="my-4">
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          無法載入交易熱門股票資料,請稍後再試。
        </AlertDescription>
      </Alert>
    );
  }

  // 無資料狀態
  if (!stocks || stocks.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-sm">目前沒有交易熱門股票資料</p>
      </div>
    );
  }

  // 正常顯示
  return (
    <div className="space-y-1">
      {stocks.map((stock) => (
        <StockListItem
          key={stock.symbol}
          symbol={stock.symbol}
          name={stock.name}
          price={stock.price}
          change={stock.change}
          changePercent={stock.changePercent}
          volume={stock.volume} // 成交量
          turnover={stock.turnoverRate} // 換手率（如果有）
          logo={stock.logo}
          onStockClick={onStockClick}
        />
      ))}
    </div>
  );
}

