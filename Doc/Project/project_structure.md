# US_Stock 專案目錄結構

## 專案根目錄

```
US_Stock/
├── Source_Code/              # 應用程式源代碼主目錄
├── Doc/                      # 專案文件（大寫）
├── doc/                      # 專案文件（小寫）
├── README.md                 # 專案說明文件
└── basic_info_api_analysis.md # API 基本資訊分析
```

## Source_Code/ - 源代碼目錄

### 配置檔案
```
Source_Code/
├── package.json              # 專案依賴與腳本配置
├── vite.config.ts            # Vite 建構工具配置
├── tailwind.config.ts        # Tailwind CSS 配置
├── tsconfig.json             # TypeScript 主配置
├── tsconfig.app.json         # TypeScript 應用配置
├── tsconfig.node.json        # TypeScript Node 配置
├── eslint.config.js          # ESLint 代碼檢查配置
├── postcss.config.js         # PostCSS 配置
├── components.json           # shadcn/ui 元件配置
├── vercel.json               # Vercel 部署配置
├── .env                      # 環境變數
├── .env.example              # 環境變數範例
├── .gitignore                # Git 忽略檔案配置
└── robots.txt                # 搜尋引擎爬蟲配置
```

### 靜態資源
```
Source_Code/
├── public/                   # 公開靜態資源
│   ├── avatars/             # 使用者頭像圖片
│   ├── favicon.png          # 網站圖示
│   ├── placeholder.svg      # 佔位圖
│   └── 404.html             # 404 錯誤頁面
└── pic/                     # 其他圖片資源
```

### src/ - 源代碼核心目錄

#### 應用程式入口
```
src/
├── main.tsx                  # React 應用程式渲染入口
├── App.tsx                   # 應用程式主元件（路由配置）
├── index.css                 # 全域樣式
└── vite-env.d.ts            # Vite 環境類型定義
```

#### src/components/ - React 元件

**頁面級元件（60+ 個）**
```
components/
├── InvestmentHomepage.tsx         # 投資首頁
├── PortfolioEnhanced.tsx          # 增強版投資組合
├── PortfolioContent.tsx           # 投資組合內容
├── PortfolioTable.tsx             # 投資組合表格
├── PortfolioTableView.tsx         # 投資組合表格視圖
├── PortfolioSummaryCard.tsx       # 投資組合摘要卡片
├── PortfolioCircularSummary.tsx   # 投資組合圓形摘要
├── WatchlistPortfolioContent.tsx  # 觀察名單組合內容
├── WatchlistTable.tsx             # 觀察名單表格
├── WatchlistTableView.tsx         # 觀察名單表格視圖
├── WatchlistMobileList.tsx        # 觀察名單行動版列表
├── EmptyWatchlist.tsx             # 空觀察名單
├── StockDetailPage.tsx            # 股票詳情頁面
├── StrategiesContent.tsx          # 策略內容
└── ...
```

**選股策略元件**
```
components/
├── AnalystStockList.tsx           # 分析師選股列表
├── SeasonalStockList.tsx          # 季節性選股列表
├── FiveForcesStockList.tsx        # 五力選股列表
├── FinancialStockList.tsx         # 財報選股列表
├── MomentumStockList.tsx          # 動能選股列表
├── MomentumStockItem.tsx          # 動能股票項目
├── MomentumScreener.tsx           # 動能篩選器
├── InstitutionalStockList.tsx     # 機構持股列表
├── ETFStockList.tsx               # ETF 列表
├── PopularStockList.tsx           # 熱門股票列表
└── MostActiveStocksList.tsx       # 最活躍股票列表
```

**市場數據元件**
```
components/
├── MarketIndicesSection.tsx       # 市場指數區塊
├── MarketIndexCard.tsx            # 市場指數卡片
├── RealtimeMarketIndexCard.tsx    # 即時市場指數卡片
├── RealtimeDemo.tsx               # 即時數據展示
├── MiniChart.tsx                  # 迷你圖表
└── MiniLineChart.tsx              # 迷你折線圖
```

**股票詳情元件**
```
components/
├── BasicInfoContent.tsx           # 基本資訊內容
├── FinancialInfoContent.tsx       # 財務資訊內容
├── MonthlyStatsContent.tsx        # 月度統計內容
├── AnalystOpinionContent.tsx      # 分析師意見內容
├── StockCalendarContent.tsx       # 股票行事曆內容
├── StockNewsContent.tsx           # 股票新聞內容
├── NewsContent.tsx                # 新聞內容
├── StockETFContent.tsx            # 股票 ETF 內容
├── StockInstitutionalContent.tsx  # 股票機構內容
├── DividendContent.tsx            # 股利內容
├── DividendActivitiesContent.tsx  # 股利活動內容
├── RiverChartContent.tsx          # 河流圖內容
└── TradingViewChart.tsx           # TradingView 圖表
```

