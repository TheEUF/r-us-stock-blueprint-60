import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search as SearchIcon, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useStockSearch, usePopularSearches } from '@/hooks/useStockSearch';
import { SearchResult } from '@/services/searchService';

export default function Search() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  // 使用 debounce 避免過度頻繁的 API 請求
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300); // 300ms debounce

    return () => clearTimeout(timer);
  }, [searchQuery]);

  // 使用自訂 Hook 獲取搜尋結果
  const { data: searchResults, isLoading: isSearching } = useStockSearch(
    debouncedQuery,
    debouncedQuery.trim().length > 0
  );

  // 使用自訂 Hook 獲取熱門搜尋
  const { data: popularSearches } = usePopularSearches();

  const handleStockClick = (symbol: string) => {
    navigate(`/stock/${symbol}`);
  };

  // 渲染搜尋結果項目
  const renderSearchResultItem = (stock: SearchResult) => (
    <div
      key={stock.symbol}
      onClick={() => handleStockClick(stock.symbol)}
      className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer transition-colors border border-gray-100"
    >
      <div className="flex-1">
        <div className="font-semibold text-gray-900 text-sm">{stock.symbol}</div>
        <div className="text-xs text-gray-500 mt-0.5">{stock.name}</div>
        <div className="text-xs text-gray-400 mt-0.5">
          {stock.exchange} · {stock.currency}
        </div>
      </div>
      <SearchIcon className="h-4 w-4 text-gray-400" />
    </div>
  );

  return (
    <div className="flex flex-col h-screen w-screen fixed inset-0 bg-background">
      {/* Header */}
      <div className="h-[50px] border-b border-gray-200 bg-white flex items-center px-3 gap-3 flex-shrink-0">
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={() => navigate(-1)}
          className="text-gray-600 hover:bg-gray-100 flex-shrink-0"
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        
        <div className="flex-1 relative">
          <SearchIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="搜尋股票代碼或關鍵字"
            className="pl-9 h-9 text-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            autoFocus
          />
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto bg-white">
        {searchQuery.trim() ? (
          <div className="p-4">
            {/* 搜尋中狀態 */}
            {isSearching ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-gray-400" />
                <span className="ml-2 text-sm text-gray-500">搜尋中...</span>
              </div>
            ) : searchResults && searchResults.length > 0 ? (
              /* 顯示搜尋結果 */
              <>
                <h3 className="text-sm font-semibold text-gray-900 mb-3">
                  搜尋結果 ({searchResults.length})
                </h3>
                <div className="space-y-2">
                  {searchResults.map(renderSearchResultItem)}
                </div>
              </>
            ) : (
              /* 無搜尋結果 */
              <div className="text-center py-8">
                <p className="text-gray-500 text-sm">找不到相關股票</p>
                <p className="text-gray-400 text-xs mt-1">
                  請嘗試使用股票代號或公司名稱搜尋
                </p>
              </div>
            )}
          </div>
        ) : (
          /* 顯示熱門搜尋 */
          <div className="p-4">
            <h3 className="text-sm font-semibold text-gray-900 mb-3">熱門搜尋</h3>
            <div className="space-y-2">
              {popularSearches?.map(renderSearchResultItem)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

