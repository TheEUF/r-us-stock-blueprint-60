import { FeedbackTicket, FeedbackType } from '@/types/feedback';

const STORAGE_KEY = 'feedbackTickets';
const DEMO_INITIALIZED_KEY = 'feedbackDemoInitialized';

const DEMO_TICKETS: FeedbackTicket[] = [
  {
    id: 'demo-issue-001',
    type: 'issue',
    title: 'FCN 現金流日期顯示錯誤',
    description: '在查看 FCN 詳情頁時，發現配息日期與合約上的日期不一致。我的 FCN 產品編號是 FCN-2024-0058，合約顯示配息日為每月 15 日，但系統顯示為每月 20 日。請協助確認並修正。',
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(), // 3天前
    status: 'processing',
    lastUpdatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(), // 1天前
    ticketNumber: 'FB-20241129-001',
    adminResponse: '您好，已收到您的問題反映。我們正在核對系統資料與原始合約，預計於 2 個工作日內完成修正。如有任何疑問會再與您聯繫。',
    statusHistory: [
      { status: 'submitted', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
      { status: 'processing', timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString() },
    ],
  },
  {
    id: 'demo-suggestion-001',
    type: 'suggestion',
    title: '希望新增匯率換算功能',
    description: '目前系統顯示的市值都是以原幣計算，但我的投資組合包含美元、歐元、台幣等多種幣別。希望能新增一個功能，可以將所有資產統一換算成指定幣別顯示，方便整體評估投資績效。',
    submittedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(), // 7天前
    status: 'resolved',
    lastUpdatedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    ticketNumber: 'FB-20241125-002',
    rating: 5,
    ratingComment: '回覆很快，功能也很實用！',
    adminResponse: '感謝您的寶貴建議！我們已將此功能納入開發計畫，預計於下個版本（v2.1）推出幣別換算功能。屆時您可以在總覽頁面選擇統一顯示幣別。再次感謝您的回饋！',
    statusHistory: [
      { status: 'submitted', timestamp: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString() },
      { status: 'processing', timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString() },
      { status: 'contacted', timestamp: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString() },
      { status: 'resolved', timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString() },
    ],
  },
];

export const initializeDemoData = (): void => {
  const isInitialized = localStorage.getItem(DEMO_INITIALIZED_KEY);
  if (!isInitialized) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(DEMO_TICKETS));
    localStorage.setItem(DEMO_INITIALIZED_KEY, 'true');
  }
};

export const generateTicketNumber = (): string => {
  const date = new Date();
  const dateStr = date.toISOString().slice(0, 10).replace(/-/g, '');
  const existing = getTickets();
  const todayTickets = existing.filter(t => t.ticketNumber.includes(dateStr));
  const seq = String(todayTickets.length + 1).padStart(3, '0');
  return `FB-${dateStr}-${seq}`;
};

export const createTicket = (
  type: FeedbackType,
  title: string,
  description: string
): FeedbackTicket => {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    type,
    title,
    description,
    submittedAt: now,
    status: 'submitted',
    lastUpdatedAt: now,
    ticketNumber: generateTicketNumber(),
    statusHistory: [{ status: 'submitted', timestamp: now }],
  };
};

export const saveTicket = (ticket: FeedbackTicket): void => {
  const existing = getTickets();
  localStorage.setItem(STORAGE_KEY, JSON.stringify([ticket, ...existing]));
};

export const getTickets = (): FeedbackTicket[] => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
};

export const updateTicketRating = (ticketId: string, rating: number, comment?: string): void => {
  const tickets = getTickets();
  const updated = tickets.map(t =>
    t.id === ticketId
      ? { ...t, rating, ratingComment: comment, lastUpdatedAt: new Date().toISOString() }
      : t
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
};

export const deleteTicket = (ticketId: string): void => {
  const tickets = getTickets();
  const filtered = tickets.filter(t => t.id !== ticketId);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
};

export const hasPendingTickets = (): boolean => {
  const tickets = getTickets();
  return tickets.some(t => t.status !== 'resolved');
};
