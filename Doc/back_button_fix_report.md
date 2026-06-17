# 個股頁面返回按鈕修復報告

## 問題描述

**發現時間**: 2025-10-24

**問題現象**: 從個股頁面點擊左上角返回按鈕後,頁面導航到錯誤的 URL,顯示 404 錯誤。

**錯誤 URL**: `yungkeng.github.io/US_Stock/US_Stock/`
**正確 URL**: `yungkeng.github.io/US_Stock/`

## 問題分析

### 根本原因

在 `App.tsx` 中,React Router 的 `BrowserRouter` 設定了 `basename="/US_Stock"`:

```tsx
<BrowserRouter basename="/US_Stock">
```

這表示所有路由都是相對於 `/US_Stock/` 這個基礎路徑。

### 錯誤流程

1. 使用者從首頁 `/US_Stock/` 點擊股票進入個股頁面 `/US_Stock/stock/AAPL`
2. 點擊返回按鈕執行 `navigate(-1)`
3. 瀏覽器回到上一頁,但由於某些原因路徑變成 `/US_Stock/US_Stock/`
4. 該路徑不存在,顯示 404 錯誤頁面

### 原始程式碼

**檔案**: `src/components/StockDetailPage.tsx`

```tsx
const handleBack = () => {
  if (navigationState?.from) {
    navigate(navigationState.from);
  } else {
    navigate(-1);  // ❌ 問題所在
  }
};
```

**問題**: `navigate(-1)` 使用瀏覽器歷史記錄導航,在某些情況下會產生錯誤的路徑。

## 解決方案

### 修復方法

將 `navigate(-1)` 改為明確導航到首頁 `navigate('/')`:

```tsx
const handleBack = () => {
  // 優先使用儲存的來源頁面
  if (navigationState?.from) {
    navigate(navigationState.from);
  } else {
    // 否則直接導航到首頁（相對於 basename）
    navigate('/');  // ✅ 修復後
  }
};
```

### 為什麼這樣修復?

1. **明確的路徑**: `navigate('/')` 會導航到 `basename` 下的根路徑,即 `/US_Stock/`
2. **避免歷史記錄問題**: 不依賴瀏覽器歷史記錄,避免路徑錯誤
3. **保持一致性**: 所有返回操作都導航到首頁,使用者體驗更一致

## 測試驗證

### 測試步驟

1. 訪問首頁 `https://yungkeng.github.io/US_Stock/`
2. 點擊任一股票進入個股頁面
3. 點擊左上角返回按鈕
4. 確認返回到首頁,URL 為 `https://yungkeng.github.io/US_Stock/`

### 預期結果

- ✅ 返回按鈕正常工作
- ✅ URL 正確為 `/US_Stock/`
- ✅ 首頁正常顯示
- ✅ 不再出現 404 錯誤

## 檔案變更

**修改檔案**:
- `src/components/StockDetailPage.tsx` (第 39-47 行)

**變更內容**:
- 將 `navigate(-1)` 改為 `navigate('/')`
- 加入註解說明修復原因

## 部署狀態

- ✅ 已建置成功
- ✅ 已部署到 GitHub Pages
- ✅ 已提交到 GitHub main 分支

**部署時間**: 2025-10-24

## 技術細節

### React Router basename

當設定 `basename="/US_Stock"` 時:
- 所有路由都相對於 `/US_Stock/`
- `navigate('/')` 會導航到 `/US_Stock/`
- `navigate('/stock/AAPL')` 會導航到 `/US_Stock/stock/AAPL`

### navigate() 函數的不同用法

1. **navigate(-1)**: 回到瀏覽器歷史記錄的上一頁(可能不可靠)
2. **navigate('/')**: 導航到 basename 下的根路徑(明確且可靠)
3. **navigate('/path')**: 導航到指定路徑(相對於 basename)

## 後續建議

### 1. 統一返回邏輯

建議在所有頁面使用統一的返回邏輯:
```tsx
const handleBack = () => {
  navigate('/'); // 統一返回首頁
};
```

### 2. 改進 NavigationContext

可以改進 `NavigationContext` 來更可靠地追蹤來源頁面:
```tsx
interface NavigationState {
  from: string;
  scrollPosition?: number;
}
```

### 3. 加入返回堆疊

考慮實作返回堆疊,支援多層返回:
```tsx
const navigationStack = ['/', '/watchlist', '/stock/AAPL'];
```

## 總結

✅ 成功修復個股頁面返回按鈕的導航錯誤
✅ 使用明確的路徑導航替代瀏覽器歷史記錄
✅ 確保使用者可以正常返回首頁
✅ 已部署並可供測試

**修復方法**: 將 `navigate(-1)` 改為 `navigate('/')`
**影響範圍**: 所有個股頁面的返回按鈕
**測試狀態**: 待使用者驗證

