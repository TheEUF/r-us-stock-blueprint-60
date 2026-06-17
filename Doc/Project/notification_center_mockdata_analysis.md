# 通知中心 MockData 分析報告
## 資料架構評估與建議

**評估日期**: 2025-11-02  
**評估者**: Manus AI  
**評估對象**: 通知中心 MockData JSON 資料架構

---

## ✅ 現況評估

### 結論: 已完成基礎架構 ✅

**完成度**: 70%  
**狀態**: 基礎架構完整，但需要擴充和優化

---

## 📊 現有資料架構

### 1. TypeScript 型別定義

```typescript
export type NotificationCategory = "major" | "watchlist" | "market" | "earnings" | "financial";

export interface Notification {
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  date: string;
  time: string;
  isUnread: boolean;
  url?: string;
}
```

---

### 2. MockData 資料

**檔案位置**: `src/data/notificationData.ts`

**資料數量**: 13 筆通知

**分類統計**:
| 分類 | 數量 | 百分比 |
|------|------|--------|
| earnings (財報公告) | 4 | 30.8% |
| watchlist (自選漲跌) | 3 | 23.1% |
| financial (理財訊息) | 3 | 23.1% |
| major (重大事件) | 2 | 15.4% |
| market (大盤動態) | 2 | 15.4% |
| **總計** | **13** | **100%** |

---

## ✅ 優點分析

### 1. 型別定義完整 ✅

**優勢**:
- ✅ 使用 TypeScript 嚴格型別
- ✅ 清晰的 Category 分類
- ✅ 完整的欄位定義
- ✅ 可選欄位 (url) 設計合理

---

### 2. 資料結構清晰 ✅

**優勢**:
- ✅ 欄位命名語義化
- ✅ 日期和時間分開儲存
- ✅ 已讀/未讀狀態管理
- ✅ 支援外部連結

---

### 3. 分類設計合理 ✅

**5 個分類**:
1. **major** (重大事件) - 重要市場事件
2. **watchlist** (自選漲跌) - 自選股票異動
3. **market** (大盤動態) - 市場指數變化
4. **earnings** (財報公告) - 公司財報發佈
5. **financial** (理財訊息) - 理財建議和提醒

**優勢**:
- ✅ 涵蓋主要通知類型
- ✅ 分類清晰不重疊
- ✅ 符合投資者需求

---

### 4. MockData 內容豐富 ✅

**優勢**:
- ✅ 13 筆資料涵蓋所有分類
- ✅ 內容真實且具體
- ✅ 時間跨度合理（3-4 天）
- ✅ 已讀/未讀狀態多樣化

---

## ⚠️ 需要改進的地方

### 1. 缺少欄位 ⚠️

#### 建議新增欄位:

```typescript
export interface Notification {
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  date: string;
  time: string;
  isUnread: boolean;
  url?: string;
  
  // 建議新增的欄位
  stockSymbol?: string;        // 相關股票代碼 (如 "AAPL")
  priority?: "high" | "medium" | "low";  // 優先級
  actionType?: "info" | "alert" | "warning";  // 動作類型
  imageUrl?: string;           // 通知圖片 URL
  timestamp?: number;          // Unix 時間戳 (方便排序)
  readAt?: string;             // 已讀時間
  source?: string;             // 通知來源 (如 "FMP API")
  metadata?: {                 // 額外元數據
    priceChange?: number;      // 價格變動
    percentChange?: number;    // 百分比變動
    volume?: number;           // 成交量
    [key: string]: any;
  };
}
```

**理由**:
- `stockSymbol`: 方便連結到股票詳情頁
- `priority`: 支援優先級排序和顯示
- `actionType`: 不同類型的視覺呈現
- `imageUrl`: 增強視覺效果
- `timestamp`: 精確的時間排序
- `readAt`: 追蹤已讀時間
- `source`: 數據來源追蹤
- `metadata`: 靈活的擴展性

---

### 2. 日期格式不統一 ⚠️

**當前格式**:
```typescript
date: "2025/08/07 星期四"
time: "14:30"
```

**問題**:
- ❌ 包含中文（不利於國際化）
- ❌ 無法直接用於 Date 物件
- ❌ 排序需要額外處理

**建議改進**:
```typescript
// 方案 1: ISO 8601 格式
timestamp: "2025-08-07T14:30:00Z"
date: "2025-08-07"
time: "14:30"

// 方案 2: Unix 時間戳
timestamp: 1723027800000  // 毫秒
date: "2025-08-07"
time: "14:30"

// 方案 3: 同時提供兩種格式
timestamp: 1723027800000
dateTime: "2025-08-07T14:30:00Z"
displayDate: "2025/08/07 星期四"  // 僅用於顯示
displayTime: "14:30"
```

