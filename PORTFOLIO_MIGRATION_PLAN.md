# 庫存功能替換實作計劃

## 📋 專案概述

將原系統的「庫存」功能用新的「投資庫存管理系統」雛型架構取代，保持使用 localStorage 存儲資料。

---

## 🎯 目標

1. 保留原系統的 localStorage 存儲方式
2. 整合新系統的 UI 組件和功能
3. 支援多種資產類型（股票、債券、結構型商品）
4. 提供更完整的庫存管理功能

---

## 📊 原系統分析

### 資料結構
```typescript
// 原系統
interface PortfolioStock {
  symbol: string;
  details: PurchaseDetail[];
}

interface PurchaseDetail {
  id: string;
  date: string;
  shares: number;
  costPrice: number;
  fee: number;
}
```

### 存儲方式
- **Storage Key**: `'portfolio_stocks'`
- **存儲位置**: `localStorage`
- **資料格式**: JSON 字串

### 核心功能
1. 新增/刪除/更新股票
2. 新增/刪除/更新買進明細
3. 從 FMP API 獲取即時股價
4. 計算盈虧、市值等財務指標

---

## 🏗️ 新系統架構

### 資料結構擴展

```typescript
// 新系統 - 基礎投資類型
interface BaseInvestment {
  id: string;
  type: 'stock' | 'bond' | 'structured_note';
  symbol: string;
  name: string;
  currency: string;
  createdAt: string;
  updatedAt: string;
}

// 股票
interface StockInvestment extends BaseInvestment {
  type: 'stock';
  details: PurchaseDetail[];
}

// 債券
interface BondInvestment extends BaseInvestment {
  type: 'bond';
  isin: string;
  issuer: string;
  maturityDate: string;
  couponRate: number;
  faceValue: number;
  purchasePrice: number;
  purchaseDate: string;
  quantity: number;
}

// 結構型商品
interface StructuredNoteInvestment extends BaseInvestment {
  type: 'structured_note';
  productType: 'FCN' | 'ELN';
  isin: string;
  issuer: string;
  maturityDate: string;
  strikePrice: number;
  knockInBarrier: number;
  knockOutBarrier: number;
  couponRate: number;
  principal: number;
  purchaseDate: string;
}

// 聯合類型
type Investment = StockInvestment | BondInvestment | StructuredNoteInvestment;
```

### 存儲方式

```typescript
// Storage Keys
const STORAGE_KEYS = {
  stocks: 'portfolio_stocks',           // 保持與原系統相容
  bonds: 'portfolio_bonds',
  structuredNotes: 'portfolio_structured_notes',
  settings: 'portfolio_settings',
};
```

---

## 📦 需要移植的組件

### 1. UI 基礎組件（來自雛型）
- ✅ `components/ui/*` - 51 個 shadcn/ui 組件
- ✅ `lib/utils.ts` - 工具函數
- ✅ `styles/index.css` - 全域樣式

### 2. 投資管理組件（來自雛型）
- `components/investment/InvestmentCard.tsx` - 投資卡片
- `components/investment/InvestmentList.tsx` - 投資列表
- `components/investment/InvestmentDetail.tsx` - 投資詳情
- `components/investment/AddInvestmentDialog.tsx` - 新增投資對話框
- `components/investment/EditInvestmentDialog.tsx` - 編輯投資對話框
- `components/investment/DeleteConfirmDialog.tsx` - 刪除確認對話框
- `components/investment/PurchaseDetailsList.tsx` - 買進明細列表
- `components/investment/BondCard.tsx` - 債券卡片
- `components/investment/StructuredNoteCard.tsx` - 結構型商品卡片
- `components/investment/AssetTypeFilter.tsx` - 資產類型篩選器

### 3. 總覽組件（來自雛型）
- `components/overview/PortfolioSummary.tsx` - 投資組合摘要
- `components/overview/AssetAllocation.tsx` - 資產配置圖表
- `components/overview/PerformanceChart.tsx` - 績效圖表
- `components/overview/RecentTransactions.tsx` - 最近交易
- `components/overview/RiskMetrics.tsx` - 風險指標

### 4. 自訂 Hooks
```typescript
// hooks/useInvestments.ts
export function useInvestments() {
  // 整合原系統的 usePortfolioStocks
  // 新增 usePortfolioBonds
  // 新增 usePortfolioStructuredNotes
}
```

### 5. 服務層
```typescript
// services/investmentService.ts
export class InvestmentService {
  // localStorage CRUD 操作
  // API 整合（FMP、ISIN Lookup 等）
  // 計算邏輯（盈虧、市值、風險指標等）
}
```

---

## 🔄 移植步驟

### 階段 1：準備工作（30 分鐘）
1. ✅ 解壓縮 `ui-migration-package.tar.gz`
2. ✅ 閱讀文件（SD 文件、移植清單）
3. ✅ 分析原系統實作方式
4. ⏳ 創建移植計劃文件

