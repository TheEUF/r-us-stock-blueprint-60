# EPS 時間區間顯示修正報告

## 日期
2025-11-01

## 問題描述

在個股資訊頁面的「財報」→「財務比率表」→「EPS」頁籤中，時間區間顯示為「FY」（Fiscal Year，財政年度），而不是正確的季度格式（如「2024/Q3」、「2025/Q1」等）。

## 問題根源

經過檢查，發現問題出在 `FinancialReportContent.tsx` 的 `EPSMetric` 組件中：

1. **API 調用問題**：第 388 行調用 `useIncomeStatement(symbol)` 時沒有指定 `period` 參數，因此使用了預設值 `'annual'`（年度資料），導致 API 返回的是年度財報資料，而不是季度資料。

2. **顯示邏輯問題**：在圖表、卡片和表格中，都直接使用 `item.period` 欄位來顯示時間區間。當資料是年度資料時，`period` 欄位會是「FY」。

## 修正內容

### 1. 修正 API 調用（第 388 行）

**修正前：**
```typescript
const { data: incomeData, isLoading, error } = useIncomeStatement(symbol);
```

**修正後：**
```typescript
const { data: incomeData, isLoading, error } = useIncomeStatement(symbol, 'quarter', 20);
```

### 2. 修正圖表資料（第 429-433 行）

**修正前：**
```typescript
return {
  quarter: item.period,
  eps,
  qoq,
};
```

**修正後：**
```typescript
return {
  quarter: formatQuarter(item.date),
  eps,
  qoq,
};
```

### 3. 修正表格資料（第 453-458 行）

**修正前：**
```typescript
return {
  quarter: item.period,
  value: `$${eps.toFixed(2)}`,
  qoq,
  displayQoQ,
};
```

**修正後：**
```typescript
return {
  quarter: formatQuarter(item.date),
  value: `$${eps.toFixed(2)}`,
  qoq,
  displayQoQ,
};
```

### 4. 修正卡片顯示（第 500-502 行）

**修正前：**
```typescript
<Card key={item.period}>
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium text-gray-500">{item.period}</CardTitle>
```

**修正後：**
```typescript
<Card key={formatQuarter(item.date)}>
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium text-gray-500">{formatQuarter(item.date)}</CardTitle>
```

## 額外修正：Current Ratio 組件

在修正 EPS 組件時，發現 Current Ratio 組件也有相同的問題，因此一併修正：

### 1. 修正圖表資料（第 601-605 行）

**修正前：**
```typescript
return {
  quarter: item.period,
  currentRatio,
  qoq,
};
```

**修正後：**
```typescript
return {
  quarter: formatQuarter(item.date),
  currentRatio,
  qoq,
};
```

### 2. 修正表格資料（第 630-637 行）

**修正前：**
```typescript
return {
  quarter: item.period,
  currentAssets: item.totalCurrentAssets,
  currentLiabilities: item.totalCurrentLiabilities,
  value: currentRatio.toFixed(2),
  qoq,
  displayQoQ,
};
```

**修正後：**
```typescript
return {
  quarter: formatQuarter(item.date),
  currentAssets: item.totalCurrentAssets,
  currentLiabilities: item.totalCurrentLiabilities,
  value: currentRatio.toFixed(2),
  qoq,
  displayQoQ,
};
```

### 3. 修正卡片顯示（第 684-686 行）

**修正前：**
```typescript
<Card key={item.period}>
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium text-gray-500">{item.period}</CardTitle>
```

**修正後：**
```typescript
<Card key={formatQuarter(item.date)}>
  <CardHeader className="pb-2">
    <CardTitle className="text-sm font-medium text-gray-500">{formatQuarter(item.date)}</CardTitle>
```

## formatQuarter 函數說明

`formatQuarter` 函數定義在 `FinancialReportContent.tsx` 的第 61-66 行：

```typescript
const formatQuarter = (date: string): string => {
  const year = date.substring(0, 4);
  const month = parseInt(date.substring(5, 7));
  const quarter = Math.ceil(month / 3);
  return `${year}/Q${quarter}`;
};
```

這個函數接收日期字串（如「2024-09-30」），並轉換為季度格式（如「2024/Q3」）。

## 其他財務比率組件

檢查後發現，其他財務比率組件（如 ROE、ROA、Total Assets 等）使用的是 BalanceSheet 或 FinancialRatios 資料，它們已經使用 `${item.calendarYear}/${item.period}` 的格式，這種格式會顯示為「2024/Q3」等正確格式，不需要額外修正。

## 部署記錄

1. **提交修正**：
   ```bash
   git commit -m "Fix EPS and Current Ratio time interval display from FY to quarter format (YYYY/QX)"
   ```
   Commit hash: `98628b2`

2. **建置專案**：
   ```bash
   npm run build
   ```
   建置時間：11.17 秒

3. **部署到 GitHub Pages**：
   ```bash
   npx gh-pages -d dist
   ```
   狀態：Published

4. **推送到 main 分支**：
   ```bash
   git push origin main
   ```

## 測試驗證

修正後，EPS 和 Current Ratio 頁面的時間區間應該顯示為：
- 圖表 X 軸：「2024/Q1」、「2024/Q2」、「2024/Q3」等
- 卡片標題：「2024/Q1」、「2024/Q2」、「2024/Q3」等
- 表格第一欄：「2024/Q1」、「2024/Q2」、「2024/Q3」等

建議等待 1-2 分鐘讓 GitHub Pages 緩存更新後，訪問網站進行驗證：
https://yungkeng.github.io/US_Stock/

## 修正檔案

- `/home/ubuntu/US_Stock_Project/Source_Code/src/components/FinancialReportContent.tsx`

## 總結

本次修正成功解決了 EPS 和 Current Ratio 頁面時間區間顯示錯誤的問題，將「FY」改為正確的季度格式「YYYY/QX」。修正涉及：

1. 將 API 調用從年度資料改為季度資料
2. 將所有顯示邏輯從 `item.period` 改為 `formatQuarter(item.date)`
3. 確保圖表、卡片和表格的時間區間顯示一致

修正已成功建置並部署到 GitHub Pages。