**推薦**: 方案 3（最靈活）

---

### 3. 缺少分頁和篩選支援 ⚠️

**當前狀況**:
- 所有通知一次性載入
- 無分頁機制
- 無時間範圍篩選

**建議改進**:
```typescript
export interface NotificationFilter {
  category?: NotificationCategory | "all";
  startDate?: string;
  endDate?: string;
  isUnread?: boolean;
  priority?: "high" | "medium" | "low";
  stockSymbol?: string;
  page?: number;
  pageSize?: number;
}

export interface NotificationResponse {
  notifications: Notification[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
}
```

---

### 4. 缺少通知動作 ⚠️

**當前狀況**:
- 只能點擊通知
- 無法標記已讀/未讀
- 無法刪除通知
- 無法設定通知偏好

**建議新增**:
```typescript
export interface NotificationActions {
  markAsRead: (id: string) => void;
  markAsUnread: (id: string) => void;
  markAllAsRead: (category?: NotificationCategory) => void;
  deleteNotification: (id: string) => void;
  deleteAllRead: () => void;
  getUnreadCount: (category?: NotificationCategory) => number;
}
```

---

## 🎯 建議的完整資料架構

### 1. 增強型 Notification 介面

```typescript
export type NotificationCategory = 
  | "major"      // 重大事件
  | "watchlist"  // 自選漲跌
  | "market"     // 大盤動態
  | "earnings"   // 財報公告
  | "financial"; // 理財訊息

export type NotificationPriority = "high" | "medium" | "low";
export type NotificationActionType = "info" | "alert" | "warning" | "success";

export interface Notification {
  // 基本資訊
  id: string;
  title: string;
  content: string;
  category: NotificationCategory;
  
  // 時間資訊
  timestamp: number;              // Unix 時間戳 (毫秒)
  dateTime: string;               // ISO 8601 格式
  displayDate: string;            // 顯示用日期 (如 "2025/08/07 星期四")
  displayTime: string;            // 顯示用時間 (如 "14:30")
  
  // 狀態資訊
  isUnread: boolean;
  readAt?: number;                // 已讀時間戳
  priority: NotificationPriority;
  actionType: NotificationActionType;
  
  // 相關資訊
  stockSymbol?: string;           // 相關股票代碼
  url?: string;                   // 外部連結
  imageUrl?: string;              // 通知圖片
  source: string;                 // 通知來源
  
  // 擴展資訊
  metadata?: {
    priceChange?: number;         // 價格變動
    percentChange?: number;       // 百分比變動
    currentPrice?: number;        // 當前價格
    volume?: number;              // 成交量
    eps?: number;                 // EPS
    revenue?: number;             // 營收
    [key: string]: any;
  };
}
```

---

### 2. 篩選和分頁介面

```typescript
export interface NotificationFilter {
  category?: NotificationCategory | "all";
  startDate?: string;
  endDate?: string;
  isUnread?: boolean;
  priority?: NotificationPriority;
  actionType?: NotificationActionType;
  stockSymbol?: string;
  searchKeyword?: string;
  page: number;
  pageSize: number;
}

export interface NotificationResponse {
  notifications: Notification[];
  total: number;
  page: number;
  pageSize: number;
  hasMore: boolean;
  unreadCount: number;
  unreadCountByCategory: Record<NotificationCategory, number>;
}
```

---

### 3. 通知設定介面

```typescript
export interface NotificationSettings {
  // 分類開關
  enabledCategories: NotificationCategory[];
  
  // 自選股通知設定
  watchlistSettings: {
    priceChangeThreshold: number;      // 價格變動閾值 (%)
    volumeChangeThreshold: number;     // 成交量變動閾值 (%)
    enablePriceAlert: boolean;
    enableVolumeAlert: boolean;
  };
  
  // 財報通知設定
  earningsSettings: {
    enableEarningsAlert: boolean;
    enableEPSAlert: boolean;
    epsChangeThreshold: number;        // EPS 變動閾值 (%)
  };
  
  // 大盤通知設定
  marketSettings: {
    enableMarketAlert: boolean;
    indexChangeThreshold: number;      // 指數變動閾值 (%)
  };
  
  // 通知偏好
  preferences: {
    enablePushNotification: boolean;   // 推送通知
    enableEmailNotification: boolean;  // 郵件通知
    quietHoursStart?: string;          // 靜音時段開始 (如 "22:00")
    quietHoursEnd?: string;            // 靜音時段結束 (如 "08:00")
  };
}
```

