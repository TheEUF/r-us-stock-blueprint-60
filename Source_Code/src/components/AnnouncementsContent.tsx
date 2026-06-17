import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, ChevronRight, ChevronDown, ExternalLink } from "lucide-react";
import { format } from "date-fns";
import { zhTW } from "date-fns/locale";
import { useNavigate } from "react-router-dom";
import { usePressReleases } from "@/hooks/usePressReleases";
import type { PressRelease } from "@/services/newsService";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

// 熱門股票列表（用於獲取公司公告）
const POPULAR_STOCKS = ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA', 'JPM'];

// 公告類型定義
type AnnouncementType = '熱點' | '財報公告' | '股票分割' | '其他';

// 分類公告的函數
const categorizeAnnouncement = (announcement: PressRelease): AnnouncementType => {
  const title = announcement.title.toLowerCase();
  const text = announcement.text.toLowerCase();
  
  // 財報相關關鍵字
  if (title.includes('earnings') || title.includes('financial results') || 
      title.includes('quarterly') || title.includes('annual report') ||
      text.includes('earnings') || text.includes('financial results')) {
    return '財報公告';
  }
  
  // 股票分割相關關鍵字
  if (title.includes('stock split') || title.includes('share split') ||
      text.includes('stock split') || text.includes('share split')) {
    return '股票分割';
  }
  
  // 熱點新聞（包含重大事件、併購、產品發布等）
  if (title.includes('acquisition') || title.includes('merger') || 
      title.includes('launch') || title.includes('partnership') ||
      title.includes('announces') || title.includes('unveils')) {
    return '熱點';
  }
  
  return '其他';
};

interface AnnouncementItemProps {
  announcement: PressRelease;
  onClick: () => void;
}

