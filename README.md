# US_Stock - 美股投資分析平台

一個現代化的美股資訊分析與投資組合管理平台，提供直觀的介面來追蹤市場動態、管理投資組合，並透過多樣化的選股策略發現投資機會。

## 專案特色

- **即時市場概覽**：追蹤主要市場指數（道瓊、標普500、那斯達克、費半）的即時報價與走勢
- **智能選股策略**：提供分析師選股、季節性選股、五力選股、財報選股、動能選股等多種策略
- **投資組合管理**：完整的持股管理功能，包含損益追蹤、績效分析
- **觀察名單**：自訂股票觀察清單，快速掌握關注標的
- **投資大師追蹤**：追蹤巴菲特、凱蒂伍德等知名投資人的持股動態
- **響應式設計**：完美適配桌面與行動裝置

## 技術架構

本專案採用現代化的前端技術棧：

- **框架**: React 18 + TypeScript
- **建構工具**: Vite
- **UI 元件**: shadcn/ui (基於 Radix UI)
- **樣式**: Tailwind CSS
- **路由**: React Router v6
- **狀態管理**: TanStack Query (React Query)
- **圖表**: Recharts
- **表單**: React Hook Form + Zod

## 快速開始

### 環境需求

- Node.js 18.x 或更高版本
- npm 或 pnpm

### 安裝步驟

1. **Clone 專案**

```bash
git clone https://github.com/yungkeng/US_Stock.git
cd US_Stock
```

2. **進入源代碼目錄**

```bash
cd Source_Code
```

3. **安裝依賴**

```bash
npm install
# 或使用 pnpm
pnpm install
```

4. **啟動開發伺服器**

```bash
npm run dev
```

開發伺服器將在 `http://localhost:8080` 啟動。

### 建構生產版本

```bash
npm run build
```

建構完成的檔案將輸出至 `dist/` 目錄。

### 預覽生產版本

```bash
npm run preview
```

## 專案結構

```
US_Stock/
├── Source_Code/           # 應用程式源代碼
│   ├── public/           # 靜態資源
│   ├── src/
│   │   ├── components/   # React 元件
│   │   │   └── ui/      # shadcn/ui 基礎元件
│   │   ├── contexts/    # React Context (狀態管理)
│   │   ├── data/        # 模擬數據 (開發用)
│   │   ├── hooks/       # 自定義 Hooks
│   │   ├── lib/         # 工具函數
│   │   ├── pages/       # 頁面級元件
│   │   ├── App.tsx      # 應用程式入口
│   │   └── main.tsx     # React 渲染入口
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.ts
├── doc/                  # 專案文件
│   ├── System_Analysis_Document.md
│   ├── Development_Specification.md
│   └── API_Integration_Guide.md
└── README.md
```

## 核心功能

### 投資儀表板

提供市場指數概覽、股票排行榜（交易熱門、分析師排行、五力排行、動能排行），以及最新市場新聞快訊。

### 投資組合

- 資產總覽與績效追蹤
- 持股明細與損益分析
- 新增、編輯、刪除持股功能

### 選股策略

- **分析師選股**：根據分析師評級篩選股票
- **季節性選股**：分析特定月份表現強勢的股票
- **五力選股**：基於競爭力分析的選股模型
- **財報選股**：依據財務指標篩選（成長型、價值型）
- **動能選股**：追蹤近期強勢股票
- **投資大師**：追蹤知名投資機構持股
- **ETF**：各類主題與產業 ETF

### 股票詳情

- 即時報價與技術圖表
- 公司新聞與公告
- 財務報表（損益表、資產負債表、現金流量表）
- 分析師評級與目標價
- 公司行事曆

## 開發指南

### 編碼規範

專案遵循嚴格的 TypeScript 編碼規範，詳細內容請參閱 [開發規範文件](./doc/Development_Specification.md)。

關鍵原則：

- 使用 TypeScript，禁止 `any` 類型
- 遵循 ESLint 規則
- 元件採用 PascalCase，函數採用 camelCase
- 使用 Tailwind CSS 進行樣式開發

### Git 工作流程

採用 Conventional Commits 規範：

```bash
feat(portfolio): add stock editing functionality
fix(ui): correct button alignment on mobile
docs(readme): update setup instructions
```

### API 整合

專案目前使用模擬數據進行開發。未來將整合真實金融數據 API（推薦使用 FMP API）。

詳細的 API 整合指南請參閱 [API 整合指南](./doc/API_Integration_Guide.md)。

## 文件

完整的專案文件位於 `doc/` 目錄：

- **[系統分析文件](./doc/System_Analysis_Document.md)**: 專案需求、架構與功能分析
- **[開發規範文件](./doc/Development_Specification.md)**: 編碼標準與開發流程
- **[API 整合指南](./doc/API_Integration_Guide.md)**: API 串接策略與實作指南

## 待辦事項

### 階段一：API 整合與數據串接 🔄

#### 市場數據 API
- [ ] 串接 Stock Quote API（股票即時報價）
- [ ] 串接 Index Quote API（指數報價）
- [ ] 串接 Most Active Stocks API（成交量最大股票）
- [ ] 串接 Stock Market Gainers API（漲幅最大股票）
- [ ] 串接 Stock Market Losers API（跌幅最大股票）

#### 股票資訊 API
- [ ] 串接 Company Profile API（公司基本資料）
- [ ] 串接 Key Metrics API（關鍵財務指標）
- [ ] 實作 Service 層的數據轉換邏輯