---

## 📝 建議的 MockData 範例

```typescript
export const enhancedMockNotifications: Notification[] = [
  {
    id: "1",
    title: "【財報公告通知】AMD 公布 EPS 0.50 美元，高於預期 78.57%",
    content: "AMD 第三季財報表現亮眼，營收達 68.2 億美元，年增 18%，超出分析師預期。",
    category: "earnings",
    timestamp: 1723027800000,
    dateTime: "2025-08-07T14:30:00Z",
    displayDate: "2025/08/07 星期四",
    displayTime: "14:30",
    isUnread: true,
    priority: "high",
    actionType: "success",
    stockSymbol: "AMD",
    source: "FMP API",
    metadata: {
      eps: 0.50,
      expectedEps: 0.28,
      revenue: 6820000000,
      revenueGrowth: 18.0
    }
  },
  {
    id: "2",
    title: "【股價異動通知】AAPL 今日上漲 +5.2%",
    content: "蘋果股價今日大漲，受惠於新款 iPhone 銷售數據樂觀，盤中最高觸及 $185.50。",
    category: "watchlist",
    timestamp: 1723017900000,
    dateTime: "2025-08-07T11:45:00Z",
    displayDate: "2025/08/07 星期四",
    displayTime: "11:45",
    isUnread: true,
    priority: "high",
    actionType: "alert",
    stockSymbol: "AAPL",
    url: "/stock/AAPL",
    source: "Price Monitor",
    metadata: {
      currentPrice: 185.50,
      priceChange: 9.15,
      percentChange: 5.2,
      volume: 52000000
    }
  },
  // ... 更多通知
];
```

---

## 🎯 實作優先級

### 🔴 高優先級（必須實作）

1. ✅ **新增 timestamp 欄位** - 精確時間排序
2. ✅ **新增 stockSymbol 欄位** - 連結股票詳情
3. ✅ **新增 priority 欄位** - 優先級管理
4. ✅ **統一日期格式** - ISO 8601 + 顯示格式
5. ✅ **新增 metadata 欄位** - 擴展性

---

### 🟡 中優先級（建議實作）

1. 🟡 **分頁機制** - NotificationResponse 介面
2. 🟡 **篩選功能** - NotificationFilter 介面
3. 🟡 **通知動作** - markAsRead, delete 等
4. 🟡 **未讀計數** - 各分類的未讀數量

---

### 🟢 低優先級（未來優化）

1. 🟢 **通知設定** - NotificationSettings 介面
2. 🟢 **推送通知** - Web Push API 整合
3. 🟢 **郵件通知** - 後端整合
4. 🟢 **靜音時段** - 時間範圍設定

---

## 📊 完成度評估

| 項目 | 當前狀態 | 建議狀態 | 完成度 |
|------|---------|---------|--------|
| 基本型別定義 | ✅ 完成 | ✅ 完成 | 100% |
| MockData 資料 | ✅ 完成 | ✅ 完成 | 100% |
| 分類設計 | ✅ 完成 | ✅ 完成 | 100% |
| 時間格式 | ⚠️ 需改進 | ✅ 完成 | 60% |
| 擴展欄位 | ❌ 缺少 | ✅ 完成 | 30% |
| 分頁機制 | ❌ 缺少 | ✅ 完成 | 0% |
| 篩選功能 | ❌ 缺少 | ✅ 完成 | 0% |
| 通知動作 | ❌ 缺少 | ✅ 完成 | 0% |
| 通知設定 | ❌ 缺少 | ✅ 完成 | 0% |
| **整體完成度** | **70%** | **100%** | **70%** |

---

## 🎉 總結

### 現況

✅ **基礎架構完整** - 型別定義清晰，MockData 資料豐富  
⚠️ **需要擴充** - 缺少進階功能和擴展性設計  
🎯 **可以開始開發** - 基礎功能可以立即開始實作

---

### 建議行動

1. **立即開始** - 使用現有架構開始開發基礎功能
2. **逐步擴充** - 按優先級新增欄位和功能
3. **保持彈性** - 設計時考慮未來擴展性

---

### 預計時程

| 階段 | 內容 | 時間 |
|------|------|------|
| 第 1 週 | 基礎功能開發（使用現有架構） | 5 天 |
| 第 2 週 | 擴充欄位和進階功能 | 5 天 |
| 第 3 週 | 測試、優化、文檔 | 4 天 |

---

**評估結論**: 通知中心 MockData 已完成基礎架構（70%），可以立即開始開發，並在開發過程中逐步擴充功能。✅

---

**評估完成！** 🎉

