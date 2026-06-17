/**
 * 通知中心 API Service（預留）
 * 
 * 此檔案預留給未來的後端 API 整合
 * 當後端 API 準備好時，實現此服務並在 index.ts 中切換
 */

import type {
  Notification,
  NotificationCategory,
  NotificationService,
  NotificationStats,
} from "@/types/notification";

/**
 * API 端點配置
 */
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "/api";
const ENDPOINTS = {
  notifications: `${API_BASE_URL}/notifications`,
  markAsRead: (id: string) => `${API_BASE_URL}/notifications/${id}/read`,
  markAllAsRead: `${API_BASE_URL}/notifications/read-all`,
  delete: (id: string) => `${API_BASE_URL}/notifications/${id}`,
  stats: `${API_BASE_URL}/notifications/stats`,
};

/**
 * 通知 API Service 實現（預留）
 */
class NotificationApiService implements NotificationService {
  /**
   * 獲取所有通知
   */
  async getNotifications(): Promise<Notification[]> {
    const response = await fetch(ENDPOINTS.notifications);
    if (!response.ok) {
      throw new Error("Failed to fetch notifications");
    }
    const data = await response.json();
    
    // 轉換 timestamp 為 Date 物件
    return data.map((notif: any) => ({
      ...notif,
      timestamp: new Date(notif.timestamp),
    }));
  }

  /**
   * 根據分類獲取通知
   */
  async getNotificationsByCategory(
    category: NotificationCategory
  ): Promise<Notification[]> {
    const url = `${ENDPOINTS.notifications}?category=${category}`;
    const response = await fetch(url);
    
    if (!response.ok) {
      throw new Error("Failed to fetch notifications by category");
    }
    
    const data = await response.json();
    
    return data.map((notif: any) => ({
      ...notif,
      timestamp: new Date(notif.timestamp),
    }));
  }

  /**
   * 標記為已讀
   */
  async markAsRead(notificationId: string): Promise<void> {
    const response = await fetch(ENDPOINTS.markAsRead(notificationId), {
      method: "PUT",
    });
    
    if (!response.ok) {
      throw new Error("Failed to mark notification as read");
    }
  }

  /**
   * 標記所有為已讀
   */
  async markAllAsRead(category?: NotificationCategory): Promise<void> {
    const url = category
      ? `${ENDPOINTS.markAllAsRead}?category=${category}`
      : ENDPOINTS.markAllAsRead;
    
    const response = await fetch(url, {
      method: "PUT",
    });
    
    if (!response.ok) {
      throw new Error("Failed to mark all notifications as read");
    }
  }

  /**
   * 刪除通知
   */
  async deleteNotification(notificationId: string): Promise<void> {
    const response = await fetch(ENDPOINTS.delete(notificationId), {
      method: "DELETE",
    });
    
    if (!response.ok) {
      throw new Error("Failed to delete notification");
    }
  }

  /**
   * 獲取統計資訊
   */
  async getStats(): Promise<NotificationStats> {
    const response = await fetch(ENDPOINTS.stats);
    
    if (!response.ok) {
      throw new Error("Failed to fetch notification stats");
    }
    
    return response.json();
  }
}

/**
 * 匯出單例
 */
export const notificationApiService = new NotificationApiService();
