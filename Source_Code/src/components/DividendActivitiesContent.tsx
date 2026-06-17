import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, ArrowLeft } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { mockAnnouncementData, AnnouncementItem } from "@/data/announcementData";
import { useIsMobile } from "@/hooks/use-mobile";
import { useNavigate } from "react-router-dom";

export function DividendActivitiesContent() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date(2025, 7, 19));
  const [onlyWatchlist, setOnlyWatchlist] = useState(false);
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const navigate = useNavigate();
  const isMobile = useIsMobile();

  // Filter for dividend announcements only
  const dividendActivities = useMemo(() => {
    let filtered = mockAnnouncementData.filter(announcement => announcement.type === 'dividend');

    // Filter by date
    const selectedDateStr = format(selectedDate, "yyyy/MM/dd");
    filtered = filtered.filter(announcement => announcement.date === selectedDateStr);

    // Filter by watchlist (removed - watchlist functionality disabled)

    return filtered;
  }, [selectedDate, onlyWatchlist]);

  const handleBack = () => {
    navigate('/news');
  };

  const handleTickerClick = (ticker: string) => {
    // Navigate to stock detail (placeholder)
    console.log(`Navigate to stock: ${ticker}`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={handleBack}>
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <h1 className="text-xl font-bold">除息活動</h1>
      </div>

      {/* Date and Filter Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <Popover open={isDatePickerOpen} onOpenChange={setIsDatePickerOpen}>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
            className={cn(
              "w-full sm:w-[280px] justify-start text-left font-normal",
              !selectedDate && "text-muted-foreground"
            )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {selectedDate ? format(selectedDate, "yyyy/MM/dd") : "選擇日期"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0">
            <Calendar
              mode="single"
              selected={selectedDate}
              onSelect={(date) => {
                if (date) {
                  setSelectedDate(date);
                  setIsDatePickerOpen(false);
                }
              }}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {/* Watchlist/All Toggle */}
        <div className="flex items-center gap-0.5 bg-muted rounded-md p-0.5 border">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOnlyWatchlist(false)}
            className={cn(
              "text-xs font-medium transition-all px-3 py-1 h-7",
              !onlyWatchlist 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            全部
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setOnlyWatchlist(true)}
            className={cn(
              "text-xs font-medium transition-all px-3 py-1 h-7",
              onlyWatchlist 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground hover:text-foreground hover:bg-background/50"
            )}
          >
            庫存
          </Button>
        </div>
      </div>

      {/* Dividend Activities List */}
      <div className="space-y-4">
        {dividendActivities.length > 0 ? (
          dividendActivities.map((activity) => (
            <Card 
              key={activity.id} 
              className="cursor-pointer hover:shadow-md transition-shadow border-l-4 border-l-orange-400 hover:border-l-orange-500" 
              onClick={() => handleTickerClick(activity.ticker)}
            >
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="font-bold text-lg text-foreground">
                          {activity.ticker}
                        </span>
                        {activity.dividendAmount && (
                          <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200">
                            股息: ${activity.dividendAmount.toFixed(2)}
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm text-muted-foreground line-clamp-1">
                          {activity.companyName}
                        </span>
                        
                        <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                          {activity.announceDate && (
                            <span>宣告日: {format(new Date(activity.announceDate), "MM/dd")}</span>
                          )}
                          {activity.recordDate && (
                            <span>紀錄日: {format(new Date(activity.recordDate), "MM/dd")}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    
                    {activity.exDate && (
                      <div className="flex flex-col items-end gap-1">
                        <div className="bg-primary/10 border border-primary/20 rounded-md px-3 py-2 text-center min-w-[60px]">
                          <div className="text-xs text-muted-foreground mb-1">除息日</div>
                          <div className="text-sm font-bold text-primary">
                            {format(new Date(activity.exDate), "MM/dd")}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card>
            <CardContent className="p-8 text-center">
              <p className="text-muted-foreground mb-4">此日期無除息活動</p>
              <Button variant="outline" onClick={() => setSelectedDate(new Date(2025, 7, 19))}>
                切換至今日
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}