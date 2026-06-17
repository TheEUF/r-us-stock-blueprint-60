/**
 * 通知服務統一入口
 * 
 * 根據配置決定使用 Mock Service 或 API Service
 */

import type { NotificationService } from "@/types/notification";
import { notificationMockService } from "./notificationMockService";
import { notificationApiService } from "./notificationApiService";

/**
 * 服務配置
 */
const config = {
  /**
   * 是否使用 Mock 數據
   * true: 使用 Mock Service
   * false: 使用 API Service
   */
  useMockData: true, // 預設使用 Mock Data
};

/**
 * 通知服務實例
 * 
 * 根據配置自動選擇 Mock Service 或 API Service
 */
export const notificationService: NotificationService = config.useMockData
  ? notificationMockService
  : notificationApiService;

/**
 * 切換服務模式
 * 
 * @param useMock - 是否使用 Mock 數據
 */
export function setNotificationServiceMode(useMock: boolean): void {
  config.useMockData = useMock;
}

/**
 * 匯出服務類型
 */
export type { NotificationService } from "@/types/notification";
