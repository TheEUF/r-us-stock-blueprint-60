/**
 * 通知項目組件
 */

import { formatDistanceToNow } from "date-fns";
import { zhTW } from "date-fns/locale";
import {
  TrendingUp,
  TrendingDown,
  BarChart3,
  FileText,
  AlertCircle,
  DollarSign,
} from "lucide-react";
import type { Notification, NotificationIconType } from "@/types/notification";
import { cn } from "@/lib/utils";

interface NotificationItemProps {
  notification: Notification;
  onClick?: (notification: Notification) => void;
}

/**
 * 獲取通知圖示
 */
function getNotificationIcon(iconType: NotificationIconType) {
  const iconClass = "h-5 w-5";
  
  switch (iconType) {
    case "earnings":
      return <FileText className={iconClass} />;
    case "price_up":
      return <TrendingUp className={iconClass} />;
    case "price_down":
      return <TrendingDown className={iconClass} />;
    case "volume":
      return <BarChart3 className={iconClass} />;
    case "news":
      return <DollarSign className={iconClass} />;
    case "alert":
      return <AlertCircle className={iconClass} />;
    default:
      return <FileText className={iconClass} />;
  }
}

/**
 * 獲取圖示背景顏色
 */
function getIconBgColor(iconType: NotificationIconType) {
  switch (iconType) {
    case "earnings":
      return "bg-cyan-100 text-cyan-600";
    case "price_up":
      return "bg-green-100 text-green-600";
    case "price_down":
      return "bg-red-100 text-red-600";
    case "volume":
      return "bg-blue-100 text-blue-600";
    case "news":
      return "bg-purple-100 text-purple-600";
    case "alert":
      return "bg-orange-100 text-orange-600";
    default:
      return "bg-gray-100 text-gray-600";
  }
}

/**
 * 獲取標籤背景顏色
 */
function getTagBgColor(tag: string) {
  switch (tag) {
    case "重大事件":
      return "bg-orange-50 text-orange-700";
    case "自選漲跌":
      return "bg-blue-50 text-blue-700";
    case "大盤漲跌":
      return "bg-purple-50 text-purple-700";
    case "理財訊息":
      return "bg-green-50 text-green-700";
    default:
      return "bg-gray-50 text-gray-700";
  }
}

export default function NotificationItem({
  notification,
  onClick,
}: NotificationItemProps) {
  const handleClick = () => {
    onClick?.(notification);
  };

  // 格式化時間
  const timeAgo = formatDistanceToNow(notification.timestamp, {
    addSuffix: false,
    locale: zhTW,
  });

  // 格式化具體時間
  const timeString = notification.timestamp.toLocaleTimeString("zh-TW", {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div
      className={cn(
        "flex items-start gap-3 p-4 rounded-lg border transition-colors cursor-pointer",
        notification.isRead
          ? "bg-background hover:bg-muted/50"
          : "bg-blue-50/50 hover:bg-blue-50 border-blue-200"
      )}
      onClick={handleClick}
    >
      {/* 圖示 */}
      <div
        className={cn(
          "flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center",
          getIconBgColor(notification.iconType)
        )}
      >
        {getNotificationIcon(notification.iconType)}
      </div>

      {/* 內容 */}
      <div className="flex-1 min-w-0">
        {/* 標題和時間 */}
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-medium text-sm leading-tight">
            {notification.title}
          </h3>
          <span className="flex-shrink-0 text-xs text-muted-foreground">
            {timeString}
          </span>
        </div>

        {/* 內容描述 */}
        <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
          {notification.content}
        </p>

        {/* 標籤 */}
        {notification.tags && notification.tags.length > 0 && (
          <div className="flex items-center gap-2">
            {notification.tags.map((tag, index) => (
              <span
                key={index}
                className={cn(
                  "inline-flex items-center px-2 py-0.5 rounded text-xs font-medium",
                  getTagBgColor(tag)
                )}
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 未讀標記 */}
      {!notification.isRead && (
        <div className="flex-shrink-0 w-2 h-2 bg-blue-600 rounded-full mt-1" />
      )}
    </div>
  );
}
