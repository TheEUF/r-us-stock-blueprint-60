# 股票庫存管理功能文檔

## 概述

本功能為「美股輕鬆投」應用程式新增了完整的股票庫存管理系統，允許用戶追蹤個人持有的股票投資組合，並實時查看損益狀況。

## 功能特色

### 核心功能

1. **新增股票持倉**
   - 輸入股票代號（如 AAPL、TSLA）
   - 設定持有股數
   - 記錄成本價格
   - 自動驗證輸入格式

2. **實時價格更新**
   - 整合 Financial Modeling Prep (FMP) Quote API
   - 自動獲取最新市場價格
   - 顯示股票 Logo 和公司名稱
   - 即時計算損益

3. **投資組合總覽**
   - 總現值：所有持倉的當前市場價值
   - 總成本：所有持倉的購買成本
   - 總損益：絕對金額和百分比
   - 顏色編碼：紅色表示獲利，綠色表示虧損

4. **個股詳情顯示**
   - 股票代號和公司名稱
   - 持有股數
   - 當前參考價
   - 平均成本價
   - 個股損益（金額和百分比）
   - 點擊跳轉到股票詳情頁

5. **數據持久化**
   - 使用 localStorage 儲存數據
   - 瀏覽器重新整理後數據保留
   - 無需後端伺服器

## 技術架構

### 組件結構

```
src/
├── hooks/
│   └── usePortfolioStocks.ts        # 核心 Hook：管理股票數據和 API 整合
├── components/
│   ├── PortfolioStocksList.tsx      # 主列表組件：顯示股票和總計
│   ├── AddStockDialog.tsx           # 對話框組件：新增股票表單
│   └── PortfolioEnhanced.tsx        # 修改：整合新功能到「股票」標籤頁
```

### 數據流程

```
用戶操作 → PortfolioStocksList → usePortfolioStocks Hook
                                          ↓
                                    localStorage ←→ FMP API
                                          ↓
                                    計算損益 → 更新 UI
```

## 組件說明

### 1. usePortfolioStocks Hook

**位置**: `src/hooks/usePortfolioStocks.ts`

**功能**:
- 管理股票持倉狀態
- 從 localStorage 載入和儲存數據
- 整合 FMP Quote API 獲取實時價格
- 自動計算損益和總計

**主要 API**:
```typescript
const {
  stocks,              // 股票列表（含價格和損益）
  isLoading,           // 載入狀態
  totalMarketValue,    // 總現值
  totalCostValue,      // 總成本
  totalGain,           // 總損益金額
  totalGainPercent,    // 總損益百分比
  addStock,            // 新增股票函數
  removeStock,         // 刪除股票函數
} = usePortfolioStocks();
```

**數據結構**:
```typescript
interface PortfolioStock {
  symbol: string;        // 股票代號
  shares: number;        // 持有股數
  costPrice: number;     // 成本價
  addedAt: string;       // 新增時間
}

interface StockWithPrice extends PortfolioStock {
  name: string;          // 公司名稱
  currentPrice: number;  // 當前市價
  marketValue: number;   // 市場價值
  costValue: number;     // 成本價值
  gain: number;          // 損益金額
  gainPercent: number;   // 損益百分比
  logo: string;          // Logo URL
}
```

### 2. PortfolioStocksList 組件

**位置**: `src/components/PortfolioStocksList.tsx`

**功能**:
- 顯示股票列表
- 顯示總計卡片
- 處理新增和刪除操作
- 點擊跳轉到股票詳情頁

**UI 結構**:
```
┌─────────────────────────────────────┐
│ 總計卡片                             │
│ ┌─────┬─────┬─────┐                │
│ │總現值│總成本│總損益│                │
│ └─────┴─────┴─────┘                │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 股票卡片 1                           │
│ [Logo] AAPL                    [🗑️] │
│ Apple Inc.                          │
│ 股數: 100 | 參考價: $181.52         │
│ 成本均: $157.80                     │
│ 損益: +$3,232 (+13.70%)            │
└─────────────────────────────────────┘

┌─────────────────────────────────────┐
│ 股票卡片 2                           │
│ ...                                 │
└─────────────────────────────────────┘
```

