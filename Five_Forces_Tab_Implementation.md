# 五力分析頁籤功能開發文件

## 📅 開發日期
2025-10-27

## 🎯 功能概述

本次開發實現了個股資訊的「五力」分析頁籤，提供投資者從五個維度全面評估股票的投資價值：

1. **競爭力** - 市場地位和競爭優勢
2. **盈利** - 盈利能力和財務表現
3. **風險** - 財務風險和經營風險
4. **估值** - 股價估值水平
5. **籌碼與技術** - 籌碼面和技術面分析

---

## 🏗️ 技術架構

### 資料來源

使用三個 API hooks 獲取數據：

1. **useFinancialRatios** - 財務比率數據
   - ROE、ROA、毛利率、淨利率
   - P/E、P/B、P/S
   - 流動比率、速動比率

2. **useBalanceSheet** - 資產負債表數據
   - 總資產、總負債
   - 負債比率計算

3. **useStockDetail** - 股票詳情數據
   - 市值、股價
   - 成交量、平均成交量
   - 漲跌幅

### 組件結構

```
FiveForcesTab
├── 五力雷達圖 (RadarChart)
│   └── 顯示五個維度的評分
└── 詳細分析卡片 (6 個 Card)
    ├── 競爭力卡片
    ├── 盈利卡片
    ├── 風險卡片
    ├── 估值卡片
    ├── 籌碼與技術卡片
    └── 綜合評分卡片
```

---

## 📊 評分系統

### 1. 競爭力評分 (0-100 分)

**計算公式**:
```typescript
competitivenessScore = min(100, (ROE / 0.2) × 100)
```

**評分標準**:
- ROE ≥ 20%: 100 分（優秀）
- ROE = 10%: 50 分（中等）
- ROE ≤ 0%: 0 分（差）

**顯示指標**:
- ROE (股東權益報酬率)
- 市值

### 2. 盈利評分 (0-100 分)

**計算公式**:
```typescript
profitabilityScore = min(100, (ROA / 0.15) × 50 + (grossProfitMargin / 0.5) × 50)
```

**評分標準**:
- ROA ≥ 15% + 毛利率 ≥ 50%: 100 分
- ROA = 7.5% + 毛利率 = 25%: 50 分
- ROA ≤ 0% + 毛利率 ≤ 0%: 0 分

**顯示指標**:
- ROA (資產報酬率)
- 毛利率
- 淨利率

### 3. 風險評分 (0-100 分)

**計算公式**:
```typescript
riskScore = min(100, (1 - min(1, debtRatio)) × 50 + min(currentRatio / 2, 1) × 50)
```

**評分標準**:
- 負債比率 = 0% + 流動比率 ≥ 2: 100 分（低風險）
- 負債比率 = 50% + 流動比率 = 1: 50 分（中等風險）
- 負債比率 ≥ 100% + 流動比率 < 1: 0 分（高風險）

**顯示指標**:
- 負債比率 (總負債 / 總資產)
- 流動比率
- 速動比率

### 4. 估值評分 (0-100 分)

**計算公式**:
```typescript
peScore = pe > 0 && pe < 30 ? (1 - |pe - 15| / 15) × 100 : 50
pbScore = pb > 0 && pb < 5 ? (1 - |pb - 2| / 2) × 100 : 50
valuationScore = min(100, (peScore + pbScore) / 2)
```

**評分標準**:
- P/E = 15 + P/B = 2: 100 分（理想估值）
- P/E = 30 + P/B = 5: 50 分（偏高）
- P/E > 30 或 P/B > 5: < 50 分（高估）

**顯示指標**:
- P/E (本益比)
- P/B (股價淨值比)
- P/S (股價營收比)

### 5. 籌碼與技術評分 (0-100 分)

**計算公式**:
```typescript
technicalScore = min(100, min(volumeRatio, 2) / 2 × 50 + (priceChange > 0 ? 50 : 30))
```

**評分標準**:
- 量比 ≥ 2 + 上漲: 100 分（強勢）
- 量比 = 1 + 上漲: 75 分（正常）
- 量比 < 1 + 下跌: < 50 分（弱勢）

**顯示指標**:
- 成交量
- 量比 (成交量 / 平均成交量)
- 漲跌幅

### 6. 綜合評分

**計算公式**:
```typescript
avgScore = (競爭力 + 盈利 + 風險 + 估值 + 籌碼與技術) / 5
```

