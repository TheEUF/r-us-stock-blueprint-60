/**
 * 搜尋下拉選單元件
 * 在首頁搜尋框顯示即時搜尋結果
 */

import { useNavigate } from 'react-router-dom';
import { Loader2, Search } from 'lucide-react';
import { SearchResult } from '@/services/searchService';

interface SearchDropdownProps {
  results: SearchResult[];
  isLoading: boolean;
  query: string;
  onClose: () => void;
}

export function SearchDropdown({ results, isLoading, query, onClose }: SearchDropdownProps) {
  const navigate = useNavigate();

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
    onClose();
  };

  // 如果沒有查詢或正在載入且沒有結果,不顯示下拉選單
  if (!query.trim()) {
    return null;
  }

  return (
    <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-[400px] overflow-y-auto z-50">
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-5 w-5 animate-spin text-gray-400" />
          <span className="ml-2 text-sm text-gray-500">搜尋中...</span>
        </div>
      ) : results.length > 0 ? (
        <div className="py-2">
          <div className="px-3 py-1 text-xs text-gray-500 font-medium">
            搜尋結果 ({results.length})
          </div>
          {results.map((stock) => (
            <div
              key={stock.symbol}
              onClick={() => handleStockClick(stock.symbol)}
              className="flex items-center justify-between px-3 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors border-b border-gray-50 last:border-b-0"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900 text-sm">
                    {stock.symbol}
                  </span>
                  <span className="text-xs text-gray-400">
                    {stock.exchange}
                  </span>
                </div>
                <div className="text-xs text-gray-600 mt-0.5 truncate">
                  {stock.name}
                </div>
              </div>
              <Search className="h-4 w-4 text-gray-400 flex-shrink-0 ml-2" />
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm">找不到相關股票</p>
          <p className="text-gray-400 text-xs mt-1">
            請嘗試使用股票代號或公司名稱搜尋
          </p>
        </div>
      )}
    </div>
  );
}

