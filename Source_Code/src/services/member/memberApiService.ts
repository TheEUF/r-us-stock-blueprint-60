// API 資料服務（預留，未來與後端整合時使用）

import { 
  User, 
  TrackingHistory, 
  FAQ, 
  UserSettings,
  ContactForm,
} from '@/types/member';

// TODO: 實現 API 客戶端
const apiClient = {
  get: async (url: string) => {
    throw new Error('API not implemented yet');
  },
  post: async (url: string, data: any) => {
    throw new Error('API not implemented yet');
  },
  put: async (url: string, data: any) => {
    throw new Error('API not implemented yet');
  },
  delete: async (url: string) => {
    throw new Error('API not implemented yet');
  },
};

export const memberApiService = {
  // ===== 會員資訊 =====
  
  async getProfile(): Promise<User> {
    return apiClient.get('/api/member/profile');
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    return apiClient.put('/api/member/profile', data);
  },

  // ===== 追蹤歷史 =====
  
  async getTrackingHistory(): Promise<TrackingHistory[]> {
    return apiClient.get('/api/member/tracking-history');
  },

  async addTrackingHistory(symbol: string, companyName: string): Promise<TrackingHistory> {
    return apiClient.post('/api/member/tracking-history', { symbol, companyName });
  },

  async deleteTrackingHistory(id: string): Promise<void> {
    return apiClient.delete(`/api/member/tracking-history/${id}`);
  },

  async clearTrackingHistory(): Promise<void> {
    return apiClient.delete('/api/member/tracking-history');
  },

  // ===== 帳戶管理 =====
  
  async updatePassword(currentPassword: string, newPassword: string): Promise<void> {
    return apiClient.put('/api/member/password', { currentPassword, newPassword });
  },

  async updateEmail(newEmail: string): Promise<void> {
    return apiClient.put('/api/member/email', { email: newEmail });
  },

  async verifyEmail(code: string): Promise<void> {
    return apiClient.post('/api/member/email/verify', { code });
  },

  // ===== 設定 =====
  
  async getSettings(): Promise<UserSettings> {
    return apiClient.get('/api/member/settings');
  },

  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    return apiClient.put('/api/member/settings', settings);
  },

  // ===== 幫助中心 =====
  
  async getFAQ(): Promise<FAQ[]> {
    return apiClient.get('/api/member/faq');
  },

  async submitContactForm(form: ContactForm): Promise<void> {
    return apiClient.post('/api/member/contact', form);
  },
};