**評級標準**:
- ≥ 70 分: 優秀 (綠色)
- 40-69 分: 中等 (黃色)
- < 40 分: 需改善 (紅色)

---

## 🎨 視覺化設計

### 1. 五力雷達圖

**組件**: Recharts RadarChart

**特點**:
- 五個維度環繞中心
- 藍色填充區域 (#3b82f6, 透明度 60%)
- 評分範圍 0-100
- Tooltip 顯示詳細數值

**佈局**:
```
        競爭力
           |
籌碼與技術 ─┼─ 盈利
           |
      估值 ─┴─ 風險
```

### 2. 詳細分析卡片

**佈局**: 響應式網格
- 行動版: 1 欄
- 平板版: 2 欄
- 桌面版: 3 欄

**卡片結構**:
```
┌─────────────────────┐
│ 標題 + 圖標         │
├─────────────────────┤
│ 評分 (大字體)       │
│ 顏色標示            │
├─────────────────────┤
│ 詳細指標列表        │
│ - 指標名稱: 數值    │
│ - 指標名稱: 數值    │
└─────────────────────┘
```

**圖標設計**:
- 競爭力: TrendingUp (上升趨勢)
- 盈利: DollarSign (美元符號)
- 風險: AlertTriangle (警告三角)
- 估值: Calculator (計算機)
- 籌碼與技術: BarChart3 (柱狀圖)

### 3. 顏色系統

**評分顏色**:
| 評分範圍 | 文字顏色 | 背景顏色 | 評級 |
|---------|---------|---------|------|
| ≥ 70 | text-green-600 | bg-green-100 | 優秀 |
| 40-69 | text-yellow-600 | bg-yellow-100 | 中等 |
| < 40 | text-red-600 | bg-red-100 | 需改善 |

**數值顏色**:
- 正值/上漲: text-red-600 (紅色)
- 負值/下跌: text-green-600 (綠色)

---

## 📱 響應式設計

### 網格佈局

```css
grid grid-cols-1           /* 行動版：1 欄 */
md:grid-cols-2             /* 平板版：2 欄 */
lg:grid-cols-3             /* 桌面版：3 欄 */
```

### 雷達圖

```typescript
<ResponsiveContainer width="100%" height={400}>
  <RadarChart data={fiveForces}>
    {/* ... */}
  </RadarChart>
</ResponsiveContainer>
```

---

## 🔧 技術實現細節

### useMemo 優化

```typescript
const fiveForces = useMemo<ForceScore[]>(() => {
  // 計算五力評分
}, [ratiosData, balanceData, stockData]);

const detailedMetrics = useMemo(() => {
  // 計算詳細指標
}, [ratiosData, balanceData, stockData]);
```

### 錯誤處理

```typescript
if (isLoading) {
  return <Loader2 className="h-8 w-8 animate-spin" />;
}

if (fiveForces.length === 0 || !detailedMetrics) {
  return <div className="text-gray-500">無資料</div>;
}
```

### 動態顏色函數

```typescript
const getScoreColor = (score: number) => {
  if (score >= 70) return 'text-green-600';
  if (score >= 40) return 'text-yellow-600';
  return 'text-red-600';
};

const getScoreBgColor = (score: number) => {
  if (score >= 70) return 'bg-green-100';
  if (score >= 40) return 'bg-yellow-100';
  return 'bg-red-100';
};
```

---

## 🚀 部署資訊

### Git 提交記錄

```bash
# 功能開發
commit d0a3c86
feat: Implement Five Forces analysis tab with radar chart and detailed metrics

# 文件更新
commit 7c199ad
docs: Mark Five Forces tab as completed in todo.md
```

### 建置輸出

```
dist/index.html                     1.55 kB
dist/assets/index-voT92-Zv.css     90.31 kB (gzip: 15.28 kB)
dist/assets/index-B19WikUT.js   1,859.94 kB (gzip: 430.12 kB)
```

### 部署狀態

- ✅ 編譯成功（11.36 秒）
- ✅ 部署到 GitHub Pages
- ✅ 程式碼提交到 GitHub

---

## 🧪 測試建議

### 功能測試

1. **雷達圖測試**
   - 驗證五個維度正確顯示
   - 檢查評分範圍 0-100
   - 確認 Tooltip 顯示正確數值
   - 測試雷達圖響應式縮放

2. **評分計算測試**
   - 驗證各維度評分計算正確
   - 檢查綜合評分平均值正確
   - 確認評級標籤正確（優秀/中等/需改善）

3. **詳細指標測試**
   - 驗證所有指標數值顯示正確
   - 檢查百分比格式化正確
   - 確認數值顏色正確（紅/綠）

4. **響應式測試**
   - 測試不同螢幕尺寸的佈局
   - 驗證卡片網格正確調整
   - 確認雷達圖自適應大小

### 測試案例

測試不同類型的股票：

| 股票 | 特點 | 預期結果 |
|------|------|---------|
| AAPL | 高盈利、低風險 | 盈利和風險評分高 |
| TSLA | 高成長、高估值 | 競爭力高、估值低 |
| F | 傳統產業、低估值 | 估值高、盈利中等 |
| NVDA | 高科技、高毛利 | 盈利和競爭力高 |

---

## ⚠️ 已知限制

### 評分系統

1. **主觀性**
   - 評分標準基於一般性假設
   - 不同產業的理想指標可能不同
   - 建議結合產業特性解讀

2. **數據依賴**
   - 依賴 API 數據的準確性和及時性
   - 部分指標可能缺失或為 0
   - 需要處理異常值

3. **簡化計算**
   - 評分公式相對簡化
   - 未考慮產業平均值
   - 未考慮歷史趨勢

### UI 限制

1. **雷達圖**
   - 固定高度 400px
   - 五個維度固定位置
   - 不支援自訂維度

2. **卡片佈局**
   - 固定 6 個卡片
   - 不支援自訂排序
   - 行動版需要滾動

---

## 🔮 未來改進方向

### 短期改進

1. **產業比較**
   - 添加產業平均值對比
   - 顯示相對排名
   - 同業比較功能

2. **歷史趨勢**
   - 顯示評分歷史變化
   - 趨勢圖表
   - 改善/惡化提示

3. **自訂權重**
   - 允許使用者調整各維度權重
   - 個人化綜合評分
   - 保存偏好設定

### 中期改進

1. **更多指標**
   - 添加更多財務指標
   - 技術指標擴展
   - 籌碼面深度分析

2. **評分說明**
   - 每個維度的詳細說明
   - 評分計算透明化
   - 改善建議

3. **報告生成**
   - 自動生成分析報告
   - PDF 匯出
   - 分享功能

### 長期改進

1. **AI 分析**
   - 機器學習優化評分模型
   - 智能投資建議
   - 風險預警

2. **多維度擴展**
   - 超過五個維度的分析
   - 自訂分析維度
   - 3D 視覺化

3. **即時更新**
   - WebSocket 即時數據
   - 評分即時變化
   - 警報通知

---

## 📚 相關資源

### API 文件
- [FMP Financial Ratios API](https://site.financialmodelingprep.com/developer/docs#financial-ratios)
- [FMP Balance Sheet API](https://site.financialmodelingprep.com/developer/docs#balance-sheet)

### 技術文件
- [Recharts RadarChart](https://recharts.org/en-US/api/RadarChart)
- [React Query](https://tanstack.com/query/latest)
- [Shadcn/ui](https://ui.shadcn.com/)

### 投資分析參考
- [財務比率分析](https://www.investopedia.com/terms/f/financial-ratios.asp)
- [估值方法](https://www.investopedia.com/terms/v/valuation.asp)
- [技術分析](https://www.investopedia.com/terms/t/technicalanalysis.asp)

---

## ✅ 總結

五力分析頁籤功能已成功開發並部署，提供投資者從五個維度全面評估股票的投資價值。主要特點包括：

1. ✅ **雷達圖視覺化**: 直觀展示五個維度的評分
2. ✅ **智能評分系統**: 基於財務指標自動計算評分
3. ✅ **詳細指標展示**: 每個維度的詳細財務指標
4. ✅ **綜合評分**: 五個維度的平均評分和評級
5. ✅ **響應式設計**: 支援各種螢幕尺寸
6. ✅ **顏色標示**: 清晰的視覺化評級系統

**開發狀態**: ✅ 完成  
**部署狀態**: ✅ 已部署  
**文件狀態**: ✅ 完整

---

**建立時間**: 2025-10-27  
**建立者**: Manus AI Agent  
**版本**: 1.0

