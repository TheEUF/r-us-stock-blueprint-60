/**
 * 通知中心 Mock Service
 */

import type {
  Notification,
  NotificationCategory,
  NotificationService,
  NotificationStats,
} from "@/types/notification";
import { getDefaultNotifications } from "@/constants/notificationMockData";

/**
 * Local Storage 鍵值
 */
const STORAGE_KEY = "notifications";

/**
 * 通知 Mock Service 實現
 */
class NotificationMockService implements NotificationService {
  /**
   * 從 Local Storage 獲取通知
   */
  private getStoredNotifications(): Notification[] {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const notifications = JSON.parse(stored);
        // 轉換 timestamp 為 Date 物件
        return notifications.map((notif: any) => ({
          ...notif,
          timestamp: new Date(notif.timestamp),
        }));
      }
    } catch (error) {
      console.error("Failed to load notifications from storage:", error);
    }
    
    // 如果沒有儲存的數據，使用預設數據
    const defaultNotifications = getDefaultNotifications();
    this.saveToStorage(defaultNotifications);
    return defaultNotifications;
  }

  /**
   * 儲存通知到 Local Storage
   */
  private saveToStorage(notifications: Notification[]): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(notifications));
    } catch (error) {
      console.error("Failed to save notifications to storage:", error);
    }
  }

  /**
   * 獲取所有通知
   */
  async getNotifications(): Promise<Notification[]> {
    // 模擬 API 延遲
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    const notifications = this.getStoredNotifications();
    // 按時間降序排序
    return notifications.sort(
      (a, b) => b.timestamp.getTime() - a.timestamp.getTime()
    );
  }

  /**
   * 根據分類獲取通知
   */
  async getNotificationsByCategory(
    category: NotificationCategory
  ): Promise<Notification[]> {
    const allNotifications = await this.getNotifications();
    
    if (category === "all") {
      return allNotifications;
    }
    
    return allNotifications.filter((notif) => notif.type === category);
  }

  /**
   * 標記為已讀
   */
  async markAsRead(notificationId: string): Promise<void> {
    // 模擬 API 延遲
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    const notifications = this.getStoredNotifications();
    const notification = notifications.find((n) => n.id === notificationId);
    
    if (notification) {
      notification.isRead = true;
      this.saveToStorage(notifications);
    }
  }

  /**
   * 標記所有為已讀
   */
  async markAllAsRead(category?: NotificationCategory): Promise<void> {
    // 模擬 API 延遲
    await new Promise((resolve) => setTimeout(resolve, 300));
    
    const notifications = this.getStoredNotifications();
    
    notifications.forEach((notif) => {
      if (!category || category === "all" || notif.type === category) {
        notif.isRead = true;
      }
    });
    
    this.saveToStorage(notifications);
  }

  /**
   * 刪除通知
   */
  async deleteNotification(notificationId: string): Promise<void> {
    // 模擬 API 延遲
    await new Promise((resolve) => setTimeout(resolve, 200));
    
    const notifications = this.getStoredNotifications();
    const filteredNotifications = notifications.filter(
      (n) => n.id !== notificationId
    );
    
    this.saveToStorage(filteredNotifications);
  }

  /**
   * 獲取統計資訊
   */
  async getStats(): Promise<NotificationStats> {
    const notifications = await this.getNotifications();
    
    const unreadNotifications = notifications.filter((n) => !n.isRead);
    
    return {
      total: notifications.length,
      unread: unreadNotifications.length,
      unreadByCategory: {
        major_event: unreadNotifications.filter((n) => n.type === "major_event")
          .length,
        watchlist_change: unreadNotifications.filter(
          (n) => n.type === "watchlist_change"
        ).length,
        market_change: unreadNotifications.filter(
          (n) => n.type === "market_change"
        ).length,
        financial_news: unreadNotifications.filter(
          (n) => n.type === "financial_news"
        ).length,
      },
    };
  }
}

/**
 * 匯出單例
 */
export const notificationMockService = new NotificationMockService();
