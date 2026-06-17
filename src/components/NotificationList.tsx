/**
 * 通知列表組件
 */

import { useMemo } from "react";
import type { Notification, NotificationGroup } from "@/types/notification";
import NotificationItem from "./NotificationItem";

interface NotificationListProps {
  notifications: Notification[];
  onNotificationClick?: (notification: Notification) => void;
}

/**
 * 按日期分組通知
 */
function groupNotificationsByDate(
  notifications: Notification[]
): NotificationGroup[] {
  const groups = new Map<string, Notification[]>();

  notifications.forEach((notification) => {
    const date = notification.timestamp.toLocaleDateString("zh-TW", {
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    });

    if (!groups.has(date)) {
      groups.set(date, []);
    }
    groups.get(date)!.push(notification);
  });

  // 轉換為 NotificationGroup 數組
  const result: NotificationGroup[] = [];
  groups.forEach((notifications, date) => {
    const weekday = notifications[0].timestamp.toLocaleDateString("zh-TW", {
      weekday: "long",
    });

    result.push({
      date,
      weekday,
      notifications,
    });
  });

  // 按日期降序排序
  return result.sort((a, b) => {
    const dateA = new Date(a.date.replace(/\//g, "-"));
    const dateB = new Date(b.date.replace(/\//g, "-"));
    return dateB.getTime() - dateA.getTime();
  });
}

export default function NotificationList({
  notifications,
  onNotificationClick,
}: NotificationListProps) {
  // 按日期分組
  const groupedNotifications = useMemo(
    () => groupNotificationsByDate(notifications),
    [notifications]
  );

  if (notifications.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-muted-foreground mb-2">暫無通知</p>
        <p className="text-sm text-muted-foreground">
          當有新的通知時，會顯示在這裡
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groupedNotifications.map((group) => (
        <div key={group.date} className="space-y-3">
          {/* 日期標題 */}
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-medium text-muted-foreground">
              {group.date} {group.weekday}
            </h2>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* 通知列表 */}
          <div className="space-y-2">
            {group.notifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                onClick={onNotificationClick}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
