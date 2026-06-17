import React from 'react';
import { useStockNews } from '../hooks/useStockNews';
import { ExternalLink, Calendar, Building2 } from 'lucide-react';

interface StockNewsContentProps {
  symbol: string;
}

/**
 * 股票新聞內容組件
 * 顯示特定股票相關的新聞列表
 */
export default function StockNewsContent({ symbol }: StockNewsContentProps) {
  const { data: news, isLoading, error } = useStockNews(symbol, 20, 0);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-blue-600 border-r-transparent"></div>
          <p className="mt-4 text-gray-600">載入新聞中...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center text-red-600">
          <p className="text-lg font-semibold">載入新聞失敗</p>
          <p className="mt-2 text-sm">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!news || news.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center text-gray-500">
          <p className="text-lg font-semibold">暫無新聞</p>
          <p className="mt-2 text-sm">目前沒有關於 {symbol} 的新聞</p>
        </div>
      </div>
    );
  }

  /**
   * 格式化日期
   */
  const formatDate = (dateString: string): string => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInMs = now.getTime() - date.getTime();
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInHours / 24);

      if (diffInHours < 1) {
        return '剛剛';
      } else if (diffInHours < 24) {
        return `${diffInHours} 小時前`;
      } else if (diffInDays < 7) {
        return `${diffInDays} 天前`;
      } else {
        return date.toLocaleDateString('zh-TW', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        });
      }
    } catch {
      return dateString;
    }
  };

  return (
    <div className="space-y-4 pb-6">
      {/* 桌面版 */}
      <div className="hidden md:block">
        {news.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-gray-200 py-4 transition-colors hover:bg-gray-50"
          >
            <div className="flex gap-4">
              {/* 新聞圖片 */}
              {item.image && (
                <div className="flex-shrink-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-24 w-36 rounded object-cover"
                    onError={(e) => {
                      // 圖片載入失敗時隱藏
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                </div>
              )}

              {/* 新聞內容 */}
              <div className="flex-1 min-w-0">
                {/* 標題 */}
                <h3 className="text-lg font-semibold text-gray-900 line-clamp-2 mb-2">
                  {item.title}
                </h3>

                {/* 摘要 */}
                <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                  {item.text}
                </p>

                {/* 元資訊 */}
                <div className="flex items-center gap-4 text-xs text-gray-500">
                  {/* 發布者 */}
                  <div className="flex items-center gap-1">
                    <Building2 className="h-3.5 w-3.5" />
                    <span>{item.publisher}</span>
                  </div>

                  {/* 發布時間 */}
                  <div className="flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{formatDate(item.publishedDate)}</span>
                  </div>

                  {/* 來源網站 */}
                  <div className="flex items-center gap-1">
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>{item.site}</span>
                  </div>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>

      {/* 手機版 */}
      <div className="block md:hidden">
        {news.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="block border-b border-gray-200 py-4 transition-colors active:bg-gray-50"
          >
            {/* 標題 */}
            <h3 className="text-base font-semibold text-gray-900 line-clamp-2 mb-2">
              {item.title}
            </h3>

            {/* 新聞圖片 */}
            {item.image && (
              <div className="mb-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 rounded object-cover"
                  onError={(e) => {
                    // 圖片載入失敗時隱藏
                    e.currentTarget.style.display = 'none';
                  }}
                />
              </div>
            )}

            {/* 摘要 */}
            <p className="text-sm text-gray-600 line-clamp-3 mb-3">
              {item.text}
            </p>

            {/* 元資訊 */}
            <div className="flex items-center gap-3 text-xs text-gray-500">
              {/* 發布者 */}
              <div className="flex items-center gap-1">
                <Building2 className="h-3.5 w-3.5" />
                <span>{item.publisher}</span>
              </div>

              {/* 發布時間 */}
              <div className="flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" />
                <span>{formatDate(item.publishedDate)}</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