**投資組合管理元件**
```
components/
├── AddStockModal.tsx              # 新增股票彈窗
├── AddStockPage.tsx               # 新增股票頁面
├── EditStockModal.tsx             # 編輯股票彈窗
├── EditStockPage.tsx              # 編輯股票頁面
├── DeleteStockDialog.tsx          # 刪除股票對話框
└── StockListItem.tsx              # 股票列表項目
```

**機構投資元件**
```
components/
├── InstitutionCard.tsx            # 機構卡片
├── InstitutionHoldings.tsx        # 機構持股
├── InstitutionSelector.tsx        # 機構選擇器
└── AdvisorRecommendations.tsx     # 顧問推薦
```

**導航與佈局元件**
```
components/
├── AppSidebar.tsx                 # 應用側邊欄
├── OverviewSidebar.tsx            # 概覽側邊欄
├── ProfileSidebar.tsx             # 個人資料側邊欄
├── TopBar.tsx                     # 頂部導航欄
├── BottomNavigation.tsx           # 底部導航（行動版）
└── SearchDropdown.tsx             # 搜尋下拉選單
```

**使用者相關元件**
```
components/
├── ProfileContent.tsx             # 個人資料內容
├── ProfileEditContent.tsx         # 個人資料編輯內容
├── SettingsContent.tsx            # 設定內容
├── ChangePasswordContent.tsx      # 變更密碼內容
├── NotificationsContent.tsx       # 通知內容
└── SuccessOverlay.tsx             # 成功覆蓋層
```

**其他元件**
```
components/
├── MobileStockCard.tsx            # 行動版股票卡片
├── FiveForcesRadarChart.tsx       # 五力雷達圖
├── CompanyDescriptionModal.tsx    # 公司描述彈窗
└── ui/                            # shadcn/ui 基礎元件庫
    ├── button.tsx
    ├── card.tsx
    ├── dialog.tsx
    ├── input.tsx
    ├── table.tsx
    ├── tabs.tsx
    ├── select.tsx
    ├── toast.tsx
    ├── sidebar.tsx
    └── ... (40+ UI 元件)
```

#### src/pages/ - 頁面元件

```
pages/
├── Index.tsx                 # 首頁（投資儀表板）
├── Portfolio.tsx             # 投資組合頁面
├── Watchlist.tsx             # 觀察名單頁面
├── WatchlistPortfolio.tsx    # 觀察名單組合頁面
├── Strategies.tsx            # 策略選股頁面
├── StockDetail.tsx           # 股票詳情頁面
├── Search.tsx                # 搜尋頁面
├── News.tsx                  # 新聞頁面
├── FinancialCenter.tsx       # 理財中心頁面
├── ProductDetail.tsx         # 產品詳情頁面
├── Profile.tsx               # 個人資料頁面
├── ProfileEdit.tsx           # 個人資料編輯頁面
├── Settings.tsx              # 設定頁面
├── ChangePassword.tsx        # 變更密碼頁面
├── Notifications.tsx         # 通知頁面
├── DividendActivities.tsx    # 股利活動頁面
├── HelpCenter.tsx            # 幫助中心頁面
└── NotFound.tsx              # 404 頁面
```

#### src/contexts/ - React Context

```
contexts/
└── NavigationContext.tsx     # 導航狀態管理
```

#### src/hooks/ - 自定義 Hooks

```
hooks/
├── use-mobile.tsx            # 行動裝置偵測
├── use-toast.ts              # Toast 通知
├── useMarketChart.ts         # 市場圖表數據
├── useMarketIndices.ts       # 市場指數數據
├── useMostActiveStocks.ts    # 最活躍股票數據
├── useRealtimeData.ts        # 即時數據
├── useStockDetail.ts         # 股票詳情數據
└── useStockSearch.ts         # 股票搜尋
```

#### src/data/ - 模擬數據

