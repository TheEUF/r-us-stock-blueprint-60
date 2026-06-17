# 完整損益表（22 個財務項目 × 5 年）技術參考文件

## 文件說明

本文件記錄了「完整損益表」的實作方式，顯示 22 個財務項目的近 5 年資料。雖然這個版本不符合最終的產品需求（需要三個子分頁 + 趨勢圖），但其技術實作方式可作為未來優化的參考。

**實作時間**: 2025-10-26  
**狀態**: 已被新版本替換  
**用途**: 技術參考、未來可能的「詳細財報表」功能

---

## 功能特點

### 1. 顯示項目

**22 個財務項目**（按損益表順序）:

| 序號 | 項目名稱 | API Key | 顯示比率 | 強調 |
|-----|---------|---------|---------|-----|
| 1 | 營收 | revenue | - | ✅ |
| 2 | 營業成本 | costOfRevenue | - | - |
| 3 | 毛利 | grossProfit | grossProfitRatio | ✅ |
| 4 | - | - | - | 分隔線 |
| 5 | 研發費用 | researchAndDevelopmentExpenses | - | - |
| 6 | 銷售及管理費用 | sellingGeneralAndAdministrativeExpenses | - | - |
| 7 | 營業費用 | operatingExpenses | - | - |
| 8 | - | - | - | 分隔線 |
| 9 | EBITDA | ebitda | ebitdaratio | ✅ |
| 10 | 折舊及攤銷 | depreciationAndAmortization | - | - |
| 11 | 營業利益 | operatingIncome | operatingIncomeRatio | ✅ |
| 12 | - | - | - | 分隔線 |
| 13 | 利息收入 | interestIncome | - | - |
| 14 | 利息費用 | interestExpense | - | - |
| 15 | 其他收入/費用 | totalOtherIncomeExpensesNet | - | - |
| 16 | - | - | - | 分隔線 |
| 17 | 稅前淨利 | incomeBeforeTax | incomeBeforeTaxRatio | ✅ |
| 18 | 所得稅費用 | incomeTaxExpense | - | - |
| 19 | 淨利 | netIncome | netIncomeRatio | ✅ |
| 20 | - | - | - | 分隔線 |
| 21 | EPS（基本） | eps | - | - |
| 22 | EPS（稀釋） | epsdiluted | - | - |

### 2. 資料範圍

- **年度資料**: 近 5 年（2020-2024）
- **資料來源**: FMP Income Statement API (`period=annual`)
- **排序**: 由新到舊（2024 → 2020）

### 3. 資料格式化

**金額格式化**:
- Trillion (T): >= $1,000,000,000,000
- Billion (B): >= $1,000,000,000
- Million (M): >= $1,000,000
- Thousand (K): >= $1,000
- 小數點後兩位

**百分比格式化**:
- 乘以 100
- 小數點後兩位
- 加上 % 符號

**範例**:
- `391035000000` → `$391.04B`
- `0.4620634982` → `46.21%`

---

## 技術實作

### 1. 組件結構

```typescript
FinancialReportContent
├── Card (財務報表卡片)
│   ├── CardHeader (標題)
│   └── CardContent
│       └── Tabs (分頁切換)
│           ├── TabsList (分頁選單)
│           │   ├── 損益表
│           │   ├── 資產負債表（開發中）
│           │   └── 現金流量表（開發中）
│           └── TabsContent
│               └── IncomeStatementTable (損益表表格)
│                   ├── 載入狀態
│                   ├── 錯誤狀態
│                   ├── 空狀態
│                   └── 表格內容
│                       ├── TableHeader (表頭)
│                       └── TableBody (表格內容)
│                           └── 22 個財務項目
```

### 2. 核心程式碼

#### 格式化函數

```typescript
/**
 * 格式化大數字（Billion/Million）
 */
const formatLargeNumber = (num: number): string => {
  if (num === 0) return '$0';
  
  const absNum = Math.abs(num);
  const sign = num < 0 ? '-' : '';
  
  if (absNum >= 1e12) {
    return `${sign}$${(absNum / 1e12).toFixed(2)}T`;
  } else if (absNum >= 1e9) {
    return `${sign}$${(absNum / 1e9).toFixed(2)}B`;
  } else if (absNum >= 1e6) {
    return `${sign}$${(absNum / 1e6).toFixed(2)}M`;
  } else if (absNum >= 1e3) {
    return `${sign}$${(absNum / 1e3).toFixed(2)}K`;
  } else {
    return `${sign}$${absNum.toFixed(2)}`;
  }
};

/**
 * 格式化百分比
 */
const formatPercentage = (ratio: number): string => {
  return `${(ratio * 100).toFixed(2)}%`;
};
```

#### 財務項目定義

