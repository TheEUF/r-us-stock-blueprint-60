# 會員中心 Mock Data + LocalStorage 開發指南

**專案名稱**：US_Stock 美股投資分析平台 - 會員中心  
**文檔版本**：2.0.0  
**創建日期**：2025-11-02  
**開發方法**：Mock Data + LocalStorage（預留 API 串接介面）

---

## 📋 執行摘要

由於後端 API 將由協作廠商負責，後期才會開始整合，因此前端開發採用 **Mock Data + LocalStorage** 的方式進行。這種方法可以讓前端開發不受後端進度影響，同時保持代碼的可維護性和擴展性。

### 核心策略

1. **資料層抽象** - 建立統一的資料存取介面，隔離資料來源
2. **Mock Data** - 使用模擬資料進行開發和測試
3. **LocalStorage** - 使用瀏覽器本地儲存模擬資料持久化
4. **API 預留** - 設計清晰的 API 介面，方便後續串接
5. **無縫切換** - 通過配置開關輕鬆切換 Mock 和真實 API

---

## 🏗️ 架構設計

### 三層架構

```
┌─────────────────────────────────────┐
│         UI Components               │  ← React 組件
│  (ProfilePage, AccountPage, etc.)   │
└─────────────────────────────────────┘
              ↓ ↑
┌─────────────────────────────────────┐
│         Custom Hooks                │  ← React Hooks
│  (useProfile, useSettings, etc.)    │
└─────────────────────────────────────┘
              ↓ ↑
┌─────────────────────────────────────┐
│       Data Service Layer            │  ← 資料服務層
│  ┌─────────────┬─────────────────┐  │
│  │  Mock Mode  │   API Mode      │  │
│  │ (LocalStorage)│ (HTTP Request)│  │
│  └─────────────┴─────────────────┘  │
└─────────────────────────────────────┘
```

### 資料流

```
使用者操作
    ↓
React 組件
    ↓
Custom Hook
    ↓
Data Service
    ├─→ Mock Mode → LocalStorage → 返回 Mock Data
    └─→ API Mode → HTTP Request → 後端 API
```

---

## 📁 檔案結構

```
src/
├── services/
│   ├── member/
│   │   ├── memberService.ts          # 統一的資料服務介面
│   │   ├── memberMockService.ts      # Mock 資料服務實現
│   │   ├── memberApiService.ts       # API 資料服務實現（預留）
│   │   └── index.ts                  # 導出當前使用的服務
│   └── config.ts                     # 配置檔（Mock/API 切換）
├── hooks/
│   └── member/
│       ├── useProfile.ts             # 會員資訊 hook
│       ├── useTrackingHistory.ts     # 追蹤歷史 hook
│       ├── useAccountSettings.ts     # 帳戶設定 hook
│       └── useSettings.ts            # 設定 hook
├── types/
│   └── member.ts                     # 會員相關型別定義
├── utils/
│   ├── storage.ts                    # LocalStorage 工具
│   └── mockData.ts                   # Mock 資料生成器
└── constants/
    └── memberMockData.ts             # Mock 資料常數
```

---

## 🔧 核心實現

### 1. 配置檔（config.ts）

```typescript
// src/services/config.ts

export const API_CONFIG = {
  // 開發模式：'mock' 或 'api'
  mode: 'mock' as 'mock' | 'api',
  
  // API 基礎 URL（API 模式使用）
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  
  // 超時設定（毫秒）
  timeout: 10000,
  
  // Mock 延遲（毫秒，模擬網路延遲）
  mockDelay: 500,
};

// 判斷是否為 Mock 模式
export const isMockMode = () => API_CONFIG.mode === 'mock';
```

---

### 2. LocalStorage 工具（storage.ts）

