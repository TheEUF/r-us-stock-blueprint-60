export type FeedbackType = 'suggestion' | 'issue';

export type FeedbackStatus = 
  | 'submitted'      // 已提交
  | 'processing'     // 處理中
  | 'contacted'      // 已連繫提交者
  | 'resolved';      // 已完成處理

export interface StatusHistoryEntry {
  status: FeedbackStatus;
  timestamp: string;
}

export interface FeedbackTicket {
  id: string;
  type: FeedbackType;
  title: string;
  description: string;
  submittedAt: string;
  status: FeedbackStatus;
  rating?: number;           // 1-5 星評分（僅 resolved 狀態可評）
  ratingComment?: string;    // 評分備註
  lastUpdatedAt: string;
  ticketNumber: string;      // 可讀的工單編號，如 FB-20241202-001
  adminResponse?: string;    // 客服回覆
  statusHistory?: StatusHistoryEntry[]; // 狀態變更歷程
}

export const STATUS_CONFIG: Record<FeedbackStatus, { label: string; className: string }> = {
  submitted: { label: '已提交', className: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400' },
  processing: { label: '處理中', className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400' },
  contacted: { label: '已連繫提交者', className: 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400' },
  resolved: { label: '已完成處理', className: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400' },
};