### 3. AddStockDialog 組件

**位置**: `src/components/AddStockDialog.tsx`

**功能**:
- 提供新增股票的對話框界面
- 表單驗證（股票代號、股數、成本價）
- 提交後關閉對話框並清空表單

**表單欄位**:
- **股票代碼**: 文字輸入，自動轉大寫
- **股數**: 數字輸入，最小值 1
- **成本價**: 數字輸入，最小值 0.01，步進 0.01

## 整合說明

### PortfolioEnhanced 修改

**位置**: `src/components/PortfolioEnhanced.tsx`

**修改內容**:
1. 導入新組件:
   ```typescript
   import { PortfolioStocksList } from './PortfolioStocksList';
   ```

2. 在「股票」標籤頁中使用:
   ```typescript
   {activeTab === 'stocks' && <PortfolioStocksList />}
   ```

3. 移除舊的模擬數據組件 `StocksList`

## API 整合

### Financial Modeling Prep (FMP) API

**端點**: `https://financialmodelingprep.com/api/v3/quote/{symbols}`

**參數**:
- `symbols`: 逗號分隔的股票代號列表（如 `AAPL,TSLA,MSFT`）
- `apikey`: FMP API 金鑰（從環境變數 `VITE_FMP_API_KEY` 讀取）

**回應範例**:
```json
[
  {
    "symbol": "AAPL",
    "name": "Apple Inc.",
    "price": 181.52,
    "change": 2.34,
    "changesPercentage": 1.31
  }
]
```

**錯誤處理**:
- API 失敗時使用成本價作為當前價格
- 控制台輸出錯誤訊息
- 不中斷用戶體驗

## 數據儲存

### localStorage 結構

**鍵名**: `portfolio_stocks`

**數據格式**:
```json
[
  {
    "symbol": "AAPL",
    "shares": 100,
    "costPrice": 157.80,
    "addedAt": "2024-01-15T10:30:00.000Z"
  },
  {
    "symbol": "TSLA",
    "shares": 50,
    "costPrice": 200.00,
    "addedAt": "2024-01-16T14:20:00.000Z"
  }
]
```

## 顏色規範

遵循應用程式的顏色設計原則：

- **獲利（正值）**: `#E74C3C` (紅色)
- **虧損（負值）**: `#27AE60` (綠色)
- **主要文字**: `#1A1A1A` (黑色)
- **次要文字**: `#666666` (灰色)

## 使用流程

### 新增第一支股票

1. 進入「庫存」頁面
2. 點擊「股票」標籤
3. 看到空狀態提示「尚未新增任何股票」
4. 點擊「新增第一支股票」按鈕
5. 在對話框中輸入:
   - 股票代碼: AAPL
   - 股數: 100
   - 成本價: 150.00
6. 點擊「新增」按鈕
7. 系統自動:
   - 從 FMP API 獲取當前價格
   - 計算損益
   - 顯示股票卡片和總計

### 新增更多股票

1. 點擊右上角「新增庫存」按鈕
2. 重複上述步驟 5-7

### 刪除股票

1. 點擊股票卡片右側的垃圾桶圖標
2. 確認刪除對話框
3. 股票從列表中移除
4. 總計自動更新

### 查看股票詳情

1. 點擊任何股票卡片
2. 跳轉到股票詳情頁（`/stock/{symbol}`）

## 部署資訊

### 生產環境

- **URL**: https://yungkeng.github.io/US_Stock/
- **部署平台**: GitHub Pages
- **部署方式**: `gh-pages` npm 套件

### 環境變數

確保以下環境變數已設定：

```env
VITE_FMP_API_KEY=your_fmp_api_key_here
```

### 建置和部署

```bash
# 建置生產版本
npm run build

# 部署到 GitHub Pages
npx gh-pages -d dist
```

## 已知問題和限制

### 1. 多股票新增問題（已識別）

**問題描述**: 快速連續新增多支股票時，可能只保存最後一支股票。

**原因**: React 狀態更新的異步特性，當第二次新增時，`stocks` 狀態可能還未更新。

**臨時解決方案**: 等待第一支股票完全載入後再新增下一支。