function AnnouncementItem({ announcement, onClick }: AnnouncementItemProps) {
  const navigate = useNavigate();
  
  const handleStockClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/stock/${announcement.symbol}`);
  };
  
  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'yyyy/MM/dd', { locale: zhTW });
    } catch {
      return dateString;
    }
  };
  
  return (
    <div 
      className="flex items-center justify-between p-3 hover:bg-accent/50 rounded-lg cursor-pointer transition-colors group"
      onClick={onClick}
    >
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <Badge 
            variant="outline" 
            className="border-primary text-primary cursor-pointer hover:bg-primary/10"
            onClick={handleStockClick}
          >
            {announcement.symbol}
          </Badge>
          <span className="text-sm text-muted-foreground">
            {formatDate(announcement.date)}
          </span>
        </div>
        <h4 className="font-medium text-sm line-clamp-2 group-hover:text-primary transition-colors">
          {announcement.title}
        </h4>
      </div>
      <ExternalLink className="h-4 w-4 text-muted-foreground ml-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}

interface AnnouncementCategoryProps {
  type: AnnouncementType;
  announcements: PressRelease[];
  isExpanded: boolean;
  onToggle: () => void;
  onItemClick: (announcement: PressRelease) => void;
}

function AnnouncementCategory({ type, announcements, isExpanded, onToggle, onItemClick }: AnnouncementCategoryProps) {
  const getTypeColor = (type: AnnouncementType): string => {
    switch (type) {
      case '熱點':
        return 'text-red-500 border-red-500';
      case '財報公告':
        return 'text-blue-500 border-blue-500';
      case '股票分割':
        return 'text-purple-500 border-purple-500';
      default:
        return 'text-gray-500 border-gray-500';
    }
  };
  
  return (
    <Card>
      <CardHeader 
        className="cursor-pointer hover:bg-accent/50 transition-colors"
        onClick={onToggle}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <CardTitle className="text-lg">{type}</CardTitle>
            <Badge variant="outline" className={getTypeColor(type)}>
              {announcements.length}
            </Badge>
          </div>
          {isExpanded ? (
            <ChevronDown className="h-5 w-5 text-muted-foreground" />
          ) : (
            <ChevronRight className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
      </CardHeader>
      {isExpanded && (
        <CardContent className="pt-0">
          <div className="space-y-1">
            {announcements.map((announcement, index) => (
              <AnnouncementItem
                key={`${announcement.symbol}-${index}`}
                announcement={announcement}
                onClick={() => onItemClick(announcement)}
              />
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
}

interface AnnouncementDetailDialogProps {
  announcement: PressRelease | null;
  isOpen: boolean;
  onClose: () => void;
}

function AnnouncementDetailDialog({ announcement, isOpen, onClose }: AnnouncementDetailDialogProps) {
  if (!announcement) return null;

  const formatDate = (dateString: string) => {
    try {
      return format(new Date(dateString), 'yyyy/MM/dd HH:mm', { locale: zhTW });
    } catch {
      return dateString;
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="outline" className="border-primary text-primary">
              {announcement.symbol}
            </Badge>
            <span className="text-sm text-muted-foreground">
              {formatDate(announcement.date)}
            </span>
          </div>
          <DialogTitle className="text-xl leading-relaxed">
            {announcement.title}
          </DialogTitle>
        </DialogHeader>
        
        <div className="mt-4 space-y-4">
          <div className="prose prose-sm max-w-none dark:prose-invert">
            {announcement.text ? (
              <p className="whitespace-pre-wrap text-base leading-relaxed">
                {announcement.text}
              </p>
            ) : (
              <p className="text-muted-foreground italic">
                此公告沒有詳細內容。
              </p>
            )}
          </div>
        </div>

        <DialogFooter className="mt-6">
          <Button onClick={onClose}>關閉</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AnnouncementsContent() {
  const [expandedCategories, setExpandedCategories] = useState<Set<AnnouncementType>>(
    new Set(['熱點', '財報公告', '股票分割'])
  );
  const [selectedAnnouncement, setSelectedAnnouncement] = useState<PressRelease | null>(null);
  
  // 獲取多個股票的公司公告
  const announcementQueries = POPULAR_STOCKS.map(symbol => 
    // eslint-disable-next-line react-hooks/rules-of-hooks
    usePressReleases(symbol, 5, 0)
  );
  
  // 合併所有公告
  const allAnnouncements = useMemo(() => {
    const announcements: PressRelease[] = [];
    announcementQueries.forEach(query => {
      if (query.data) {
        announcements.push(...query.data);
      }
    });
    return announcements;
  }, [announcementQueries]);
  
  // 按類別分組
  const categorizedAnnouncements = useMemo(() => {
    const categories: Record<AnnouncementType, PressRelease[]> = {
      '熱點': [],
      '財報公告': [],
      '股票分割': [],
      '其他': []
    };
    
    allAnnouncements.forEach(announcement => {
      const category = categorizeAnnouncement(announcement);
      categories[category].push(announcement);
    });
    
    // 按日期排序（最新的在前）
    Object.keys(categories).forEach(key => {
      const categoryKey = key as AnnouncementType;
      categories[categoryKey].sort((a, b) => 
        new Date(b.date).getTime() - new Date(a.date).getTime()
      );
    });
    
    return categories;
  }, [allAnnouncements]);
  
  const isLoading = announcementQueries.some(query => query.isLoading);
  const hasError = announcementQueries.some(query => query.error);
  
  const handleToggleCategory = (type: AnnouncementType) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(type)) {
      newExpanded.delete(type);
    } else {
      newExpanded.add(type);
    }
    setExpandedCategories(newExpanded);
  };
  
  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
        <span className="ml-2 text-muted-foreground">載入中...</span>
      </div>
    );
  }
  
  if (hasError) {
    return (
      <div className="text-center py-12">
        <p className="text-destructive mb-4">載入公司公告時發生錯誤</p>
        <Button variant="outline" onClick={() => window.location.reload()}>
          重試
        </Button>
      </div>
    );
  }
  
  if (allAnnouncements.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        目前沒有公司公告
      </div>
    );
  }
  
  return (
    <div className="space-y-4">
      {(['熱點', '財報公告', '股票分割', '其他'] as AnnouncementType[]).map(type => {
        const announcements = categorizedAnnouncements[type];
        if (announcements.length === 0) return null;
        
        return (
          <AnnouncementCategory
            key={type}
            type={type}
            announcements={announcements}
            isExpanded={expandedCategories.has(type)}
            onToggle={() => handleToggleCategory(type)}
            onItemClick={setSelectedAnnouncement}
          />
        );
      })}

      <AnnouncementDetailDialog 
        announcement={selectedAnnouncement}
        isOpen={!!selectedAnnouncement}
        onClose={() => setSelectedAnnouncement(null)}
      />
    </div>
  );
}
