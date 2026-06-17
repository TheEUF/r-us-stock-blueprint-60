# 資產負債表功能開發文件

## 專案資訊

**專案名稱：** 美股小幫手 (US Stock Helper)  
**功能模組：** 財務報表 - 資產負債表  
**開發日期：** 2025-10-27  
**部署網址：** https://yungkeng.github.io/US_Stock/  
**GitHub 儲存庫：** https://github.com/yungkeng/US_Stock  
**最新提交：** commit a62bf8f

---

## 功能概述

本次開發完成了**資產負債表 (Balance Sheet)** 功能模組，包含 4 個財務指標的完整視覺化與數據分析：

1. **總資產 (Total Assets)** - 顯示公司總資產規模及變化趨勢
2. **總負債 (Total Liabilities)** - 顯示公司總負債規模及變化趨勢
3. **股東權益 (Stockholders Equity)** - 顯示公司股東權益及變化趨勢
4. **負債比率 (Debt Ratio)** - 計算並顯示負債比率 (總負債/總資產 × 100%)

---

## 技術架構

### 前端技術棧

- **React 18** with TypeScript
- **React Query** - 資料獲取與快取管理
- **Recharts** - 資料視覺化圖表庫
- **Shadcn/ui** - UI 組件庫
- **Vite** - 建置工具
- **GitHub Pages** - 靜態網站部署

### API 資料來源

- **Financial Modeling Prep (FMP) API**
- **Balance Sheet API Endpoint**: `/api/v3/balance-sheet-statement/{symbol}`
- **資料欄位**:
  - `totalAssets` - 總資產
  - `totalLiabilities` - 總負債
  - `totalStockholdersEquity` - 股東權益
  - `calendarYear` - 年份
  - `period` - 季度 (Q1, Q2, Q3, Q4)

---

## 組件架構

### 1. TotalAssetsMetric 組件

**功能：** 顯示總資產的趨勢圖、最近 5 季卡片及完整歷史數據表

**主要特性：**
- 使用 `ComposedChart` 顯示總資產柱狀圖（藍色）與 QoQ 成長率折線圖（紅色）
- 顯示最近 8 季的趨勢圖
- 以卡片形式展示最近 5 季的總資產數值（單位：十億美元）
- 完整的歷史數據表格
- 自動計算季對季 (QoQ) 成長率

**顏色配置：**
- 總資產柱狀圖：`#3b82f6` (藍色)
- QoQ 折線圖：`#ef4444` (紅色)

### 2. TotalLiabilitiesMetric 組件

**功能：** 顯示總負債的趨勢圖、最近 5 季卡片及完整歷史數據表

**主要特性：**
- 使用 `ComposedChart` 顯示總負債柱狀圖（紅色）與 QoQ 成長率折線圖（橙色）
- 顯示最近 8 季的趨勢圖
- 以卡片形式展示最近 5 季的總負債數值（單位：十億美元）
- 完整的歷史數據表格
- 自動計算季對季 (QoQ) 成長率

**顏色配置：**
- 總負債柱狀圖：`#ef4444` (紅色)
- QoQ 折線圖：`#f59e0b` (橙色)

### 3. StockholdersEquityMetric 組件

**功能：** 顯示股東權益的趨勢圖、最近 5 季卡片及完整歷史數據表

**主要特性：**
- 使用 `ComposedChart` 顯示股東權益柱狀圖（綠色）與 QoQ 成長率折線圖（紅色）
- 顯示最近 8 季的趨勢圖
- 以卡片形式展示最近 5 季的股東權益數值（單位：十億美元）
- 完整的歷史數據表格
- 自動計算季對季 (QoQ) 成長率

**顏色配置：**
- 股東權益柱狀圖：`#10b981` (綠色)
- QoQ 折線圖：`#ef4444` (紅色)

### 4. DebtRatioMetric 組件

**功能：** 顯示負債比率的趨勢圖、最近 5 季卡片及完整歷史數據表

**主要特性：**
- 使用 `ComposedChart` 顯示負債比率柱狀圖（紫色）與 QoQ 變化率折線圖（紅色）
- 顯示最近 8 季的趨勢圖
- 以卡片形式展示最近 5 季的負債比率（百分比）
- 完整的歷史數據表格
- 自動計算負債比率：`(總負債 / 總資產) × 100%`
- 自動計算季對季 (QoQ) 變化率

**顏色配置：**
- 負債比率柱狀圖：`#a855f7` (紫色)
- QoQ 折線圖：`#ef4444` (紅色)

---

## 資料處理邏輯

### QoQ (Quarter-over-Quarter) 成長率計算

```typescript
// 計算公式
QoQ = ((當季數值 - 上季數值) / |上季數值|) × 100%

// 實作範例
if (index > 0) {
  const prevValue = array[index - 1].value;
  if (prevValue !== 0) {
    qoq = parseFloat((((currentValue - prevValue) / Math.abs(prevValue)) * 100).toFixed(2));
  }
}
```

### 負債比率計算

```typescript
// 計算公式
負債比率 = (總負債 / 總資產) × 100%

// 實作範例
const debtRatio = parseFloat(((item.totalLiabilities / item.totalAssets) * 100).toFixed(1));
```

### 數據單位轉換

所有金額數據統一轉換為**十億美元 (Billion USD)** 單位：

```typescript
const totalAssets = parseFloat((item.totalAssets / 1e9).toFixed(2));
```

---

## UI/UX 設計

### 響應式佈局

- **桌面版 (≥768px)**: 5 欄網格佈局顯示最近 5 季卡片
- **行動版 (<768px)**: 單欄佈局，卡片垂直排列

### 視覺化設計

