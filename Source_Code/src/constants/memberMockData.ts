// Mock 資料常數

import { User, TrackingHistory, FAQ } from '@/types/member';

// 預設使用者資料
export const DEFAULT_USER: User = {
  id: 'user_001',
  email: 'demo@example.com',
  name: '示範用戶',
  avatar: undefined,
  memberLevel: 'free',
  isVerified: true,
  registeredAt: new Date('2024-01-01'),
  lastLoginAt: new Date(),
  settings: {
    notifications: {
      priceAlert: true,
      newsAlert: true,
      earningsAlert: true,
      systemNotification: true,
    },
    display: {
      language: 'zh-TW',
      timezone: 'Asia/Taipei',
      currency: 'USD',
      numberFormat: 'en-US',
      theme: 'light',
    },
    privacy: {
      profileVisibility: 'private',
      trackingHistoryVisibility: 'private',
      portfolioVisibility: 'private',
      allowCookies: true,
    },
  },
};

// 預設追蹤歷史
export const DEFAULT_TRACKING_HISTORY: TrackingHistory[] = [
  {
    id: 'history_001',
    userId: 'user_001',
    symbol: 'AAPL',
    companyName: 'Apple Inc.',
    viewedAt: new Date('2025-11-02T10:30:00'),
    viewCount: 5,
    lastPrice: 178.25,
    priceChange: 2.15,
    priceChangePercent: 1.22,
  },
  {
    id: 'history_002',
    userId: 'user_001',
    symbol: 'MSFT',
    companyName: 'Microsoft Corp.',
    viewedAt: new Date('2025-11-02T09:15:00'),
    viewCount: 3,
    lastPrice: 378.91,
    priceChange: -1.23,
    priceChangePercent: -0.32,
  },
  {
    id: 'history_003',
    userId: 'user_001',
    symbol: 'GOOGL',
    companyName: 'Alphabet Inc Class A',
    viewedAt: new Date('2025-11-01T16:45:00'),
    viewCount: 2,
    lastPrice: 141.80,
    priceChange: 0.95,
    priceChangePercent: 0.67,
  },
  {
    id: 'history_004',
    userId: 'user_001',
    symbol: 'NVDA',
    companyName: 'NVIDIA Corp.',
    viewedAt: new Date('2025-11-01T14:20:00'),
    viewCount: 4,
    lastPrice: 495.22,
    priceChange: 8.45,
    priceChangePercent: 1.74,
  },
  {
    id: 'history_005',
    userId: 'user_001',
    symbol: 'TSLA',
    companyName: 'Tesla Inc.',
    viewedAt: new Date('2025-11-01T11:00:00'),
    viewCount: 6,
    lastPrice: 242.84,
    priceChange: -3.12,
    priceChangePercent: -1.27,
  },
];

// FAQ 資料
export const DEFAULT_FAQ: FAQ[] = [
  {
    id: 'faq_001',
    category: '帳戶相關',
    question: '如何修改密碼？',
    answer: '請前往「個人資料」頁面，點擊「密碼管理」區塊，輸入當前密碼和新密碼即可修改。',
  },
  {
    id: 'faq_002',
    category: '帳戶相關',
    question: '如何更換電子郵件？',
    answer: '請前往「個人資料」頁面，點擊「電子郵件管理」區塊，輸入新的電子郵件地址並完成驗證。',
  },
  {
    id: 'faq_003',
    category: '功能使用',
    question: '如何查看追蹤歷史？',
    answer: '請前往「選股中心」頁面，即可查看您的所有追蹤歷史記錄。',
  },
  {
    id: 'faq_004',
    category: '功能使用',
    question: '如何設定價格提醒？',
    answer: '請前往「設定」頁面，點擊「通知設定」，開啟「價格提醒」選項即可。',
  },
  {
    id: 'faq_005',
    category: '會員等級',
    question: '會員等級有哪些？',
    answer: '目前提供三種會員等級：免費會員、VIP 會員和 Pro 會員。不同等級享有不同的功能權限。',
  },
  {
    id: 'faq_006',
    category: '會員等級',
    question: '如何升級會員？',
    answer: '請聯繫客服或前往會員中心查看升級方案。',
  },
  {
    id: 'faq_007',
    category: '隱私安全',
    question: '我的資料安全嗎？',
    answer: '我們採用業界標準的加密技術保護您的資料，並且不會將您的個人資料提供給第三方。',
  },
  {
    id: 'faq_008',
    category: '隱私安全',
    question: '如何刪除我的帳戶？',
    answer: '如需刪除帳戶，請聯繫客服協助處理。',
  },
];