```typescript
// src/utils/storage.ts

const STORAGE_PREFIX = 'us_stock_';

export const storage = {
  // 獲取資料
  get<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(STORAGE_PREFIX + key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error(`Error getting ${key} from storage:`, error);
      return null;
    }
  },

  // 設定資料
  set<T>(key: string, value: T): void {
    try {
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch (error) {
      console.error(`Error setting ${key} to storage:`, error);
    }
  },

  // 刪除資料
  remove(key: string): void {
    try {
      localStorage.removeItem(STORAGE_PREFIX + key);
    } catch (error) {
      console.error(`Error removing ${key} from storage:`, error);
    }
  },

  // 清空所有資料
  clear(): void {
    try {
      Object.keys(localStorage)
        .filter(key => key.startsWith(STORAGE_PREFIX))
        .forEach(key => localStorage.removeItem(key));
    } catch (error) {
      console.error('Error clearing storage:', error);
    }
  },
};
```

---

### 3. Mock 資料常數（memberMockData.ts）

```typescript
// src/constants/memberMockData.ts

import { User, TrackingHistory, UserSettings } from '@/types/member';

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
];

// FAQ 資料
export const DEFAULT_FAQ = [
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
];
```

---

### 4. Mock 資料服務（memberMockService.ts）

```typescript
// src/services/member/memberMockService.ts

import { storage } from '@/utils/storage';
import { DEFAULT_USER, DEFAULT_TRACKING_HISTORY, DEFAULT_FAQ } from '@/constants/memberMockData';
import { User, TrackingHistory, UserSettings, FAQ } from '@/types/member';
import { API_CONFIG } from '../config';

// 模擬網路延遲
const delay = (ms: number = API_CONFIG.mockDelay) => 
  new Promise(resolve => setTimeout(resolve, ms));

// Storage Keys
const KEYS = {
  USER: 'member_user',
  TRACKING_HISTORY: 'member_tracking_history',
  FAQ: 'member_faq',
};

// 初始化 Mock 資料
const initMockData = () => {
  if (!storage.get(KEYS.USER)) {
    storage.set(KEYS.USER, DEFAULT_USER);
  }
  if (!storage.get(KEYS.TRACKING_HISTORY)) {
    storage.set(KEYS.TRACKING_HISTORY, DEFAULT_TRACKING_HISTORY);
  }
  if (!storage.get(KEYS.FAQ)) {
    storage.set(KEYS.FAQ, DEFAULT_FAQ);
  }
};

// 初始化
initMockData();

export const memberMockService = {
  // ============ 會員資訊 ============
  
  // 獲取會員資訊
  async getProfile(): Promise<User> {
    await delay();
    const user = storage.get<User>(KEYS.USER);
    if (!user) throw new Error('User not found');
    return user;
  },

  // 更新會員資訊
  async updateProfile(data: Partial<User>): Promise<User> {
    await delay();
    const user = storage.get<User>(KEYS.USER);
    if (!user) throw new Error('User not found');
    
    const updatedUser = { ...user, ...data };
    storage.set(KEYS.USER, updatedUser);
    return updatedUser;
  },

  // ============ 追蹤歷史 ============
  
  // 獲取追蹤歷史
  async getTrackingHistory(params?: {
    search?: string;
    filter?: 'all' | 'today' | 'week' | 'month';
    sortBy?: 'time' | 'viewCount';
    page?: number;
    pageSize?: number;
  }): Promise<{ data: TrackingHistory[]; total: number }> {
    await delay();
    let history = storage.get<TrackingHistory[]>(KEYS.TRACKING_HISTORY) || [];

    // 搜尋
    if (params?.search) {
      const search = params.search.toLowerCase();
      history = history.filter(
        item =>
          item.symbol.toLowerCase().includes(search) ||
          item.companyName.toLowerCase().includes(search)
      );
    }

    // 篩選
    if (params?.filter && params.filter !== 'all') {
      const now = new Date();
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);

      history = history.filter(item => {
        const viewedAt = new Date(item.viewedAt);
        switch (params.filter) {
          case 'today':
            return viewedAt >= today;
          case 'week':
            return viewedAt >= weekAgo;
          case 'month':
            return viewedAt >= monthAgo;
          default:
            return true;
        }
      });
    }

    // 排序
    if (params?.sortBy) {
      history.sort((a, b) => {
        if (params.sortBy === 'time') {
          return new Date(b.viewedAt).getTime() - new Date(a.viewedAt).getTime();
        } else {
          return b.viewCount - a.viewCount;
        }
      });
    }

    // 分頁
    const page = params?.page || 1;
    const pageSize = params?.pageSize || 20;
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginatedHistory = history.slice(start, end);

    return {
      data: paginatedHistory,
      total: history.length,
    };
  },

  // 刪除追蹤歷史
  async deleteTrackingHistory(id: string): Promise<void> {
    await delay();
    const history = storage.get<TrackingHistory[]>(KEYS.TRACKING_HISTORY) || [];
    const updatedHistory = history.filter(item => item.id !== id);
    storage.set(KEYS.TRACKING_HISTORY, updatedHistory);
  },

  // 清空追蹤歷史
  async clearTrackingHistory(): Promise<void> {
    await delay();
    storage.set(KEYS.TRACKING_HISTORY, []);
  },

  // ============ 帳戶管理 ============
  
  // 更新密碼
  async updatePassword(data: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> {
    await delay();
    // Mock: 簡單驗證
    if (data.currentPassword !== 'demo123') {
      throw new Error('當前密碼錯誤');
    }
    // Mock: 不實際儲存密碼
    console.log('Password updated (mock)');
  },

  // 更新電子郵件
  async updateEmail(email: string): Promise<User> {
    await delay();
    const user = storage.get<User>(KEYS.USER);
    if (!user) throw new Error('User not found');
    
    const updatedUser = { ...user, email, isVerified: false };
    storage.set(KEYS.USER, updatedUser);
    return updatedUser;
  },

  // 獲取登入歷史
  async getLoginHistory(): Promise<Array<{
    id: string;
    device: string;
    location: string;
    ip: string;
    loginAt: Date;
  }>> {
    await delay();
    // Mock 資料
    return [
      {
        id: 'login_001',
        device: 'Chrome on Windows',
        location: '台北, 台灣',
        ip: '192.168.1.1',
        loginAt: new Date(),
      },
      {
        id: 'login_002',
        device: 'Safari on iPhone',
        location: '台北, 台灣',
        ip: '192.168.1.2',
        loginAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      },
    ];
  },

  // 登出其他裝置
  async logoutOtherDevices(): Promise<void> {
    await delay();
    console.log('Logged out other devices (mock)');
  },

  // ============ 設定 ============
  
  // 獲取設定
  async getSettings(): Promise<UserSettings> {
    await delay();
    const user = storage.get<User>(KEYS.USER);
    if (!user) throw new Error('User not found');
    return user.settings;
  },

  // 更新設定
  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    await delay();
    const user = storage.get<User>(KEYS.USER);
    if (!user) throw new Error('User not found');
    
    const updatedSettings = {
      ...user.settings,
      ...settings,
      notifications: {
        ...user.settings.notifications,
        ...settings.notifications,
      },
      display: {
        ...user.settings.display,
        ...settings.display,
      },
      privacy: {
        ...user.settings.privacy,
        ...settings.privacy,
      },
    };
    
    const updatedUser = { ...user, settings: updatedSettings };
    storage.set(KEYS.USER, updatedUser);
    return updatedSettings;
  },

  // ============ 幫助中心 ============
  
  // 獲取 FAQ
  async getFAQ(params?: {
    search?: string;
    category?: string;
  }): Promise<FAQ[]> {
    await delay();
    let faq = storage.get<FAQ[]>(KEYS.FAQ) || [];

    // 搜尋
    if (params?.search) {
      const search = params.search.toLowerCase();
      faq = faq.filter(
        item =>
          item.question.toLowerCase().includes(search) ||
          item.answer.toLowerCase().includes(search)
      );
    }

    // 分類
    if (params?.category) {
      faq = faq.filter(item => item.category === params.category);
    }

    return faq;
  },

  // 提交客服問題
  async submitContactForm(data: {
    type: string;
    subject: string;
    message: string;
  }): Promise<void> {
    await delay();
    console.log('Contact form submitted (mock):', data);
  },
};
```