```typescript
const financialItems = [
  { label: '營收', key: 'revenue', isHeader: true },
  { label: '營業成本', key: 'costOfRevenue' },
  { label: '毛利', key: 'grossProfit', showRatio: 'grossProfitRatio' },
  { label: '', key: 'divider1', isDivider: true },
  { label: '研發費用', key: 'researchAndDevelopmentExpenses' },
  { label: '銷售及管理費用', key: 'sellingGeneralAndAdministrativeExpenses' },
  { label: '營業費用', key: 'operatingExpenses' },
  { label: '', key: 'divider2', isDivider: true },
  { label: 'EBITDA', key: 'ebitda', showRatio: 'ebitdaratio' },
  { label: '折舊及攤銷', key: 'depreciationAndAmortization' },
  { label: '營業利益', key: 'operatingIncome', showRatio: 'operatingIncomeRatio', isHeader: true },
  { label: '', key: 'divider3', isDivider: true },
  { label: '利息收入', key: 'interestIncome' },
  { label: '利息費用', key: 'interestExpense' },
  { label: '其他收入/費用', key: 'totalOtherIncomeExpensesNet' },
  { label: '', key: 'divider4', isDivider: true },
  { label: '稅前淨利', key: 'incomeBeforeTax', showRatio: 'incomeBeforeTaxRatio', isHeader: true },
  { label: '所得稅費用', key: 'incomeTaxExpense' },
  { label: '淨利', key: 'netIncome', showRatio: 'netIncomeRatio', isHeader: true },
  { label: '', key: 'divider5', isDivider: true },
  { label: 'EPS（基本）', key: 'eps', isEPS: true },
  { label: 'EPS（稀釋）', key: 'epsdiluted', isEPS: true },
];
```

#### 表格渲染邏輯

```typescript
<TableBody>
  {financialItems.map((item) => {
    // 分隔線
    if (item.isDivider) {
      return (
        <TableRow key={item.key} className="border-t-2 border-gray-300">
          <TableCell colSpan={data.length + 1} className="h-2 p-0"></TableCell>
        </TableRow>
      );
    }

    return (
      <TableRow key={item.key} className={item.isHeader ? 'bg-blue-50 font-semibold' : ''}>
        <TableCell className="font-medium sticky left-0 bg-white z-10">
          {item.label}
        </TableCell>
        {data.map((yearData) => {
          const value = yearData[item.key as keyof typeof yearData];
          
          // EPS 特殊處理
          if (item.isEPS) {
            return (
              <TableCell key={yearData.date} className="text-right">
                ${typeof value === 'number' ? value.toFixed(2) : '0.00'}
              </TableCell>
            );
          }
          
          // 顯示金額和比率
          if (item.showRatio) {
            const ratio = yearData[item.showRatio as keyof typeof yearData];
            return (
              <TableCell key={yearData.date} className="text-right">
                <div>{formatLargeNumber(value as number)}</div>
                <div className="text-xs text-gray-500">
                  {formatPercentage(ratio as number)}
                </div>
              </TableCell>
            );
          }
          
          // 只顯示金額
          return (
            <TableCell key={yearData.date} className="text-right">
              {formatLargeNumber(value as number)}
            </TableCell>
          );
        })}
      </TableRow>
    );
  })}
</TableBody>
```

### 3. React Query Hook

```typescript
/**
 * 使用損益表資料的 Hook
 */
export function useIncomeStatement(
  symbol: string,
  period: 'annual' | 'quarter' = 'annual',
  limit: number = 5
) {
  return useQuery<IncomeStatement[], Error>({
    queryKey: ['incomeStatement', symbol, period, limit],
    queryFn: () => getIncomeStatement(symbol, period, limit),
    staleTime: 1000 * 60 * 60 * 24, // 24 小時
    gcTime: 1000 * 60 * 60 * 48, // 48 小時
    enabled: !!symbol,
  });
}
```

### 4. UI/UX 設計

**表格特點**:
- ✅ 左側欄位固定（sticky），方便橫向滾動
- ✅ 重要項目使用藍色背景強調
- ✅ 分隔線區分不同區塊
- ✅ 支援橫向滾動查看所有年度

**狀態處理**:
- ✅ 載入狀態（Loader2 動畫 + 文字）
- ✅ 錯誤狀態（錯誤訊息）
- ✅ 空狀態（提示訊息）

---

## 測試結果

### 測試案例：Apple Inc. (AAPL)

**測試頁面**: https://yungkeng.github.io/US_Stock/stock/AAPL

**測試結果**:

