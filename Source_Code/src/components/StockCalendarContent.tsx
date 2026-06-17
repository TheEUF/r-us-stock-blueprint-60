import React, { useMemo } from 'react';
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockAnnouncementData, AnnouncementItem, getAnnouncementTypeLabel, getAnnouncementTypeColor } from "@/data/announcementData";
import { cn } from "@/lib/utils";

interface StockCalendarContentProps {
  symbol?: string;
}

export const StockCalendarContent: React.FC<StockCalendarContentProps> = ({ symbol = "AAPL" }) => {

  const filteredAnnouncements = useMemo(() => {
    const filtered = mockAnnouncementData.filter(announcement => 
      announcement.ticker === symbol
    );
    
    // Group by type
    const grouped = filtered.reduce((acc, announcement) => {
      const type = announcement.type;
      if (!acc[type]) {
        acc[type] = [];
      }
      acc[type].push(announcement);
      return acc;
    }, {} as Record<string, AnnouncementItem[]>);
    
    return grouped;
  }, [symbol]);

  if (Object.keys(filteredAnnouncements).length === 0) {
    return (
      <div className="space-y-4">
        <Card>
          <CardContent className="p-8 text-center">
            <p className="text-muted-foreground mb-4">目前沒有關於 {symbol} 的公司公告</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {Object.entries(filteredAnnouncements).map(([type, announcements]) => (
        <div key={type} className="space-y-3">
          <div className="flex items-center gap-2">
            <h3 className={cn(
              "text-lg font-semibold",
              getAnnouncementTypeColor(type as AnnouncementItem['type'])
            )}>
              {getAnnouncementTypeLabel(type as AnnouncementItem['type'])}
            </h3>
            <Badge variant="secondary" className="text-xs">
              {announcements.length}
            </Badge>
          </div>
          
          <div className="space-y-2">
            {announcements.map((announcement) => (
              <Card 
                key={announcement.id} 
                className="cursor-pointer hover:shadow-md transition-shadow border-l-4 hover:border-l-primary/60"
                style={{
                  borderLeftColor: type === 'dividend' ? '#FF9F43' : 
                                 type === 'earnings' ? 'hsl(var(--primary))' : 
                                 '#9E5CC3'
                }}
              >
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <h4 className="font-semibold text-foreground">
                          {announcement.ticker}
                        </h4>
                        <span className="text-sm text-muted-foreground">
                          {announcement.companyName}
                        </span>
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <span className="text-muted-foreground">日期:</span>
                          <span className="font-medium">{announcement.date}</span>
                        </div>
                        
                        {announcement.exDate && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">除息日:</span>
                            <span className="font-medium">{announcement.exDate}</span>
                          </div>
                        )}
                        
                        {announcement.dividendAmount && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">股息:</span>
                            <span className="font-medium text-primary">
                              ${announcement.dividendAmount} {announcement.currency}
                            </span>
                          </div>
                        )}
                        
                        {announcement.splitRatio && (
                          <div className="flex items-center gap-2">
                            <span className="text-muted-foreground">分割比例:</span>
                            <span className="font-medium text-primary">
                              {announcement.splitRatio}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <Badge 
                      variant="secondary" 
                      className={cn(
                        "text-xs shrink-0",
                        getAnnouncementTypeColor(type as AnnouncementItem['type'])
                      )}
                    >
                      {getAnnouncementTypeLabel(type as AnnouncementItem['type'])}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default StockCalendarContent;