#### 歷史價格 API
- [ ] 串接 Historical Price Full API（完整歷史價格）
- [ ] 串接 Intraday Price API（盤中價格）
- [ ] 實作 K 線圖數據處理
- [ ] 實作月度表現分析功能

#### 財務報表 API
- [ ] 串接 Balance Sheet Statement API（資產負債表）
- [ ] 串接 Income Statement API（損益表）
- [ ] 串接 Cash Flow Statement API（現金流量表）
- [ ] 實作財務報表動態切換功能
- [ ] 實作 QoQ 增長率計算

#### 分析師評級 API
- [ ] 串接 Grades Consensus API（分析師評級共識）
- [ ] 串接 Price Target Consensus API（目標價共識）
- [ ] 實作分析師評級視覺化圖表

### 階段二：前端功能優化 🎨

#### UI/UX 改進
- [ ] 優化載入狀態顯示（Skeleton Loading）
- [ ] 實作錯誤處理與友善錯誤訊息
- [ ] 改進圖表互動性（tooltips、zoom、pan）
- [ ] 優化行動裝置體驗
- [ ] 實作深色模式切換

#### 圖表功能
- [ ] 使用 Chart.js 實作 K 線圖
- [ ] 實作技術指標（MA、MACD、RSI）
- [ ] 實作圖表時間範圍切換（1D、1W、1M、3M、1Y、5Y）
- [ ] 實作財務報表圖表動態更新

#### 投資組合功能
- [ ] 實作持股新增/編輯/刪除功能
- [ ] 實作投資組合績效計算
- [ ] 實作損益追蹤與視覺化
- [ ] 實作資產配置圓餅圖

#### 觀察名單功能
- [ ] 實作自訂觀察名單
- [ ] 實作股票快速新增/移除
- [ ] 實作觀察名單排序與篩選

### 階段三：後端開發與資料庫 🗄️

#### 後端架構
- [ ] 設計 RESTful API 架構
- [ ] 選擇後端框架（Node.js + Express 或 Python + FastAPI）
- [ ] 實作 API Gateway
- [ ] 實作 API 快取機制（Redis）

#### 資料庫設計
- [ ] 設計資料庫 Schema（使用者、投資組合、觀察名單）
- [ ] 選擇資料庫（PostgreSQL 或 MongoDB）
- [ ] 實作資料庫遷移腳本
- [ ] 實作資料備份機制

#### 使用者系統
- [ ] 實作使用者註冊功能
- [ ] 實作使用者登入功能（JWT）
- [ ] 實作密碼加密與驗證
- [ ] 實作 OAuth 第三方登入（Google、GitHub）
- [ ] 實作使用者權限管理

### 階段四：進階功能 🚀

#### 即時通知
- [ ] 實作價格警示功能
- [ ] 實作 WebSocket 即時推播
- [ ] 實作電子郵件通知
- [ ] 實作瀏覽器推播通知

#### 選股策略
- [ ] 實作分析師選股篩選器
- [ ] 實作季節性選股分析
- [ ] 實作五力選股模型
- [ ] 實作財報選股篩選器（成長型、價值型）
- [ ] 實作動能選股策略
- [ ] 實作投資大師持股追蹤

#### 新聞與資訊
- [ ] 串接新聞 API
- [ ] 實作股票相關新聞顯示
- [ ] 實作新聞情緒分析
- [ ] 實作公司公告顯示

### 階段五：測試與部署 ✅

#### 測試
- [ ] 設定 Jest 測試環境
- [ ] 撰寫單元測試（Components）
- [ ] 撰寫單元測試（Services）
- [ ] 撰寫整合測試（API Integration）
- [ ] 設定 Playwright 或 Cypress
- [ ] 撰寫 E2E 測試
- [ ] 實作測試覆蓋率報告

#### CI/CD
- [ ] 設定 GitHub Actions
- [ ] 實作自動化測試流程
- [ ] 實作自動化建構流程
- [ ] 實作自動化部署流程

#### 部署
- [ ] 選擇雲端平台（Vercel、Netlify、AWS）
- [ ] 設定生產環境
- [ ] 設定環境變數管理
- [ ] 實作 CDN 加速
- [ ] 設定監控與日誌系統

### 階段六：優化與擴展 ⚡

#### 效能優化
- [ ] 實作程式碼分割（Code Splitting）
- [ ] 實作懶加載（Lazy Loading）
- [ ] 優化圖片載入（WebP、壓縮）
- [ ] 實作 Service Worker（PWA）
- [ ] 優化 API 請求（批次請求、快取）

#### 國際化
- [ ] 實作多語言支援（i18n）
- [ ] 新增英文介面
- [ ] 新增簡體中文介面
- [ ] 實作語言切換功能

#### 其他功能
- [ ] 實作使用者偏好設定
- [ ] 實作匯出功能（PDF、Excel）
- [ ] 實作分享功能（社群媒體）
- [ ] 實作使用教學（Onboarding）

---

### 當前優先級 🎯

**高優先級**（立即執行）：
1. 串接 FMP API 的核心端點（Stock Quote、Company Profile、Historical Price）
2. 實作 Service 層與數據轉換邏輯
3. 優化載入狀態與錯誤處理

**中優先級**（近期執行）：
1. 串接財務報表 API
2. 實作 K 線圖與技術指標
3. 完善投資組合功能

**低優先級**（長期規劃）：
1. 後端開發與資料庫設計
2. 使用者認證系統
3. 進階選股策略

## 授權

本專案為私有專案，版權所有。

## 聯絡方式

如有任何問題或建議，歡迎透過 GitHub Issues 提出。

