/**
 * 通知 Hook
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import type {
  Notification,
  NotificationCategory,
  NotificationStats,
} from "@/types/notification";
import { notificationService } from "@/services/notification";

/**
 * 查詢鍵
 */
const QUERY_KEYS = {
  notifications: ["notifications"] as const,
  notificationsByCategory: (category: NotificationCategory) =>
    ["notifications", category] as const,
  stats: ["notifications", "stats"] as const,
};

/**
 * 使用通知列表
 */
export function useNotifications(category: NotificationCategory = "all") {
  return useQuery({
    queryKey: QUERY_KEYS.notificationsByCategory(category),
    queryFn: () => notificationService.getNotificationsByCategory(category),
    staleTime: 1000 * 60 * 5, // 5 分鐘
  });
}

/**
 * 使用通知統計
 */
export function useNotificationStats() {
  return useQuery({
    queryKey: QUERY_KEYS.stats,
    queryFn: () => notificationService.getStats(),
    staleTime: 1000 * 60 * 5, // 5 分鐘
  });
}

/**
 * 標記為已讀
 */
export function useMarkAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) =>
      notificationService.markAsRead(notificationId),
    onSuccess: () => {
      // 重新獲取所有通知相關的查詢
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

/**
 * 標記所有為已讀
 */
export function useMarkAllAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (category?: NotificationCategory) =>
      notificationService.markAllAsRead(category),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}

/**
 * 刪除通知
 */
export function useDeleteNotification() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) =>
      notificationService.deleteNotification(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });
}
