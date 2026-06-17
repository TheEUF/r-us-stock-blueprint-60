import React, { useState, useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Loader2, ExternalLink, RefreshCw, Search, X } from "lucide-react";
import { format } from "date-fns";
import { zhTW } from "date-fns/locale";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";
import { useGeneralNews } from "@/hooks/useGeneralNews";
import type { StockNews } from "@/services/newsService";
import { AnnouncementsContent } from "@/components/AnnouncementsContent";
import { EarningsCallsContent } from "@/components/EarningsCallsContent";

export function NewsContent() {
  const [activeTab, setActiveTab] = useState("news");
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  // 使用真實 API 獲取新聞
  const { data: newsData, isLoading: newsLoading, error: newsError, refetch: refetchNews } = useGeneralNews(50, 0);

  // 過濾新聞
  const filteredNews = useMemo(() => {
    if (!newsData) return [];
    if (!searchQuery.trim()) return newsData;

    const query = searchQuery.toLowerCase();
    return newsData.filter(news => {
      const titleMatch = news.title.toLowerCase().includes(query);
      const symbolMatch = news.symbol?.toLowerCase().includes(query);
      const publisherMatch = (news.publisher || news.site)?.toLowerCase().includes(query);
      return titleMatch || symbolMatch || publisherMatch;
    });
  }, [newsData, searchQuery]);

  // 格式化日期時間
  const formatDateTime = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const today = new Date();
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);

      // 判斷是否為今天
      if (date.toDateString() === today.toDateString()) {
        return format(date, 'HH:mm', { locale: zhTW });
      }
      // 判斷是否為昨天
      else if (date.toDateString() === yesterday.toDateString()) {
        return `昨天 ${format(date, 'HH:mm', { locale: zhTW })}`;
      }
      // 其他日期
      else {
        return format(date, 'MM/dd HH:mm', { locale: zhTW });
      }
    } catch (error) {
      return dateString;
    }
  };

  // 提取股票代碼（從 symbol 欄位或文本中）
  const extractTickers = (news: StockNews): string[] => {
    const tickers: string[] = [];
    
    // 如果有 symbol 欄位
    if (news.symbol) {
      tickers.push(news.symbol);
    }
    
    return tickers;
  };

  // 處理股票代碼點擊
  const handleTickerClick = (ticker: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/stock/${ticker}`);
  };

  // 處理新聞點擊
  const handleNewsClick = (news: StockNews) => {
    if (news.url) {
      window.open(news.url, '_blank');
    }
  };

  // 處理重新整理
  const handleRefresh = () => {
    refetchNews();
  };

  // 清除搜尋
  const handleClearSearch = () => {
    setSearchQuery("");
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">資訊大盤</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefresh}
            disabled={newsLoading}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${newsLoading ? 'animate-spin' : ''}`} />
            重新整理
          </Button>
        </div>
        
        {/* 搜尋欄 */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="搜尋新聞標題、股票代碼或來源..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 pr-10"
          />
          {searchQuery && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-1 top-1/2 transform -translate-y-1/2 h-7 w-7 p-0"
              onClick={handleClearSearch}
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="news">新聞</TabsTrigger>
          <TabsTrigger value="announcements">公司公告</TabsTrigger>
          <TabsTrigger value="earnings">法說會逐字稿</TabsTrigger>
        </TabsList>

        {/* 新聞分頁 */}
        <TabsContent value="news" className="space-y-4 mt-4">
          {newsLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
              <span className="ml-2 text-muted-foreground">載入中...</span>
            </div>
          )}

          {newsError && (
            <div className="text-center py-12">
              <p className="text-destructive mb-4">載入新聞時發生錯誤</p>
              <Button variant="outline" onClick={handleRefresh}>
                重試
              </Button>
            </div>
          )}

          {!newsLoading && !newsError && filteredNews && filteredNews.length === 0 && !searchQuery && (
            <div className="text-center py-12 text-muted-foreground">
              目前沒有新聞
            </div>
          )}

          {!newsLoading && !newsError && filteredNews && filteredNews.length === 0 && searchQuery && (
            <div className="text-center py-12 text-muted-foreground">
              找不到符合「{searchQuery}」的新聞
            </div>
          )}

          {!newsLoading && !newsError && filteredNews && filteredNews.length > 0 && (
            <div className="relative">
              {isMobile ? (
                // 移動版佈局 - 垂直時間軸
                <div className="space-y-6">
                  {filteredNews.map((news, index) => {
                    const tickers = extractTickers(news);
                    return (
                      <div key={index} className="flex gap-4">
                        <div className="flex flex-col items-center">
                          <div className="flex items-center justify-center w-3 h-3 bg-primary rounded-full mt-2">
                            <div className="w-1.5 h-1.5 bg-background rounded-full" />
                          </div>
                          {index < filteredNews.length - 1 && (
                            <div className="w-px h-16 bg-border mt-2" />
                          )}
                        </div>
                        <div 
                          className="flex-1 cursor-pointer group"
                          onClick={() => handleNewsClick(news)}
                        >
                          <div className="bg-card rounded-lg p-4 shadow-sm group-hover:shadow-md transition-shadow">
                            <div className="flex items-center justify-between text-sm text-muted-foreground mb-2">
                              <span className="font-medium">{formatDateTime(news.publishedDate)}</span>
                              <Badge variant="secondary" className="text-xs">
                                {news.site || news.publisher}
                              </Badge>
                            </div>
                            <h3 className="font-semibold text-foreground line-clamp-2 leading-tight mb-3">
                              {news.title}
                            </h3>
                            {tickers.length > 0 && (
                              <div className="flex flex-wrap gap-1">
                                {tickers.map((ticker) => (
                                  <Badge
                                    key={ticker}
                                    variant="outline"
                                    className="text-xs border-primary text-primary cursor-pointer hover:bg-primary/10"
                                    onClick={(e) => handleTickerClick(ticker, e)}
                                  >
                                    {ticker}
                                  </Badge>
                                ))}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                // 桌面版佈局 - 時間軸樣式
                <div className="space-y-6">
                  {/* 時間軸線 */}
                  <div className="absolute left-[60px] top-0 bottom-0 w-px bg-border" />
                  
                  {filteredNews.map((news, index) => {
                    const tickers = extractTickers(news);
                    return (
                      <div key={index} className="relative flex items-start gap-6">
                        <div className="flex flex-col items-center relative z-10">
                          <div className="text-sm font-medium text-muted-foreground min-w-[50px] text-right">
                            {formatDateTime(news.publishedDate)}
                          </div>
                          <div className="flex items-center justify-center w-4 h-4 bg-primary rounded-full mt-1">
                            <div className="w-2 h-2 bg-background rounded-full" />
                          </div>
                        </div>
                        <div 
                          className="flex-1 cursor-pointer group max-w-4xl"
                          onClick={() => handleNewsClick(news)}
                        >
                          <Card className="group-hover:shadow-md transition-shadow border-l-4 border-l-primary/20 group-hover:border-l-primary/40">
                            <CardContent className="p-4">
                              <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                  <Badge variant="secondary" className="text-xs">
                                    {news.site || news.publisher}
                                  </Badge>
                                  <ExternalLink className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                                <h3 className="font-semibold text-foreground line-clamp-2 text-lg leading-tight">
                                  {news.title}
                                </h3>
                                {news.text && (
                                  <p className="text-sm text-muted-foreground line-clamp-2">
                                    {news.text}
                                  </p>
                                )}
                                {tickers.length > 0 && (
                                  <div className="flex items-center gap-2 flex-wrap">
                                    {tickers.map((ticker) => (
                                      <Badge
                                        key={ticker}
                                        variant="outline"
                                        className="text-xs border-primary text-primary cursor-pointer hover:bg-primary/10"
                                        onClick={(e) => handleTickerClick(ticker, e)}
                                      >
                                        {ticker}
                                      </Badge>
                                    ))}
                                  </div>
                                )}
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </TabsContent>

        {/* 公司公告分頁 */}
        <TabsContent value="announcements" className="space-y-4 mt-4">
          <AnnouncementsContent />
        </TabsContent>

        {/* 法說會逐字稿分頁 */}
        <TabsContent value="earnings" className="space-y-4 mt-4">
          <EarningsCallsContent />
        </TabsContent>
      </Tabs>
    </div>
  );
}