---

### 5. API 資料服務（預留）（memberApiService.ts）

```typescript
// src/services/member/memberApiService.ts

import axios from 'axios';
import { API_CONFIG } from '../config';
import { User, TrackingHistory, UserSettings, FAQ } from '@/types/member';

// 創建 axios 實例
const apiClient = axios.create({
  baseURL: API_CONFIG.baseURL,
  timeout: API_CONFIG.timeout,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 請求攔截器（添加 Token）
apiClient.interceptors.request.use(
  config => {
    const token = localStorage.getItem('auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error)
);

// 響應攔截器（錯誤處理）
apiClient.interceptors.response.use(
  response => response.data,
  error => {
    // 統一錯誤處理
    if (error.response?.status === 401) {
      // Token 過期，導向登入頁
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const memberApiService = {
  // ============ 會員資訊 ============
  
  async getProfile(): Promise<User> {
    return apiClient.get('/api/member/profile');
  },

  async updateProfile(data: Partial<User>): Promise<User> {
    return apiClient.put('/api/member/profile', data);
  },

  // ============ 追蹤歷史 ============
  
  async getTrackingHistory(params?: {
    search?: string;
    filter?: string;
    sortBy?: string;
    page?: number;
    pageSize?: number;
  }): Promise<{ data: TrackingHistory[]; total: number }> {
    return apiClient.get('/api/member/tracking-history', { params });
  },

  async deleteTrackingHistory(id: string): Promise<void> {
    return apiClient.delete(`/api/member/tracking-history/${id}`);
  },

  async clearTrackingHistory(): Promise<void> {
    return apiClient.delete('/api/member/tracking-history');
  },

  // ============ 帳戶管理 ============
  
  async updatePassword(data: {
    currentPassword: string;
    newPassword: string;
  }): Promise<void> {
    return apiClient.put('/api/member/account/password', data);
  },

  async updateEmail(email: string): Promise<User> {
    return apiClient.put('/api/member/account/email', { email });
  },

  async getLoginHistory(): Promise<Array<{
    id: string;
    device: string;
    location: string;
    ip: string;
    loginAt: Date;
  }>> {
    return apiClient.get('/api/member/account/login-history');
  },

  async logoutOtherDevices(): Promise<void> {
    return apiClient.post('/api/member/account/logout-other-devices');
  },

  // ============ 設定 ============
  
  async getSettings(): Promise<UserSettings> {
    return apiClient.get('/api/member/settings');
  },

  async updateSettings(settings: Partial<UserSettings>): Promise<UserSettings> {
    return apiClient.put('/api/member/settings', settings);
  },

  // ============ 幫助中心 ============
  
  async getFAQ(params?: {
    search?: string;
    category?: string;
  }): Promise<FAQ[]> {
    return apiClient.get('/api/help/faq', { params });
  },

  async submitContactForm(data: {
    type: string;
    subject: string;
    message: string;
  }): Promise<void> {
    return apiClient.post('/api/help/contact', data);
  },
};
```