### 階段 2：基礎設施（1 小時）
1. 複製 UI 基礎組件到專案
2. 複製工具函數和樣式
3. 更新 TypeScript 類型定義
4. 測試基礎組件是否正常運作

### 階段 3：資料層實作（1.5 小時）
1. 創建新的資料結構類型定義
2. 實作 localStorage 存取服務
3. 實作資料遷移邏輯（從舊格式到新格式）
4. 實作 API 整合服務

### 階段 4：組件整合（2 小時）
1. 移植投資管理組件
2. 移植總覽組件
3. 創建新的 Portfolio 頁面
4. 整合到路由系統

### 階段 5：功能實作（2 小時）
1. 實作股票管理功能
2. 實作債券管理功能
3. 實作結構型商品管理功能
4. 實作篩選和排序功能

### 階段 6：測試和優化（1 小時）
1. 功能測試
2. 資料遷移測試
3. 響應式測試
4. 效能優化

### 階段 7：部署（30 分鐘）
1. 提交到 Git
2. 推送到 GitHub
3. 驗證 GitHub Pages 部署

**預估總時間**：約 8.5 小時

---

## 🔑 關鍵決策

### 1. 資料遷移策略
- **方案 A**：保持向後相容，自動遷移舊資料
- **方案 B**：提供手動匯入/匯出功能
- **決定**：採用方案 A，自動遷移

### 2. API 整合
- **股票價格**：繼續使用 FMP API
- **債券資訊**：使用 ISIN Lookup Service
- **結構型商品**：手動輸入（未來可整合）

### 3. UI 風格
- **方案 A**：完全使用新系統的 UI
- **方案 B**：保留原系統的 UI 風格
- **決定**：採用方案 A，提供更現代化的體驗

---

## ⚠️ 風險與挑戰

### 1. 資料遷移風險
- **風險**：舊資料可能遺失或損壞
- **緩解**：實作備份和還原機制

### 2. 效能問題
- **風險**：大量資料可能導致效能下降
- **緩解**：實作分頁和虛擬滾動

### 3. API 限制
- **風險**：FMP API 有請求限制
- **緩解**：實作快取機制

---

## 📝 實作檢查清單

### 基礎設施
- [ ] 複製 UI 組件到 `src/components/ui/`
- [ ] 複製工具函數到 `src/lib/`
- [ ] 複製樣式到 `src/styles/`
- [ ] 更新 `tailwind.config.ts`
- [ ] 更新 `tsconfig.json`

### 類型定義
- [ ] 創建 `src/types/investment.ts`
- [ ] 創建 `src/types/bond.ts`
- [ ] 創建 `src/types/structuredNote.ts`

### 服務層
- [ ] 創建 `src/services/investmentService.ts`
- [ ] 創建 `src/services/bondService.ts`
- [ ] 創建 `src/services/structuredNoteService.ts`
- [ ] 創建 `src/services/isinLookupService.ts`

### Hooks
- [ ] 創建 `src/hooks/useInvestments.ts`
- [ ] 更新 `src/hooks/usePortfolioStocks.ts`
- [ ] 創建 `src/hooks/usePortfolioBonds.ts`
- [ ] 創建 `src/hooks/usePortfolioStructuredNotes.ts`

### 組件
- [ ] 移植投資管理組件（10 個）
- [ ] 移植總覽組件（5 個）
- [ ] 創建新的 Portfolio 頁面
- [ ] 更新路由配置

### 測試
- [ ] 測試股票功能
- [ ] 測試債券功能
- [ ] 測試結構型商品功能
- [ ] 測試資料遷移
- [ ] 測試響應式設計

### 部署
- [ ] 提交到 Git
- [ ] 推送到 GitHub
- [ ] 驗證部署結果

---

## 📅 時間規劃

| 階段 | 預估時間 | 開始時間 | 完成時間 |
|-----|---------|---------|---------|
| 階段 1：準備工作 | 30 分鐘 | 11:40 | 12:10 |
| 階段 2：基礎設施 | 1 小時 | 12:10 | 13:10 |
| 階段 3：資料層實作 | 1.5 小時 | 13:10 | 14:40 |
| 階段 4：組件整合 | 2 小時 | 14:40 | 16:40 |
| 階段 5：功能實作 | 2 小時 | 16:40 | 18:40 |
| 階段 6：測試和優化 | 1 小時 | 18:40 | 19:40 |
| 階段 7：部署 | 30 分鐘 | 19:40 | 20:10 |

**總計**：約 8.5 小時

---

## 🎯 成功標準

1. ✅ 所有原有功能正常運作
2. ✅ 新增債券和結構型商品管理功能
3. ✅ 資料正確遷移，無遺失
4. ✅ UI 現代化，響應式設計良好
5. ✅ 效能良好，無明顯延遲
6. ✅ 成功部署到 GitHub Pages

---

**文件創建日期**：2025-12-03  
**預計完成日期**：2025-12-03