```
data/
├── mockData.ts               # 通用模擬數據
├── portfolioData.ts          # 投資組合數據
├── analystData.ts            # 分析師數據
├── financialData.ts          # 財務數據
├── fiveForcesData.ts         # 五力分析數據
├── momentumData.ts           # 動能數據
├── seasonalData.ts           # 季節性數據
├── popularData.ts            # 熱門股票數據
├── etfData.ts                # ETF 數據
├── institutionalData.ts      # 機構投資數據
├── institutions.ts           # 機構列表
├── holdings.ts               # 持股數據
├── newsData.ts               # 新聞數據
├── notificationData.ts       # 通知數據
├── announcementData.ts       # 公告數據
└── stockLookup.ts            # 股票查詢數據
```

#### src/services/ - API 服務層

```
services/
├── README.md                 # 服務層說明文件
├── index.ts                  # 服務層入口
├── apiConfig.ts              # API 配置
├── StockService.ts           # 股票服務
├── stockQuoteService.ts      # 股票報價服務
├── stockDetailService.ts     # 股票詳情服務
├── marketDataService.ts      # 市場數據服務
├── mostActiveService.ts      # 最活躍股票服務
├── financialService.ts       # 財務數據服務
├── analystService.ts         # 分析師服務
├── keyMetricsService.ts      # 關鍵指標服務
└── searchService.ts          # 搜尋服務
```

#### src/models/ - 數據模型

```
models/
├── index.ts                  # 模型入口
├── stock.ts                  # 股票模型
├── analyst.ts                # 分析師模型
└── financial.ts              # 財務模型
```

#### src/lib/ - 工具函數

```
lib/
└── utils.ts                  # 通用工具函數
```

## doc/ - 專案文件目錄

```
doc/
├── System_Analysis_Document.md          # 系統分析文件
├── Development_Specification.md         # 開發規範文件
├── API_Integration_Guide.md             # API 整合指南
├── US_Stock_API_Integration_Status.md   # API 整合狀態
├── FMP_API_Summary.md                   # FMP API 摘要
└── FMP_API_端點完整清單.pdf              # FMP API 端點清單
```

## 統計資訊

- **總目錄數**: 16 個
- **總檔案數**: 209 個
- **React 元件**: 60+ 個
- **頁面元件**: 18 個
- **自定義 Hooks**: 8 個
- **數據模型**: 15+ 個
- **API 服務**: 10+ 個
- **UI 基礎元件**: 40+ 個（shadcn/ui）

## 技術架構層次

```
┌─────────────────────────────────────┐
│         Pages (頁面層)               │
│  Index, Portfolio, Strategies, etc. │
├─────────────────────────────────────┤
│      Components (元件層)             │
│  UI Components, Business Components │
├─────────────────────────────────────┤
│        Hooks (邏輯層)                │
│  Custom Hooks, State Management     │
├─────────────────────────────────────┤
│       Services (服務層)              │
│    API Integration, Data Fetching   │
├─────────────────────────────────────┤
│        Models (模型層)               │
│    TypeScript Interfaces & Types    │
├─────────────────────────────────────┤
│         Data (數據層)                │
│      Mock Data, Static Data         │
└─────────────────────────────────────┘
```

## 主要功能模組對應

### 首頁大盤
- **頁面**: `pages/Index.tsx`
- **元件**: `InvestmentHomepage.tsx`, `MarketIndicesSection.tsx`, `MostActiveStocksList.tsx`
- **數據**: `data/mockData.ts`, `data/popularData.ts`

### 投資組合
- **頁面**: `pages/Portfolio.tsx`
- **元件**: `PortfolioEnhanced.tsx`, `PortfolioTable.tsx`, `AddStockModal.tsx`
- **數據**: `data/portfolioData.ts`

### 策略選股
- **頁面**: `pages/Strategies.tsx`
- **元件**: `AnalystStockList.tsx`, `SeasonalStockList.tsx`, `FiveForcesStockList.tsx`
- **數據**: `data/analystData.ts`, `data/seasonalData.ts`, `data/fiveForcesData.ts`

### 股票詳情
- **頁面**: `pages/StockDetail.tsx`
- **元件**: `StockDetailPage.tsx`, `BasicInfoContent.tsx`, `FinancialInfoContent.tsx`
- **服務**: `services/stockDetailService.ts`, `services/financialService.ts`

### 觀察名單
- **頁面**: `pages/Watchlist.tsx`
- **元件**: `WatchlistTable.tsx`, `WatchlistMobileList.tsx`
- **數據**: `data/portfolioData.ts`

這個專案結構清晰、模組化程度高，遵循 React 最佳實踐，便於維護和擴展。