---

### 6. 統一服務介面（memberService.ts）

```typescript
// src/services/member/memberService.ts

import { isMockMode } from '../config';
import { memberMockService } from './memberMockService';
import { memberApiService } from './memberApiService';

// 根據配置選擇使用 Mock 或 API 服務
export const memberService = isMockMode() ? memberMockService : memberApiService;
```

---

### 7. 服務導出（index.ts）

```typescript
// src/services/member/index.ts

export { memberService } from './memberService';
export { memberMockService } from './memberMockService';
export { memberApiService } from './memberApiService';
```

---

### 8. Custom Hook 範例（useProfile.ts）

```typescript
// src/hooks/member/useProfile.ts

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { memberService } from '@/services/member';
import { User } from '@/types/member';

// 獲取會員資訊
export const useProfile = () => {
  return useQuery({
    queryKey: ['member', 'profile'],
    queryFn: () => memberService.getProfile(),
  });
};

// 更新會員資訊
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Partial<User>) => memberService.updateProfile(data),
    onSuccess: () => {
      // 更新快取
      queryClient.invalidateQueries({ queryKey: ['member', 'profile'] });
    },
  });
};
```

---

## 🔄 Mock 與 API 切換

### 方法一：環境變數切換

```bash
# .env.development（開發環境使用 Mock）
VITE_API_MODE=mock

# .env.production（生產環境使用 API）
VITE_API_MODE=api
VITE_API_BASE_URL=https://api.production.com
```