| 財務項目 | 2024 | 2023 | 2022 | 2021 | 2020 |
|---------|------|------|------|------|------|
| 營收 | $391.04B | $383.29B | $394.33B | $365.82B | $274.51B |
| 毛利 | $180.68B (46.21%) | $169.15B (44.13%) | $170.78B (43.31%) | $152.84B (41.78%) | $104.96B (38.23%) |
| EBITDA | $134.66B (34.44%) | $125.82B (32.83%) | $133.14B (33.76%) | $123.14B (33.66%) | $81.02B (29.51%) |
| 營業利益 | $123.22B (31.51%) | $114.30B (29.82%) | $119.44B (30.29%) | $108.95B (29.78%) | $66.29B (24.15%) |
| 稅前淨利 | $123.49B (31.58%) | $113.74B (29.68%) | $119.10B (30.20%) | $109.21B (29.85%) | $67.09B (24.44%) |
| 淨利 | $93.74B (23.97%) | $96.99B (25.31%) | $99.80B (25.31%) | $94.68B (25.88%) | $57.41B (20.91%) |
| EPS（基本） | $6.11 | $6.16 | $6.15 | $5.67 | $3.31 |
| EPS（稀釋） | $6.08 | $6.13 | $6.11 | $5.61 | $3.28 |

✅ **所有資料顯示正確，格式化正確**

---

## 優點與缺點

### ✅ 優點

1. **資料完整**
   - 顯示 22 個財務項目
   - 涵蓋損益表的所有重要指標
   - 提供 5 年歷史資料

2. **格式化清晰**
   - 大數字格式化（Billion/Million）
   - 百分比格式化
   - 易於閱讀

3. **UI 設計良好**
   - 重要項目強調
   - 分隔線區分區塊
   - 左側欄位固定

4. **技術實作優秀**
   - TypeScript 型別安全
   - React Query 快取管理
   - 完整的狀態處理

### ❌ 缺點

1. **不符合產品需求**
   - 需要三個子分頁（營業總收入/營業利益/稅前純益）
   - 需要趨勢圖（柱狀圖 + QoQ 折線圖）
   - 需要最近 5 季資料卡片
   - 需要季度資料而非年度資料

2. **缺少視覺化**
   - 只有表格，沒有圖表
   - 不易看出趨勢

3. **缺少成長率**
   - 沒有 QoQ 或 YoY 成長率
   - 難以評估成長趨勢

4. **資料粒度不足**
   - 只有年度資料
   - 缺少季度資料

---

## 未來應用場景

雖然這個版本不符合目前的產品需求，但其技術實作可用於以下場景：

### 1. 「詳細財報表」功能

可以作為「查看完整財報」的功能，讓使用者在需要時查看所有財務項目的詳細資料。

**使用場景**:
- 專業投資者需要查看完整的財務項目
- 進行深度財務分析
- 匯出完整財報資料

### 2. 財報比較功能

可以擴充為「多股票財報比較」功能，橫向比較不同公司的財務狀況。

**使用場景**:
- 比較同業公司的財務表現
- 選股分析
- 產業分析

### 3. 財報匯出功能

可以作為財報匯出（CSV/Excel）的資料來源。

**使用場景**:
- 匯出財報資料進行離線分析
- 製作投資報告
- 財務建模

### 4. 年度財報總覽

可以作為「年度財報總覽」功能，提供完整的年度財務資料。

**使用場景**:
- 查看年度財務表現
- 長期趨勢分析
- 年度報告製作

---

## 程式碼保存

完整的程式碼已保存在以下位置：

**組件檔案**: `src/components/FinancialReportContent.tsx`（舊版本，已被替換）

**Hook 檔案**: `src/hooks/useIncomeStatement.ts`（可繼續使用）

**服務層**: `src/services/financialService.ts`（可繼續使用）

**型別定義**: `src/models/financial.ts`（可繼續使用）

---

## 參考資料

### API 文檔

**FMP Income Statement API**:
- 端點: `/api/v3/income-statement/{symbol}?limit=5&period=annual`
- 文檔: https://site.financialmodelingprep.com/developer/docs

### 相關文件

1. **`financial_report_tab_integration_report.md`**
   - 完整的整合報告
   - 技術架構說明

2. **`financial_report_tab_test_result.md`**
   - 詳細的測試結果
   - 測試案例記錄

---

## 總結

這個「完整損益表」的實作雖然不符合最終的產品需求，但其技術實作方式（資料格式化、表格設計、狀態處理）都是優秀的，可以作為未來開發「詳細財報表」或「財報比較」功能的參考。

**保存原因**:
- ✅ 技術實作優秀
- ✅ 可能的未來應用場景
- ✅ 作為技術參考

**替換原因**:
- ❌ 不符合產品需求（需要三個子分頁 + 趨勢圖）
- ❌ 缺少視覺化（圖表）
- ❌ 缺少成長率（QoQ）
- ❌ 資料粒度不足（需要季度資料）

---

**文件撰寫人**: AI Assistant  
**文件日期**: 2025-10-26  
**文件版本**: 1.0  
**狀態**: 技術參考文件

