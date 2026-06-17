import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Calendar, Zap, TrendingUp, Wallet, ArrowLeft, TrendingDown } from "lucide-react";
import { NOTIFICATION_TABS } from "@/constants/notificationMockData";
import type { NotificationCategory, Notification, NotificationIconType } from "@/types/notification";
import {
  useNotifications,
  useMarkAsRead,
  useNotificationStats,
} from "@/hooks/useNotifications";
import { useToast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

// 圖示映射
const iconMap: Record<NotificationIconType, typeof Calendar> = {
  earnings: Zap,
  price_up: TrendingUp,
  price_down: TrendingDown,
  volume: BarChart3,
  news: Wallet,
  alert: Calendar,
};

// 分類名稱映射
const categoryNames: Record<NotificationCategory, string> = {
  all: "全部",
  major_event: "重大事件",
  watchlist_change: "自選漲跌",
  market_change: "大盤漲跌",
  financial_news: "理財訊息",
};

export function NotificationsContent() {
  const [activeTab, setActiveTab] = useState<NotificationCategory>("all");
  const { toast } = useToast();
  const navigate = useNavigate();

  // 使用新的 hooks
  const { data: notifications = [], isLoading } = useNotifications(activeTab);
  const { data: stats } = useNotificationStats();
  const { mutate: markAsRead } = useMarkAsRead();



  const handleNotificationClick = (notification: Notification) => {
    // 標記為已讀
    if (!notification.isRead) {
      markAsRead(notification.id);
    }

    // 如果有連結，導航到相應頁面
    if (notification.link) {
      navigate(notification.link);
    } else {
      toast({
        title: "通知詳情",
        description: notification.content,
      });
    }
  };

  const getNotificationIcon = (iconType: NotificationIconType) => {
    const IconComponent = iconMap[iconType] || Calendar;
    return <IconComponent className="h-4 w-4" />;
  };

  // 按日期分組通知
  const groupNotificationsByDate = (notifications: Notification[]) => {
    const grouped = notifications.reduce((acc: Record<string, Notification[]>, notification) => {
      // 格式化日期為 "YYYY/MM/DD 星期X"
      const date = new Date(notification.timestamp);
      const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
      const dateKey = `${date.getFullYear()}/${String(date.getMonth() + 1).padStart(2, "0")}/${String(date.getDate()).padStart(2, "0")} ${weekdays[date.getDay()]}`;
      
      if (!acc[dateKey]) {
        acc[dateKey] = [];
      }
      acc[dateKey].push(notification);
      return acc;
    }, {});
    
    return Object.entries(grouped).sort(([a], [b]) => {
      const dateA = new Date(a.split(" ")[0]);
      const dateB = new Date(b.split(" ")[0]);
      return dateB.getTime() - dateA.getTime();
    });
  };

  // 格式化時間為 HH:MM
  const formatTime = (timestamp: Date) => {
    const date = new Date(timestamp);
    return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
  };

  // 更新標籤的未讀數量
  const tabsWithUnreadCount = NOTIFICATION_TABS.map((tab) => {
    // 如果統計數據還在載入，不顯示數字
    if (!stats) return { ...tab, unreadCount: undefined };
    
    if (tab.id === "all") {
      return { ...tab, unreadCount: stats.unread };
    }
    
    // 確保正確訪問 unreadByCategory
    const categoryKey = tab.id as keyof typeof stats.unreadByCategory;
    return { 
      ...tab, 
      unreadCount: stats.unreadByCategory[categoryKey] || 0 
    };
  });

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="flex-shrink-0 p-4 border-b border-border">
        <div className="flex items-center mb-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="mr-2"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <h1 className="text-2xl font-bold text-foreground">通知中心</h1>
          {stats && stats.unread > 0 && (
            <Badge variant="default" className="ml-3">
              {stats.unread} 則未讀
            </Badge>
          )}
        </div>
        
        {/* Filter Tabs */}
        <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as NotificationCategory)} className="w-full">
          <TabsList className="grid w-full grid-cols-5 bg-muted/50">
            {tabsWithUnreadCount.map((tab) => (
              <TabsTrigger key={tab.id} value={tab.id} className="text-sm relative">
                {tab.label}
                {tab.unreadCount !== undefined && tab.unreadCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.5 text-xs bg-blue-600 text-white rounded-full">
                    {tab.unreadCount}
                  </span>
                )}
              </TabsTrigger>
            ))}
          </TabsList>
          
          {/* Notification Lists */}
          {tabsWithUnreadCount.map((tab) => (
            <TabsContent key={tab.id} value={tab.id} className="mt-4">
              {isLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="text-muted-foreground">載入中...</div>
                </div>
              ) : (
              <ScrollArea className="h-[calc(100vh-200px)] md:h-[calc(100vh-160px)]">
                <div className="space-y-6 pb-20 md:pb-4">
                  {groupNotificationsByDate(notifications).map(([date, notificationList]) => (
                    <div key={date} className="space-y-3">
                      {/* Date Header */}
                      <div className="sticky top-0 bg-background/95 backdrop-blur-sm py-2 z-10">
                        <h3 className="text-sm font-semibold text-muted-foreground border-b border-border pb-2">
                          {date}
                        </h3>
                      </div>
                      
                      {/* Notifications for this date */}
                      <div className="space-y-3">
                        {notificationList.map((notification) => (
                          <div
                            key={notification.id}
                            className={`bg-card border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors cursor-pointer ${
                              !notification.isRead ? "border-l-4 border-l-blue-600" : ""
                            }`}
                            onClick={() => handleNotificationClick(notification)}
                          >
                            <div className="flex items-start space-x-3">
                              {/* Icon */}
                              <div className="flex-shrink-0 mt-1">
                                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                    {getNotificationIcon(notification.iconType)}
                                  </div>
                              </div>
                              
                              {/* Content */}
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between">
                                  <h4 className="text-sm font-semibold text-foreground line-clamp-2 pr-2">
                                    {notification.title}
                                  </h4>
                                    <Badge variant="outline" className="text-xs flex-shrink-0">
                                      {categoryNames[notification.type]}
                                    </Badge>
                                </div>
                                
                                <p className="text-sm text-muted-foreground mt-1 line-clamp-2">
                                  {notification.content}
                                </p>
                                
                                <div className="flex items-center justify-between mt-2">
                                    <span className="text-xs text-muted-foreground">
                                      {formatTime(notification.timestamp)}
                                    </span>
                                    {!notification.isRead && (
                                      <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                                    )}
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                  
                  {notifications.length === 0 && (
                    <div className="text-center py-12">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <Calendar className="h-8 w-8 text-muted-foreground" />
                      </div>
                      <p className="text-muted-foreground">暫無通知</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </div>
  );
}