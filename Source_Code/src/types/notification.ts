/**
 * 通知中心型別定義
 */

/**
 * 通知類型
 */
export type NotificationType =
  | "major_event"      // 重大事件
  | "watchlist_change" // 自選漲跌
  | "market_change"    // 大盤漲跌
  | "financial_news";  // 理財訊息

/**
 * 通知圖示類型
 */
export type NotificationIconType =
  | "earnings"    // 財報
  | "price_up"    // 價格上漲
  | "price_down"  // 價格下跌
  | "volume"      // 成交量
  | "news"        // 新聞
  | "alert";      // 警告

/**
 * 通知項目介面
 */
export interface Notification {
  /** 通知 ID */
  id: string;
  
  /** 通知類型 */
  type: NotificationType;
  
  /** 圖示類型 */
  iconType: NotificationIconType;
  
  /** 標題 */
  title: string;
  
  /** 內容描述 */
  content: string;
  
  /** 通知時間 */
  timestamp: Date;
  
  /** 是否已讀 */
  isRead: boolean;
  
  /** 相關股票代碼（可選） */
  stockSymbol?: string;
  
  /** 相關連結（可選） */
  link?: string;
  
  /** 標籤（例如：重大事件、自選漲跌） */
  tags?: string[];
}

/**
 * 通知分類
 */
export type NotificationCategory =
  | "all"              // 全部
  | "major_event"      // 重大事件
  | "watchlist_change" // 自選漲跌
  | "market_change"    // 大盤漲跌
  | "financial_news";  // 理財訊息

/**
 * 通知分類標籤介面
 */
export interface NotificationTab {
  /** 分類 ID */
  id: NotificationCategory;
  
  /** 顯示名稱 */
  label: string;
  
  /** 未讀數量 */
  unreadCount?: number;
}

/**
 * 按日期分組的通知
 */
export interface NotificationGroup {
  /** 日期（格式：YYYY/MM/DD） */
  date: string;
  
  /** 星期幾 */
  weekday: string;
  
  /** 該日期的通知列表 */
  notifications: Notification[];
}

/**
 * 通知統計資訊
 */
export interface NotificationStats {
  /** 總通知數 */
  total: number;
  
  /** 未讀數量 */
  unread: number;
  
  /** 各分類的未讀數量 */
  unreadByCategory: {
    major_event: number;
    watchlist_change: number;
    market_change: number;
    financial_news: number;
  };
}

/**
 * 通知服務介面
 */
export interface NotificationService {
  /** 獲取所有通知 */
  getNotifications(): Promise<Notification[]>;
  
  /** 根據分類獲取通知 */
  getNotificationsByCategory(category: NotificationCategory): Promise<Notification[]>;
  
  /** 標記為已讀 */
  markAsRead(notificationId: string): Promise<void>;
  
  /** 標記所有為已讀 */
  markAllAsRead(category?: NotificationCategory): Promise<void>;
  
  /** 刪除通知 */
  deleteNotification(notificationId: string): Promise<void>;
  
  /** 獲取統計資訊 */
  getStats(): Promise<NotificationStats>;
}
