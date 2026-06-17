/**
 * 通知中心 Mock Data
 */

import type { Notification, NotificationTab } from "@/types/notification";

/**
 * 通知分類標籤
 */
export const NOTIFICATION_TABS: NotificationTab[] = [
  { id: "all", label: "全部" },
  { id: "major_event", label: "重大事件" },
  { id: "watchlist_change", label: "自選漲跌" },
  { id: "market_change", label: "大盤漲跌" },
  { id: "financial_news", label: "理財訊息" },
];

/**
 * Mock 通知數據
 */
export const MOCK_NOTIFICATIONS: Notification[] = [
  // 2025/08/07 的通知
  {
    id: "notif_001",
    type: "major_event",
    iconType: "earnings",
    title: "【財報公告通知】AMD 今年 EPS 0.50 美元，盈餘增長 78.57%",
    content: "AMD 最新季財報表現強勁，營收達 68.2 億美元，年增 18%，超出分析師預期。",
    timestamp: new Date("2025-08-07T14:30:00"),
    isRead: false,
    stockSymbol: "AMD",
    tags: ["重大事件"],
  },
  {
    id: "notif_002",
    type: "watchlist_change",
    iconType: "price_up",
    title: "【股價異動通知】AAPL 今日上漲 +5.2%",
    content: "蘋果股價今日大漲，受惠於新款 iPhone 銷量超預期，盤中最高漲至 $185.50。",
    timestamp: new Date("2025-08-07T11:45:00"),
    isRead: false,
    stockSymbol: "AAPL",
    tags: ["自選漲跌"],
  },
  {
    id: "notif_003",
    type: "market_change",
    iconType: "volume",
    title: "【大盤動態】標普 500 指數創歷史新高",
    content: "美股三大指數齊創新高，標普 500 指數突破 4,800 點，科技股領漲。",
    timestamp: new Date("2025-08-07T09:30:00"),
    isRead: true,
    tags: ["大盤漲跌"],
  },
  {
    id: "notif_004",
    type: "financial_news",
    iconType: "news",
    title: "【理財建議】股神投資組合已調整權重 15%",
    content: "巴菲特！您的投資組合今年已達成 15% 的目標報酬率，這是年度績效報告。",
    timestamp: new Date("2025-08-07T10:00:00"),
    isRead: false,
    tags: ["理財訊息"],
  },
  
  // 2025/08/06 的通知
  {
    id: "notif_005",
    type: "major_event",
    iconType: "alert",
    title: "【重大事件】美聯儲公布利率決議，維持不變",
    content: "聯準會宣布維持聯邦基金利率不變，並提示未來可能降息，少數票數反對。",
    timestamp: new Date("2025-08-06T21:00:00"),
    isRead: true,
    tags: ["重大事件"],
  },
  {
    id: "notif_006",
    type: "watchlist_change",
    iconType: "price_down",
    title: "【股價異動通知】TSLA 盤後重挫 -8.5%",
    content: "特斯拉今日盤後市場大跌，Q3 交車量低於市場預期，較去年人數跌幅達 8%。",
    timestamp: new Date("2025-08-06T16:30:00"),
    isRead: true,
    stockSymbol: "TSLA",
    tags: ["自選漲跌"],
  },
  {
    id: "notif_007",
    type: "major_event",
    iconType: "earnings",
    title: "【財報公告通知】GOOGL 盤收超預期，雲端業務成長強勁",
    content: "Alphabet 第三季財報超越預期，雲端業務年增 35%，AI 投資見效。",
    timestamp: new Date("2025-08-06T15:20:00"),
    isRead: true,
    stockSymbol: "GOOGL",
    tags: ["重大事件"],
  },
  {
    id: "notif_008",
    type: "financial_news",
    iconType: "news",
    title: "【理財建議】定期定額績效通知",
    content: "您的定期定額投資計畫執行良好，本月已完成扣款 $5,000。",
    timestamp: new Date("2025-08-06T09:00:00"),
    isRead: true,
    tags: ["理財訊息"],
  },
  
  // 更多通知...
  {
    id: "notif_009",
    type: "watchlist_change",
    iconType: "price_up",
    title: "【股價異動通知】NVDA 盤中突破歷史新高",
    content: "NVIDIA 股價創新高，受惠於 AI 晶片需求強勁，盤中最高漲至 $520.00。",
    timestamp: new Date("2025-08-05T13:15:00"),
    isRead: true,
    stockSymbol: "NVDA",
    tags: ["自選漲跌"],
  },
  {
    id: "notif_010",
    type: "market_change",
    iconType: "price_down",
    title: "【大盤動態】道瓊指數下跌 1.2%",
    content: "美股三大指數收跌，道瓊工業指數下跌 1.2%，投資人擔憂經濟放緩。",
    timestamp: new Date("2025-08-05T16:00:00"),
    isRead: true,
    tags: ["大盤漲跌"],
  },
  {
    id: "notif_011",
    type: "major_event",
    iconType: "alert",
    title: "【重大事件】美國 7 月非農就業數據公布",
    content: "美國 7 月新增非農就業 18.7 萬人，低於預期，失業率維持 3.5%。",
    timestamp: new Date("2025-08-05T20:30:00"),
    isRead: true,
    tags: ["重大事件"],
  },
  {
    id: "notif_012",
    type: "financial_news",
    iconType: "news",
    title: "【理財建議】ETF 定期定額建議調整",
    content: "根據市場趨勢分析，建議您考慮調整 ETF 投資組合配置。",
    timestamp: new Date("2025-08-05T10:00:00"),
    isRead: true,
    tags: ["理財訊息"],
  },
  {
    id: "notif_013",
    type: "watchlist_change",
    iconType: "price_up",
    title: "【股價異動通知】MSFT 今日上漲 +3.8%",
    content: "微軟股價今日大漲，受惠於 Azure 雲端業務成長強勁，盤中最高漲至 $385.00。",
    timestamp: new Date("2025-08-04T14:20:00"),
    isRead: true,
    stockSymbol: "MSFT",
    tags: ["自選漲跌"],
  },
  {
    id: "notif_014",
    type: "major_event",
    iconType: "earnings",
    title: "【財報公告通知】META 第二季財報超預期",
    content: "Meta 第二季財報表現亮眼，營收年增 22%，每股盈餘 $4.50，超出分析師預期。",
    timestamp: new Date("2025-08-04T16:00:00"),
    isRead: true,
    stockSymbol: "META",
    tags: ["重大事件"],
  },
  {
    id: "notif_015",
    type: "market_change",
    iconType: "volume",
    title: "【大盤動態】那斯達克指數創新高",
    content: "科技股強勢反彈，那斯達克指數突破 15,000 點，創歷史新高。",
    timestamp: new Date("2025-08-04T09:30:00"),
    isRead: true,
    tags: ["大盤漲跌"],
  },
];

/**
 * 獲取預設通知數據
 */
export function getDefaultNotifications(): Notification[] {
  return MOCK_NOTIFICATIONS.map((notification) => ({
    ...notification,
    timestamp: new Date(notification.timestamp),
  }));
}