1. **趨勢圖**
   - 高度：400px
   - 使用 `ComposedChart` 結合柱狀圖與折線圖
   - 雙 Y 軸設計：左軸顯示數值，右軸顯示 QoQ 百分比
   - 網格線：`strokeDasharray="3 3"` 虛線樣式

2. **季度卡片**
   - 顯示季度標籤 (年份/季度)
   - 主要數值以大字體粗體顯示
   - QoQ 成長率以小字體顯示
   - 正成長率顯示 `+` 符號

3. **數據表格**
   - 使用 Shadcn/ui Table 組件
   - 標題列顯示欄位名稱
   - 數值欄位右對齊
   - 使用顏色區分不同指標

### 錯誤處理

- **載入中狀態**: 顯示旋轉的 Loader 圖示
- **錯誤狀態**: 顯示紅色錯誤訊息
- **無資料狀態**: 顯示灰色提示訊息

---

## 檔案結構

```
/home/ubuntu/US_Stock/Source_Code/
├── src/
│   ├── components/
│   │   └── FinancialReportContent.tsx    # 主要組件檔案 (~1830 行)
│   ├── hooks/
│   │   ├── useBalanceSheet.ts            # Balance Sheet API Hook
│   │   ├── useIncomeStatement.ts         # Income Statement API Hook
│   │   └── useFinancialRatios.ts         # Financial Ratios API Hook
│   └── models/
│       └── financial.ts                  # TypeScript 介面定義
├── dist/                                 # 建置輸出目錄
└── package.json
```

---

## 部署流程

### 1. 本地開發

```bash
cd /home/ubuntu/US_Stock/Source_Code
npm run dev
```

### 2. 建置專案

```bash
npm run build
```

建置輸出：
- `dist/index.html` - 1.55 kB
- `dist/assets/index-BdjhbXmm.css` - 90.51 kB
- `dist/assets/index-CWxz9uVw.js` - 1,854.62 kB (gzip: 428.68 kB)

### 3. 部署到 GitHub Pages

```bash
npx gh-pages --dotfiles -d dist
```

### 4. 提交程式碼

```bash
git add .
git commit -m "feat: Implement Balance Sheet tab with 4 metrics"
git push origin main
```

---

## 測試建議

### 功能測試

1. **資料載入測試**
   - 測試不同股票代碼 (如 AAPL, MSFT, GOOGL)
   - 驗證資料是否正確顯示

2. **圖表互動測試**
   - 滑鼠懸停顯示 Tooltip
   - 圖例點擊切換顯示/隱藏

3. **響應式測試**
   - 測試不同螢幕尺寸 (桌面、平板、手機)
   - 驗證卡片佈局是否正確調整

4. **錯誤處理測試**
   - 測試無效的股票代碼
   - 測試網路錯誤情況

### 效能測試

1. **載入速度**
   - 首次載入時間
   - API 回應時間

2. **快取機制**
   - React Query 快取是否正常運作
   - 重複查詢是否使用快取

---

## 已知問題與限制

### 瀏覽器快取

- **問題**: 部署後可能需要 10-30 分鐘才能看到更新
- **解決方案**: 
  - 使用 `Ctrl+Shift+R` 強制重新整理
  - 使用無痕模式瀏覽

### 資料更新頻率

- FMP API 資料更新頻率取決於 API 提供商
- 季度財報通常在財報發布後 1-2 天更新

### 圖表效能

- 當歷史資料過多時（>50 季），圖表可能會顯得擁擠
- 目前限制顯示最近 8 季的趨勢圖

---

## 未來改進方向

### 功能增強

1. **時間範圍選擇器**
   - 允許使用者選擇顯示的時間範圍 (1年、3年、5年、全部)

2. **資料匯出功能**
   - 支援匯出為 CSV 或 Excel 格式

3. **比較功能**
   - 允許同時比較多支股票的資產負債表

4. **財務健康評分**
   - 根據負債比率等指標計算財務健康評分

### 效能優化

1. **程式碼分割**
   - 使用 dynamic import() 減少初始載入大小
   - 目前 JS bundle 為 1.85 MB，可進一步優化

2. **圖表懶載入**
   - 僅在使用者切換到該分頁時才載入圖表

3. **資料預取**
   - 預先載入常用股票的資料

---

## 參考資源

### API 文件

- [Financial Modeling Prep API Documentation](https://site.financialmodelingprep.com/developer/docs)
- [Balance Sheet API Endpoint](https://site.financialmodelingprep.com/developer/docs#balance-sheet-statement)

### 技術文件

- [React Query Documentation](https://tanstack.com/query/latest)
- [Recharts Documentation](https://recharts.org/)
- [Shadcn/ui Documentation](https://ui.shadcn.com/)

### 財務指標說明

- [資產負債表 (Balance Sheet)](https://www.investopedia.com/terms/b/balancesheet.asp)
- [負債比率 (Debt Ratio)](https://www.investopedia.com/terms/d/debtratio.asp)

---

## 總結

本次開發成功實現了資產負債表功能模組，包含 4 個核心財務指標的完整視覺化與數據分析。所有組件遵循一致的設計模式，提供良好的使用者體驗。專案已成功部署到 GitHub Pages，並完成程式碼提交。

**開發成果：**
- ✅ 4 個財務指標組件 (總資產、總負債、股東權益、負債比率)
- ✅ 完整的資料視覺化 (趨勢圖、卡片、表格)
- ✅ QoQ 成長率自動計算
- ✅ 響應式設計
- ✅ 錯誤處理機制
- ✅ 成功編譯與部署
- ✅ 程式碼提交到 GitHub

**部署資訊：**
- 網址: https://yungkeng.github.io/US_Stock/
- 最新提交: a62bf8f
- 建置時間: 10.52s
- 部署狀態: Published

---

**文件版本：** 1.0  
**最後更新：** 2025-10-27  
**作者：** Manus AI Agent

