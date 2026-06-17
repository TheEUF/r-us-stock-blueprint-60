// Mock 資料服務（使用 LocalStorage）

import { storage } from '@/utils/storage';
import { 
  User, 
  TrackingHistory, 
  FAQ, 
  UserSettings,
  ContactForm,
} from '@/types/member';
import {
  DEFAULT_USER,
  DEFAULT_TRACKING_HISTORY,
  DEFAULT_FAQ,
} from '@/constants/memberMockData';
import { API_CONFIG } from '../config';

// 模擬網路延遲
const delay = () => new Promise(resolve => setTimeout(resolve, API_CONFIG.mockDelay));

// 初始化 LocalStorage（如果沒有資料）
const initializeStorage = () => {
  if (!storage.get<User>('member_user')) {
    storage.set('member_user', DEFAULT_USER);
  }
  if (!storage.get<TrackingHistory[]>('member_tracking_history')) {
    storage.set('member_tracking_history', DEFAULT_TRACKING_HISTORY);
  }
  if (!storage.get<FAQ[]>('member_faq')) {
    storage.set('member_faq', DEFAULT_FAQ);
  }
};

// 初始化
initializeStorage();

export const memberMockService = {
  // ===== 會員資訊 =====
  
  async getProfile(): Promise<User> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    return user;
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    
    const updated = { ...user, ...data };
    storage.set('member_user', updated);
    return updated;
  },

  // ===== 追蹤歷史 =====
  
  async getTrackingHistory(): Promise<TrackingHistory[]> {
    await delay();
    const history = storage.get<TrackingHistory[]>('member_tracking_history') || [];
    return history;
  },

  async addTrackingHistory(symbol: string, companyName: string): Promise<TrackingHistory> {
    await delay();
    const history = storage.get<TrackingHistory[]>('member_tracking_history') || [];
    
    // 檢查是否已存在
    const existing = history.find(h => h.symbol === symbol);
    if (existing) {
      // 更新現有記錄
      existing.viewedAt = new Date();
      existing.viewCount += 1;
      storage.set('member_tracking_history', history);
      return existing;
    }
    
    // 創建新記錄
    const newHistory: TrackingHistory = {
      id: `history_${Date.now()}`,
      userId: 'user_001',
      symbol,
      companyName,
      viewedAt: new Date(),
      viewCount: 1,
      lastPrice: 0,
      priceChange: 0,
      priceChangePercent: 0,
    };
    
    history.unshift(newHistory);
    storage.set('member_tracking_history', history);
    return newHistory;
  },

  async deleteTrackingHistory(id: string): Promise<void> {
    await delay();
    const history = storage.get<TrackingHistory[]>('member_tracking_history') || [];
    const filtered = history.filter(h => h.id !== id);
    storage.set('member_tracking_history', filtered);
  },

  async clearTrackingHistory(): Promise<void> {
    await delay();
    storage.set('member_tracking_history', []);
  },

  // ===== 帳戶管理 =====
  
  async updatePassword(currentPassword: string, newPassword: string): Promise<void> {
    await delay();
    // Mock 實現：直接成功
    console.log('Password updated (mock)');
  },

  async updateEmail(newEmail: string): Promise<void> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    
    user.email = newEmail;
    user.isVerified = false; // 需要重新驗證
    storage.set('member_user', user);
  },

  async verifyEmail(code: string): Promise<void> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    
    user.isVerified = true;
    storage.set('member_user', user);
  },

  // ===== 設定 =====
  
  async getSettings(): Promise<UserSettings> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    return user.settings;
  },

  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    await delay();
    const user = storage.get<User>('member_user');
    if (!user) throw new Error('User not found');
    
    user.settings = { ...user.settings, ...settings };
    storage.set('member_user', user);
    return user.settings;
  },

  // ===== 幫助中心 =====
  
  async getFAQ(): Promise<FAQ[]> {
    await delay();
    const faq = storage.get<FAQ[]>('member_faq') || DEFAULT_FAQ;
    return faq;
  },

  async submitContactForm(form: ContactForm): Promise<void> {
    await delay();
    // Mock 實現：直接成功
    console.log('Contact form submitted (mock):', form);
  },
};