```typescript
// src/services/config.ts
export const API_CONFIG = {
  mode: (import.meta.env.VITE_API_MODE || 'mock') as 'mock' | 'api',
  baseURL: import.meta.env.VITE_API_BASE_URL || 'https://api.example.com',
  // ...
};
```

### 方法二：程式碼切換

```typescript
// src/services/config.ts
export const API_CONFIG = {
  // 手動切換：改為 'api' 即可使用真實 API
  mode: 'mock' as 'mock' | 'api',
  // ...
};
```

### 方法三：動態切換（開發工具）

```typescript
// src/utils/devTools.ts
export const devTools = {
  // 切換到 Mock 模式
  useMock: () => {
    API_CONFIG.mode = 'mock';
    console.log('Switched to Mock mode');
  },
  
  // 切換到 API 模式
  useApi: () => {
    API_CONFIG.mode = 'api';
    console.log('Switched to API mode');
  },
};

// 在瀏覽器 Console 中使用
// window.devTools.useMock()
// window.devTools.useApi()
```

---

## ✅ 優勢

### 1. 前後端獨立開發
- 前端不受後端進度影響
- 可以提前完成前端開發和測試
- 降低開發風險

### 2. 無縫切換
- 通過配置開關輕鬆切換 Mock 和 API
- 不需要修改業務代碼
- 降低整合成本

### 3. 易於測試
- Mock 資料可控，方便測試各種情境
- 不依賴網路，測試更穩定
- 可以模擬各種錯誤情況

### 4. 良好的可維護性
- 資料層抽象，代碼結構清晰
- Mock 和 API 實現分離，易於維護
- 統一的介面，降低學習成本

### 5. 靈活的資料持久化
- LocalStorage 模擬資料持久化
- 開發過程中資料不會丟失
- 可以手動清除資料重新開始

---

## 📝 開發流程

### 階段一：Mock 開發（當前）

1. **設計資料模型** - 定義 TypeScript 型別
2. **創建 Mock 資料** - 準備預設資料
3. **實現 Mock 服務** - 使用 LocalStorage
4. **開發 UI 組件** - 使用 Mock 服務
5. **測試功能** - 確保功能正常

### 階段二：API 整合（未來）

1. **確認 API 規格** - 與後端團隊確認
2. **實現 API 服務** - 實現 memberApiService
3. **切換到 API 模式** - 修改配置
4. **整合測試** - 測試 API 整合
5. **修復問題** - 處理整合問題

---

## ⚠️ 注意事項

### 1. 資料格式一致性
- Mock 資料格式必須與 API 返回格式一致
- 提前與後端確認資料結構
- 使用 TypeScript 確保型別安全

### 2. 錯誤處理
- Mock 服務也要模擬錯誤情況
- 確保錯誤處理代碼被測試到
- 與後端確認錯誤格式

### 3. 認證和授權
- Mock 模式可以跳過認證
- API 模式需要處理 Token
- 確保切換時不會出錯

### 4. 資料同步
- LocalStorage 資料僅存在本地
- 切換裝置或瀏覽器會丟失資料
- 提醒使用者這是開發模式

---

## 📚 參考資源

### 相關文件
- `Member_Center_Architecture.md` - 功能架構文件
- `Member_Center_Development_Plan.md` - 開發規劃文件
- `Member_Center_Planning_Summary.md` - 規劃總結報告

### 技術文件
- React Query: https://tanstack.com/query/latest
- LocalStorage API: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- Axios: https://axios-http.com/

---

## 總結

採用 Mock Data + LocalStorage 的開發方法，可以讓前端開發不受後端進度影響，同時保持代碼的可維護性和擴展性。通過資料層抽象和統一的服務介面，可以輕鬆切換 Mock 和 API 模式，降低整合成本。

### 下一步

1. ✅ 實現 Mock 資料服務
2. ✅ 開發 UI 組件
3. ✅ 測試功能
4. ⏳ 等待後端 API 完成
5. ⏳ 整合 API
6. ⏳ 測試和部署

---

**文件結束**
