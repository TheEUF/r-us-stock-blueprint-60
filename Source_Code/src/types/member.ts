// 會員相關型別定義

// 會員等級
export type MemberLevel = 'free' | 'vip' | 'pro';

// 通知設定
export interface NotificationSettings {
  priceAlert: boolean;
  newsAlert: boolean;
  earningsAlert: boolean;
  systemNotification: boolean;
}

// 顯示設定
export interface DisplaySettings {
  language: string;
  timezone: string;
  currency: string;
  numberFormat: string;
  theme: 'light' | 'dark';
}

// 隱私設定
export interface PrivacySettings {
  profileVisibility: 'public' | 'private';
  trackingHistoryVisibility: 'public' | 'private';
  portfolioVisibility: 'public' | 'private';
  allowCookies: boolean;
}

// 使用者設定
export interface UserSettings {
  notifications: NotificationSettings;
  display: DisplaySettings;
  privacy: PrivacySettings;
}

// 使用者
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  memberLevel: MemberLevel;
  isVerified: boolean;
  registeredAt: Date;
  lastLoginAt: Date;
  settings: UserSettings;
}

// 追蹤歷史
export interface TrackingHistory {
  id: string;
  userId: string;
  symbol: string;
  companyName: string;
  viewedAt: Date;
  viewCount: number;
  lastPrice: number;
  priceChange: number;
  priceChangePercent: number;
}

// FAQ
export interface FAQ {
  id: string;
  category: string;
  question: string;
  answer: string;
}

// 登入歷史
export interface LoginHistory {
  id: string;
  device: string;
  location: string;
  ip: string;
  loginAt: Date;
}

// 客服表單
export interface ContactForm {
  type: string;
  subject: string;
  message: string;
}
