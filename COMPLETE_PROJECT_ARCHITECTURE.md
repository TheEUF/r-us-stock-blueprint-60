# 美股輕鬆投 - 完整專案架構文檔

## 📋 目錄

1. [專案概述](#專案概述)
2. [技術架構](#技術架構)
3. [功能架構](#功能架構)
4. [頁面結構](#頁面結構)
5. [認證系統](#認證系統)
6. [核心功能詳解](#核心功能詳解)
7. [資料結構](#資料結構)
8. [API 整合](#api-整合)

---

## 專案概述

**專案名稱**：美股輕鬆投（US Stock Investment Platform）

**專案定位**：現代化的美股資訊分析與投資組合管理平台

**核心價值**：
- 提供直觀的介面追蹤市場動態
- 完整的投資組合管理功能
- 多樣化的選股策略
- 即時市場資訊與通知

**目標用戶**：
- 美股投資新手
- 個人投資者
- 長期投資者
- 價值投資者

---

## 技術架構

### 前端技術棧

| 技術 | 版本 | 用途 |
|------|------|------|
| React | 18.x | 前端框架 |
| TypeScript | 5.x | 類型系統 |
| Vite | 5.x | 建構工具 |
| React Router | 6.x | 路由管理 |
| TanStack Query | 5.x | 狀態管理與數據獲取 |
| Tailwind CSS | 3.x | 樣式框架 |
| shadcn/ui | - | UI 組件庫 |
| Radix UI | - | 無障礙 UI 基礎組件 |
| Recharts | 2.x | 圖表庫 |
| Lucide React | - | 圖標庫 |
| React Hook Form | 7.x | 表單管理 |
| Zod | 3.x | 數據驗證 |

### 專案結構

```
US_Stock/
├── Source_Code/                    # 應用程式源代碼
│   ├── public/                    # 靜態資源
│   │   ├── favicon.ico
│   │   └── images/
│   ├── src/
│   │   ├── components/            # React 組件
│   │   │   ├── ui/               # shadcn/ui 基礎組件
│   │   │   ├── AppSidebar.tsx    # 側邊欄
│   │   │   ├── TopBar.tsx        # 頂部導航欄
│   │   │   ├── BottomNavigation.tsx  # 底部導航（移動版）
│   │   │   ├── StockDetailPage.tsx   # 個股詳情頁面
│   │   │   ├── TradingViewChart.tsx  # TradingView 圖表
│   │   │   ├── ProfileContent.tsx    # 會員中心內容
│   │   │   ├── SettingsContent.tsx   # 設定內容
│   │   │   ├── NotificationsContent.tsx  # 通知中心內容
│   │   │   ├── InvestmentHomepage.tsx    # 首頁投資儀表板
│   │   │   ├── PortfolioEnhanced.tsx     # 庫存管理
│   │   │   ├── StrategiesContent.tsx     # 策略進場
│   │   │   ├── NewsContent.tsx           # 資訊頁面
│   │   │   └── ...
│   │   ├── contexts/              # React Context
│   │   │   └── NavigationContext.tsx  # 導航狀態管理
│   │   ├── data/                  # 模擬數據
│   │   │   ├── notificationData.ts    # 通知數據
│   │   │   └── ...
│   │   ├── hooks/                 # 自定義 Hooks
│   │   │   ├── use-mobile.ts     # 移動設備檢測
│   │   │   ├── use-toast.ts      # Toast 通知
│   │   │   ├── useStockDetail.ts # 股票詳情數據
│   │   │   ├── useWatchlist.ts   # 自選股數據
│   │   │   └── ...
│   │   ├── lib/                   # 工具函數
│   │   │   └── utils.ts
│   │   ├── pages/                 # 頁面級組件
│   │   │   ├── Index.tsx         # 首頁
│   │   │   ├── Watchlist.tsx     # 自選股
│   │   │   ├── Portfolio.tsx     # 庫存
│   │   │   ├── Strategies.tsx    # 策略進場
│   │   │   ├── News.tsx          # 資訊
│   │   │   ├── Profile.tsx       # 會員中心
│   │   │   ├── Settings.tsx      # 設定
│   │   │   ├── Notifications.tsx # 通知中心
│   │   │   ├── StockDetail.tsx   # 個股詳情
│   │   │   ├── Search.tsx        # 搜尋
│   │   │   └── ...
│   │   ├── services/              # API 服務層
│   │   │   └── README.md
│   │   ├── App.tsx                # 應用程式入口
│   │   ├── main.tsx               # React 渲染入口
│   │   └── index.css              # 全局樣式
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── eslint.config.js
├── Doc/                           # 專案文件
│   ├── System_Analysis_Document.md
│   ├── Development_Specification.md
│   └── API_Integration_Guide.md
├── todo.md                        # 待辦事項
├── README.md                      # 專案說明
└── COMPLETE_PROJECT_ARCHITECTURE.md  # 本文檔
```

---

## 功能架構

### 系統架構圖

```
┌─────────────────────────────────────────────────────────┐
│                    使用者介面層                          │
│  ┌──────────┬──────────┬──────────┬──────────┬────────┐ │
│  │  首頁    │ 自選股   │  庫存    │ 策略進場 │ 資訊   │ │
│  └──────────┴──────────┴──────────┴──────────┴────────┘ │
│  ┌──────────┬──────────┬──────────┬──────────┬────────┐ │
│  │ 個股詳情 │ 會員中心 │  設定    │ 通知中心 │ 搜尋   │ │
│  └──────────┴──────────┴──────────┴──────────┴────────┘ │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    業務邏輯層                            │
│  ┌──────────────┬──────────────┬──────────────────────┐ │
│  │ 狀態管理     │ 數據獲取     │ 導航管理             │ │
│  │ (React Query)│ (Custom Hooks)│ (NavigationContext) │ │
│  └──────────────┴──────────────┴──────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    數據服務層                            │
│  ┌──────────────┬──────────────┬──────────────────────┐ │
│  │ API Services │ Mock Data    │ Data Transformation  │ │
│  └──────────────┴──────────────┴──────────────────────┘ │
└─────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────┐
│                    外部 API 層                           │
│  ┌──────────────┬──────────────┬──────────────────────┐ │
│  │ FMP API      │ TradingView  │ 其他金融數據 API     │ │
│  └──────────────┴──────────────┴──────────────────────┘ │
└─────────────────────────────────────────────────────────┘
```

---

## 頁面結構

### 主要頁面列表

| 路由 | 頁面名稱 | 組件文件 | 說明 |
|------|---------|---------|------|
| `/` | 首頁大盤 | Index.tsx | 市場概覽、股票排行、指數走勢 |
| `/watchlist` | 自選股 | Watchlist.tsx | 自選股票管理（5個群組） |
| `/portfolio` | 庫存 | Portfolio.tsx | 投資組合管理（總覽、股票、債券、結構債） |
| `/strategies` | 策略進場 | Strategies.tsx | 多種選股策略 |
| `/financial-center` | 理財中心 | FinancialCenter.tsx | 理財顧問推薦 |
| `/news` | 資訊 | News.tsx | 市場新聞與資訊 |
| `/stock/:symbol` | 個股資訊 | StockDetail.tsx | 個股詳細資訊與圖表 |
| `/search` | 搜尋 | Search.tsx | 股票搜尋功能 |
| `/profile` | 會員中心 | Profile.tsx | 會員資訊與設定 |
| `/profile/edit` | 個人資料編輯 | ProfileEdit.tsx | 編輯個人資料 |
| `/settings` | 設定 | Settings.tsx | 應用程式設定 |
| `/change-password` | 更改密碼 | ChangePassword.tsx | 修改登入密碼 |
| `/notifications` | 通知中心 | Notifications.tsx | 系統通知與訊息 |
| `/help-center` | 幫助中心 | HelpCenter.tsx | 常見問題與客服 |
| `/product/:productId` | 產品詳情 | ProductDetail.tsx | 理財產品詳細資訊 |
| `*` | 404 頁面 | NotFound.tsx | 找不到頁面 |

---

## 認證系統

### ⚠️ 當前狀態

**目前專案尚未實現完整的認證系統**，以下為規劃中的功能：

### 規劃中的認證功能

#### 1. **使用者註冊**（未實現）

**功能需求**：
- 電子郵件註冊
- 密碼強度驗證
- 電子郵件驗證
- 使用者協議同意

**預計實現**：
- 註冊表單頁面
- 電子郵件驗證流程
- 密碼加密（bcrypt）
- JWT Token 生成

#### 2. **使用者登入**（未實現）

**功能需求**：
- 電子郵件 + 密碼登入
- 記住我功能
- 忘記密碼
- 生物辨識登入（移動版）

**預計實現**：
- 登入表單頁面
- JWT Token 驗證
- Refresh Token 機制
- Session 管理

#### 3. **第三方登入**（未實現）

**規劃支援**：
- Google OAuth
- Apple ID
- Facebook Login

#### 4. **登出功能**（部分實現）

**當前狀態**：
- UI 已實現（ProfileContent.tsx 第 60-63 行）
- 顯示確認對話框
- 實際登出邏輯待實現

**程式碼位置**：
```typescript
// ProfileContent.tsx
const handleLogout = () => {
  console.log("Logout");
  // Implement logout logic here
};
```

#### 5. **密碼管理**（部分實現）

**當前狀態**：
- 更改密碼頁面已建立（ChangePassword.tsx）
- UI 框架已完成
- 實際密碼更新邏輯待實現

**規劃功能**：
- 驗證舊密碼
- 設定新密碼
- 密碼強度檢查
- 忘記密碼重設

#### 6. **帳戶管理**（部分實現）

**當前功能**：
- 刪除帳戶 UI（SettingsContent.tsx 第 47-50 行）
- 確認對話框
- 實際刪除邏輯待實現

**程式碼位置**：
```typescript
// SettingsContent.tsx
const handleDeleteAccount = () => {
  console.log("Delete account");
  // Implement delete account logic here
};
```

### 認證系統待辦事項

根據 README.md 的規劃（第 246-251 行）：

- [ ] 實作使用者註冊功能
- [ ] 實作使用者登入功能（JWT）
- [ ] 實作密碼加密與驗證
- [ ] 實作 OAuth 第三方登入（Google、GitHub）
- [ ] 實作使用者權限管理

### 當前會員資料

目前使用的是模擬資料（ProfileContent.tsx 第 29-35 行）：

```typescript
const memberData = {
  name: "張先生",
  email: "zhang@example.com",
  membershipLevel: "basic", // "basic" | "premium"
  avatar: null,
  version: "1.0.0"
};
```

---

## 核心功能詳解

### 1. 首頁大盤

**路由**：`/`

**主要功能**：
- **市場指數概覽**
  - 道瓊指數
  - 標普 500
  - 那斯達克
  - 半導體 ETF
  - 即時報價與漲跌幅
  - 迷你走勢圖

- **股票排行榜**（4個分類頁籤）
  - 交易熱門
  - 分析師排行
  - 五力排行
  - 動能排行
  - 每個分類顯示 10 支股票
  - 包含股票代碼、名稱、價格、漲跌幅、評分

- **導航記憶功能**
  - 記住使用者選擇的排行頁籤
  - 從個股返回時自動恢復到原頁籤

**技術實現**：
- 組件：`InvestmentHomepage.tsx`
- 狀態管理：`NavigationContext`
- 數據獲取：React Query

---

### 2. 自選股

**路由**：`/watchlist`

**主要功能**：
- **5個自選股群組**
  - 群組一到群組五
  - 每個群組獨立管理
  - 群組間可切換

- **股票管理**
  - 新增股票到群組
  - 移除股票
  - 查看即時報價
  - 查看漲跌幅

- **導航記憶功能**
  - 記住使用者所在的群組
  - 從個股返回時自動恢復到原群組

**技術實現**：
- 頁面：`Watchlist.tsx`
- Hook：`useWatchlist.ts`
- 狀態管理：`NavigationContext`
- 自動更新：已關閉（避免圖表閃爍）

**特殊處理**：
- 原本有 30 秒自動更新價格功能
- 已註解移除以避免觸發圖表重新渲染

---

### 3. 庫存（投資組合）

**路由**：`/portfolio`

**主要功能**：
- **4個頁籤**
  - 總覽：資產總覽與績效
  - 股票：股票持倉明細
  - 債券：債券持倉明細
  - 結構債：結構債持倉明細

- **總覽頁籤**
  - 總現值
  - 總成本
  - 總損益
  - 損益百分比

- **股票頁籤**
  - 持股列表
  - 股數
  - 參考價
  - 成本均價
  - 損益金額與百分比
  - 編輯/刪除功能

- **導航記憶功能**
  - 記住使用者所在的頁籤
  - 從個股返回時自動恢復到原頁籤

**技術實現**：
- 頁面：`Portfolio.tsx`
- 組件：`PortfolioEnhanced.tsx`
- 子組件：`PortfolioStocksList.tsx`
- 狀態管理：`NavigationContext`

---

### 4. 策略進場

**路由**：`/strategies`

**主要功能**：
- **多種選股策略**
  - 分析師選股
  - 季節性選股
  - 五力選股
  - 財報選股
  - 動能選股
  - 投資大師
  - ETF

- **策略詳情**
  - 策略說明
  - 符合條件的股票列表
  - 篩選條件

**技術實現**：
- 頁面：`Strategies.tsx`
- 組件：`StrategiesContent.tsx`

---

### 5. 理財中心

**路由**：`/financial-center`

**主要功能**：
- 理財顧問推薦
- 理財產品介紹
- 投資建議

**技術實現**：
- 頁面：`FinancialCenter.tsx`
- 組件：`AdvisorRecommendations.tsx`

---

### 6. 資訊

**路由**：`/news`

**主要功能**：
- 市場新聞
- 公司公告
- 分析報告
- 新聞分類

**技術實現**：
- 頁面：`News.tsx`
- 組件：`NewsContent.tsx`

---

### 7. 個股資訊

**路由**：`/stock/:symbol`

**主要功能**：
- **8個頁籤**
  - 走勢：TradingView 圖表
  - 基本資料：公司基本資訊
  - 財報：財務報表
  - 季配息：股息資訊
  - 分析師：分析師評級
  - 五力：五力分析
  - 概念股：相關概念股
  - 新聞：相關新聞

- **TradingView 圖表**
  - 完整的 K 線圖
  - 技術指標
  - 繪圖工具
  - 隱藏左側工具列
  - 不自動更新（避免閃爍）
  - 技術指標永久保留

- **圖表優化**
  - 使用 React.memo 避免不必要的重新渲染
  - 使用 useMemo 穩定 props
  - 只在股票代碼改變時重建圖表
  - 關閉所有自動更新機制

**技術實現**：
- 頁面：`StockDetail.tsx`
- 組件：`StockDetailPage.tsx`
- 圖表組件：`TradingViewChart.tsx`
- Hook：`useStockDetail.ts`
- 自動更新：完全關閉

**特殊優化**：
```typescript
// useStockDetail.ts - 已關閉自動更新
staleTime: Infinity,
refetchInterval: false,
refetchOnWindowFocus: false,

// useWatchlist.ts - 已移除 30 秒定時器
// useEffect 已註解
```

---

### 8. 搜尋

**路由**：`/search`

**主要功能**：
- 股票搜尋
- 搜尋建議
- 搜尋歷史
- 熱門搜尋

**技術實現**：
- 頁面：`Search.tsx`

---

### 9. 會員中心

**路由**：`/profile`

**主要功能**：
- **會員資訊卡片**
  - 大頭照管理
    - 拍照上傳（移動版）
    - 從相簿選擇
    - 移除照片
  - 會員姓名
  - 會員等級徽章
    - 一般會員（basic）
    - 高級會員（premium）
  - 升級會員按鈕（一般會員限定）

- **功能選單**（4個功能）
  - 個人資料編輯 → `/profile/edit`
  - 訂閱管理 → `/profile/subscription`
  - 隱私權條款 → `/profile/privacy`
  - 免責聲明 → `/profile/disclaimer`

- **系統資訊**
  - 版本號：1.0.0

- **登出功能**
  - 登出按鈕
  - 確認對話框
  - 登出邏輯（待實現）

**技術實現**：
- 頁面：`Profile.tsx`
- 組件：`ProfileContent.tsx`
- 會員資料：模擬數據

---

### 10. 設定

**路由**：`/settings`

**主要功能**：
- **安全設定**
  - 生物辨識登入
    - 指紋辨識
    - 臉部辨識
    - 開關切換

- **推播通知設定**
  - 全部推播（總開關）
  - 自選股訊息推播
  - 大盤訊息推播
  - 理財訊息推播
  - 智能聯動邏輯

- **帳戶管理**
  - 更改密碼 → `/change-password`
  - 刪除帳戶（危險操作）
    - 確認對話框
    - 不可復原警告

**技術實現**：
- 頁面：`Settings.tsx`
- 組件：`SettingsContent.tsx`

---

### 11. 通知中心

**路由**：`/notifications`

**主要功能**：
- **5個分類頁籤**
  - 全部：顯示所有通知
  - 重大事件：重要市場事件
  - 自選漲跌：自選股價格異動
  - 大盤漲跌：市場指數動態
  - 理財訊息：理財建議與通知

- **通知類型**
  - 財報公告
  - 股價異動
  - 大盤動態
  - 重大事件
  - 理財建議

- **通知功能**
  - 未讀標記（藍色圓點）
  - 日期分組顯示
  - 點擊跳轉
  - 空狀態顯示

**技術實現**：
- 頁面：`Notifications.tsx`
- 組件：`NotificationsContent.tsx`
- 數據：`notificationData.ts`
- 通知數量：13 則模擬通知

---

### 12. 幫助中心

**路由**：`/help-center`

**主要功能**：
- **常見問題（FAQ）**
  - 如何新增自選股票？
  - 如何查看股票詳情？
  - 如何升級會員？
  - 忘記密碼怎麼辦？

- **聯絡我們**
  - 線上客服（24小時）
  - 客服專線：02-1234-5678
  - 客服信箱：support@example.com

**技術實現**：
- 頁面：`HelpCenter.tsx`

---

## 資料結構

### 通知資料結構

```typescript
interface Notification {
  id: string;              // 通知唯一識別碼
  title: string;           // 通知標題
  content: string;         // 通知內容
  category: NotificationCategory;  // 分類
  date: string;            // 日期
  time: string;            // 時間
  isUnread: boolean;       // 是否未讀
  url?: string;            // 可選的連結
}

type NotificationCategory = 
  | "major"      // 重大事件
  | "watchlist"  // 自選漲跌
  | "market"     // 大盤漲跌
  | "earnings"   // 財報公告
  | "financial"; // 理財訊息
```

### 會員資料結構

```typescript
interface MemberData {
  name: string;              // 會員姓名
  email: string;             // 電子郵件
  membershipLevel: "basic" | "premium";  // 會員等級
  avatar: string | null;     // 大頭照
  version: string;           // 版本號
}
```

### 導航狀態結構

```typescript
interface NavigationState {
  [path: string]: {
    activeGroup?: string;      // 自選股群組
    activeSegment?: string;    // 庫存頁籤
    activeCategory?: string;   // 首頁排行頁籤
    scrollPosition?: number;   // 滾動位置
  };
}
```

---

## API 整合

### 當前狀態

**目前使用模擬數據**，尚未整合真實 API。

### 規劃整合的 API

#### 1. FMP API（Financial Modeling Prep）

**市場數據**：
- Stock Quote API（股票即時報價）
- Index Quote API（指數報價）
- Most Active Stocks API（成交量最大）
- Stock Market Gainers API（漲幅最大）
- Stock Market Losers API（跌幅最大）

**股票資訊**：
- Company Profile API（公司基本資料）
- Key Metrics API（關鍵財務指標）

**歷史價格**：
- Historical Price Full API（完整歷史價格）
- Intraday Price API（盤中價格）

**財務報表**：
- Balance Sheet Statement API（資產負債表）
- Income Statement API（損益表）
- Cash Flow Statement API（現金流量表）

**分析師評級**：
- Grades Consensus API（分析師評級共識）
- Price Target Consensus API（目標價共識）

#### 2. TradingView Widget

**當前狀態**：已整合

**功能**：
- 完整的 K 線圖
- 技術指標
- 繪圖工具
- 多時間週期

**配置**：
```typescript
{
  symbol: "NASDAQ:AAPL",
  interval: "D",
  theme: "light",
  hide_side_toolbar: true,  // 隱藏左側工具列
  // ... 其他配置
}
```

---

## 導航系統

### NavigationContext

**功能**：
- 保存頁面狀態
- 恢復頁面狀態
- 跨頁面狀態管理

**使用方式**：
```typescript
const { savePageState, getPageState } = useNavigation();

// 保存狀態
savePageState('/watchlist', { activeGroup: 'group3' });

// 讀取狀態
const savedState = getPageState('/watchlist');
```

### 導航記憶功能

**已實現的頁面**：
1. ✅ 首頁股票排行（記住排行頁籤）
2. ✅ 自選股（記住群組）
3. ✅ 庫存（記住頁籤）

**實現邏輯**：
```typescript
// 1. 頁面載入時恢復狀態
useEffect(() => {
  const savedState = getPageState('/watchlist');
  if (savedState?.activeGroup) {
    setActiveGroup(savedState.activeGroup);
  }
}, []);

// 2. 狀態改變時保存
useEffect(() => {
  savePageState('/watchlist', { activeGroup });
}, [activeGroup]);

// 3. 點擊個股時保存當前狀態
const handleStockClick = (symbol: string) => {
  savePageState('/watchlist', { activeGroup });
  navigate(`/stock/${symbol}`);
};
```

---

## 響應式設計

### 斷點設計

使用 `useIsMobile` Hook 檢測設備類型：

```typescript
const isMobile = useIsMobile();
```

### 移動版特性

- 底部導航欄（BottomNavigation）
- 簡化的側邊欄
- 觸控優化的 UI
- 手勢支援

### 桌面版特性

- 側邊欄導航（AppSidebar）
- 頂部導航欄（TopBar）
- 更大的顯示區域
- 滑鼠懸停效果

---

## 效能優化

### 已實現的優化

1. **React.memo**
   - TradingViewChart 組件
   - 避免不必要的重新渲染

2. **useMemo**
   - 穩定 props 引用
   - 避免觸發子組件更新

3. **關閉自動更新**
   - useStockDetail: staleTime = Infinity
   - useWatchlist: 移除 30 秒定時器
   - 避免圖表閃爍

4. **React Query 快取**
   - 自動快取 API 響應
   - 減少重複請求

### 待優化項目

- [ ] 程式碼分割（Code Splitting）
- [ ] 懶加載（Lazy Loading）
- [ ] 圖片優化（WebP、壓縮）
- [ ] Service Worker（PWA）
- [ ] API 請求批次處理

---

## 待開發功能

### 高優先級

1. **認證系統**
   - 使用者註冊
   - 使用者登入
   - JWT Token 驗證
   - 密碼管理

2. **API 整合**
   - FMP API 串接
   - 數據轉換邏輯
   - 錯誤處理

3. **後端開發**
   - RESTful API
   - 資料庫設計
   - 使用者系統

### 中優先級

1. **功能完善**
   - 投資組合編輯
   - 自選股管理
   - 通知推播

2. **UI/UX 優化**
   - 載入狀態
   - 錯誤提示
   - 動畫效果

### 低優先級

1. **進階功能**
   - 深色模式
   - 多語言支援
   - 匯出功能

2. **測試**
   - 單元測試
   - 整合測試
   - E2E 測試

---

## 版本資訊

**當前版本**：1.0.0

**最後更新**：2025-10-28

**維護狀態**：開發中

---

## 總結

這是一個功能完整、架構清晰的美股投資平台。目前前端功能已基本完成，包含：

✅ **已完成**：
- 完整的 UI 界面
- 響應式設計
- 導航記憶功能
- TradingView 圖表整合
- 通知系統
- 會員中心
- 設定頁面

⏳ **進行中**：
- API 整合
- 數據串接

🔜 **待開發**：
- 認證系統
- 後端開發
- 資料庫設計
- 測試

整體專案架構清晰，代碼組織良好，為後續開發奠定了堅實的基礎。
