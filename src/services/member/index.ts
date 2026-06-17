// 會員服務統一介面（自動選擇 Mock 或 API）

import { isMockMode } from '../config';
import { memberMockService } from './memberMockService';
import { memberApiService } from './memberApiService';

// 根據配置自動選擇 Mock 或 API 服務
export const memberService = isMockMode() ? memberMockService : memberApiService;

// 導出型別
export type { 
  User, 
  TrackingHistory, 
  FAQ, 
  UserSettings,
  ContactForm,
  MemberLevel,
  NotificationSettings,
  DisplaySettings,
  PrivacySettings,
} from '@/types/member';