**未來修復方案**: 
- 使用 `useReducer` 替代 `useState`
- 或使用狀態管理庫（如 Redux、Zustand）

### 2. 刪除功能未響應（待調查）

**問題描述**: 點擊刪除按鈕時沒有彈出確認對話框。

**可能原因**: 
- 事件冒泡問題
- Button 組件的 onClick 事件未正確綁定

**待測試**: 需要在開發環境中進一步調試。

### 3. API 速率限制

**限制**: FMP 免費版 API 有每日請求限制（通常 250 次/天）。

**建議**: 
- 考慮實現本地緩存
- 或升級到付費方案

## 測試結果

### ✅ 已測試功能

- [x] 新增第一支股票（TSLA）
- [x] 顯示股票 Logo
- [x] 顯示公司名稱
- [x] 顯示實時價格（來自 FMP API）
- [x] 計算損益（金額和百分比）
- [x] 顯示總計卡片
- [x] 數據持久化（localStorage）
- [x] 頁面重新整理後數據保留
- [x] 空狀態顯示
- [x] 清空 localStorage 後恢復空狀態

### ⚠️ 待測試功能

- [ ] 新增多支股票（需修復已知問題）
- [ ] 刪除股票功能（需修復已知問題）
- [ ] 點擊跳轉到股票詳情頁
- [ ] API 錯誤處理（模擬 API 失敗）
- [ ] 不同股票代號的測試（如 MSFT、GOOGL）

## 未來改進建議

### 短期改進

1. **修復多股票新增問題**
   - 重構狀態管理邏輯
   - 添加單元測試

2. **修復刪除功能**
   - 調試事件處理
   - 確保確認對話框正常彈出

3. **添加編輯功能**
   - 允許用戶修改股數和成本價
   - 添加「編輯」按鈕到股票卡片

### 中期改進

4. **增強 UI/UX**
   - 添加載入動畫
   - 添加成功/錯誤提示（Toast）
   - 優化移動端響應式設計

5. **數據導出**
   - 導出為 CSV 或 Excel
   - 分享投資組合快照

6. **歷史記錄**
   - 記錄買入/賣出歷史
   - 顯示歷史損益圖表

### 長期改進

7. **後端整合**
   - 替換 localStorage 為雲端數據庫
   - 支援多設備同步
   - 用戶認證和授權

8. **進階分析**
   - 投資組合風險分析
   - 資產配置建議
   - 股息追蹤

9. **通知功能**
   - 價格警報
   - 損益提醒
   - 市場新聞推送

## 維護指南

### 代碼維護

1. **添加新股票來源**
   - 修改 `usePortfolioStocks.ts` 中的 `fetchStockPrices` 函數
   - 更新 API 端點和數據映射

2. **修改顏色主題**
   - 更新 `PortfolioStocksList.tsx` 中的 `colors` 常量
   - 確保與整體設計一致

3. **調整數據結構**
   - 修改 `PortfolioStock` 介面
   - 更新 localStorage 遷移邏輯

### 問題排查

**問題**: 股票價格不更新
- 檢查 FMP API 金鑰是否有效
- 檢查瀏覽器控制台的 API 錯誤
- 驗證股票代號是否正確

**問題**: localStorage 數據丟失
- 檢查瀏覽器隱私設定
- 確認未使用無痕模式
- 檢查 localStorage 配額

**問題**: 損益計算錯誤
- 驗證成本價和當前價格
- 檢查計算公式
- 確認股數正確

## 相關資源

### API 文檔
- [Financial Modeling Prep API](https://site.financialmodelingprep.com/developer/docs)

### 技術棧
- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui

### 相關文件
- `README.md` - 專案總覽
- `package.json` - 依賴管理
- `.env` - 環境變數配置

## 版本歷史

### v1.0.0 (2024-01-15)
- ✅ 初始版本發布
- ✅ 基本新增/刪除功能
- ✅ FMP API 整合
- ✅ localStorage 持久化
- ✅ 損益計算
- ✅ 部署到 GitHub Pages

## 聯絡資訊

如有問題或建議，請聯絡開發團隊。

---

**最後更新**: 2024-01-15  
**文檔版本**: 1.0.0  
**作者**: Manus AI Agent

