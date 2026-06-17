/**
 * 五力排行列表組件
 * 顯示五力綜合評分最高的 Top 10 股票
 */

import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Skeleton } from '@/components/ui/skeleton';
import { useFiveForceScores } from '@/hooks/useFiveForceScore';
import { useColorMode } from '@/contexts/ColorModeContext';
import { getFmpLogoUrl } from '@/utils/logoUtils';

/**
 * 熱門股票池（減少到 15 支以優化效能）
 */
const POPULAR_STOCKS = [
  'AAPL', 'MSFT', 'GOOGL', 'AMZN', 'NVDA', 'META', 'TSLA',
  'JPM', 'V', 'MA', 'NFLX', 'INTC', 'COST', 'ADBE', 'CRM'
];

interface FiveForceRankingsListProps {
  onStockClick?: (symbol: string) => void;
}

/**
 * 五力排行列表組件
 */
export const FiveForceRankingsList: React.FC<FiveForceRankingsListProps> = ({ onStockClick }) => {
  const navigate = useNavigate();
  const { getStockColorClass } = useColorMode();
  const { data: rankings, isLoading, error } = useFiveForceScores(POPULAR_STOCKS, 10);

  const handleStockClick = (symbol: string) => {
    if (onStockClick) {
      onStockClick(symbol);
    } else {
      navigate(`/stock/${symbol}`);
    }
  };

  // 載入中狀態
  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(10)].map((_, i) => (
          <div key={i} className="flex items-center gap-3 p-3">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex-1">
              <Skeleton className="h-4 w-24 mb-1" />
              <Skeleton className="h-3 w-32" />
            </div>
            <Skeleton className="h-8 w-16" />
            <Skeleton className="h-10 w-10 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  // 錯誤狀態
  if (error) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 text-sm">載入五力排行資料時發生錯誤</p>
        <p className="text-gray-500 text-xs mt-1">請稍後再試</p>
      </div>
    );
  }

  // 無資料狀態
  if (!rankings || rankings.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-sm">目前沒有五力排行資料</p>
      </div>
    );
  }

  // 正常顯示
  return (
    <div className="space-y-0">
      {rankings.map((stock) => (
        <div
          key={stock.symbol}
          className="flex items-center gap-3 p-3 hover:bg-accent cursor-pointer transition-colors border-b border-border/30 last:border-b-0"
          onClick={() => handleStockClick(stock.symbol)}
        >
          {/* Logo 圖片 */}
          <div className="h-10 w-10 rounded-full bg-gray-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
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
                    parent.innerHTML = `<span class="text-sm font-semibold text-primary">${stock.symbol.substring(0, 2)}</span>`;
                  }
                }
              }}
            />
          </div>

          {/* 股票信息 */}
          <div className="flex-1 min-w-0">
            <div className="font-semibold text-sm">{stock.symbol}</div>
            <div className="text-xs text-muted-foreground truncate">
              {stock.name}
            </div>
          </div>

          {/* 價格和漲跌 */}
          <div className="text-right">
            <div className="font-semibold text-sm">
              ${stock.price.toFixed(2)}
            </div>
            <div
              className={`text-xs ${
                getStockColorClass(stock.change >= 0)
              }`}
            >
              {stock.change >= 0 ? '+' : ''}
              {stock.change.toFixed(2)} ({stock.changePercent >= 0 ? '+' : ''}
              {stock.changePercent.toFixed(2)}%)
            </div>
          </div>

          {/* 五力評分 */}
          <div className="h-12 w-12 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
            <span className="text-white font-bold text-lg">
              {stock.totalScore}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
};

