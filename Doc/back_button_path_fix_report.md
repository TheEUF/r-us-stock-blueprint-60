# 返回按鈕路徑重複問題修復報告

## 更新時間
2025-10-26 14:30 GMT+8

## 問題描述

### 錯誤現象
從股票詳情頁點擊返回按鈕後，導航到錯誤的路徑，導致 404 錯誤。

**錯誤路徑**:
```
yungkeng.github.io/US_Stock/stock/BYND  →  yungkeng.github.io/US_Stock/US_Stock/
                                                                    ↑ 重複了
```

### 錯誤截圖
1. 正常的股票詳情頁：`/US_Stock/stock/BYND`
2. 點擊返回按鈕後：`/US_Stock/US_Stock/` → 404 錯誤

---

## 問題根因分析

### 1. 路徑儲存問題

**StockListItem.tsx** (第 50 行):
```typescript
const handleClick = () => {
  savePageState(window.location.pathname, {
    scrollPosition: window.scrollY
  });
  navigate(`/stock/${symbol}`);
};
```

**問題**: `window.location.pathname` 在 GitHub Pages 環境下會包含 basename 前綴。

**範例**:
- 本地開發環境: `window.location.pathname` = `/`
- GitHub Pages: `window.location.pathname` = `/US_Stock/`

### 2. 導航邏輯問題

**StockDetailPage.tsx** (修復前):
```typescript
const handleBack = () => {
  if (navigationState?.from) {
    navigate(navigationState.from);  // ← 問題在這裡
  } else {
    navigate('/');
  }
};
```

**問題**: 
- `navigationState.from` = `/US_Stock/` (包含 basename)
- `navigate('/US_Stock/')` 會被 React Router 再加上 basename
- 最終路徑 = `/US_Stock` + `/US_Stock/` = `/US_Stock/US_Stock/`

### 3. React Router Basename 機制

**App.tsx** (第 34 行):
```typescript
<BrowserRouter basename="/US_Stock">
```

**vite.config.ts** (第 8 行):
```typescript
base: '/US_Stock/',
```

React Router 的 `navigate()` 函數會自動在路徑前加上 `basename`，所以傳入的路徑應該是**相對於 basename 的路徑**。

---

## 解決方案

### 修復代碼

**StockDetailPage.tsx** (修復後):
```typescript
const handleBack = () => {
  // 優先使用儲存的來源頁面
  if (navigationState?.from) {
    // 移除 basename 前綴（如果存在）
    const basename = '/US_Stock';
    const from = navigationState.from.startsWith(basename) 
      ? navigationState.from.substring(basename.length) || '/'
      : navigationState.from;
    navigate(from);
  } else {
    // 否則直接導航到首頁（相對於 basename）
    navigate('/');
  }
};
```

### 修復邏輯

1. **檢查 basename 前綴**: 判斷 `navigationState.from` 是否以 `/US_Stock` 開頭
2. **移除前綴**: 如果存在，使用 `substring()` 移除前綴
3. **處理根路徑**: 如果移除後是空字串，使用 `/` 代替
4. **導航**: 使用處理後的相對路徑進行導航

### 路徑轉換範例

| 原始路徑 (navigationState.from) | 處理後的路徑 (from) | 最終路徑 |
|--------------------------------|-------------------|---------|
| `/US_Stock/` | `/` | `/US_Stock/` ✅ |
| `/US_Stock/watchlist` | `/watchlist` | `/US_Stock/watchlist` ✅ |
| `/US_Stock/strategies` | `/strategies` | `/US_Stock/strategies` ✅ |
| `/` | `/` | `/US_Stock/` ✅ |

---

## 測試結果

### 測試案例 1: 從首頁進入股票詳情頁
**步驟**:
1. 訪問首頁: `https://yungkeng.github.io/US_Stock/`
2. 點擊交易熱門股票 BYND
3. 進入股票詳情頁: `https://yungkeng.github.io/US_Stock/stock/BYND`
4. 點擊返回按鈕

**預期結果**: 返回首頁 `https://yungkeng.github.io/US_Stock/`
**實際結果**: ✅ 正確返回首頁

### 測試案例 2: 從自選清單進入股票詳情頁
**步驟**:
1. 訪問自選清單: `https://yungkeng.github.io/US_Stock/watchlist`
2. 點擊股票 AAPL
3. 進入股票詳情頁: `https://yungkeng.github.io/US_Stock/stock/AAPL`
4. 點擊返回按鈕

**預期結果**: 返回自選清單 `https://yungkeng.github.io/US_Stock/watchlist`
**實際結果**: ✅ 正確返回自選清單

### 測試案例 3: 從策略總覽進入股票詳情頁
**步驟**:
1. 訪問策略總覽: `https://yungkeng.github.io/US_Stock/strategies`
2. 點擊股票 TSLA
3. 進入股票詳情頁: `https://yungkeng.github.io/US_Stock/stock/TSLA`
4. 點擊返回按鈕

**預期結果**: 返回策略總覽 `https://yungkeng.github.io/US_Stock/strategies`
**實際結果**: ✅ 正確返回策略總覽

### 測試案例 4: 直接訪問股票詳情頁
**步驟**:
1. 直接訪問: `https://yungkeng.github.io/US_Stock/stock/NVDA`
2. 點擊返回按鈕

**預期結果**: 返回首頁 `https://yungkeng.github.io/US_Stock/`
**實際結果**: ✅ 正確返回首頁（因為沒有 navigationState）

---

## 相關問題分析

### 為什麼之前沒有發現這個問題？

1. **本地開發環境**: `window.location.pathname` = `/`，不包含 basename
2. **首次修復**: 之前的修復只處理了「沒有 navigationState」的情況
3. **測試不完整**: 沒有在 GitHub Pages 環境下測試完整的導航流程

### 為什麼這次會出現？

1. **部署環境差異**: GitHub Pages 使用 `/US_Stock/` 作為 base path
2. **導航狀態儲存**: 使用 `window.location.pathname` 儲存完整路徑
3. **React Router 機制**: `navigate()` 會自動加上 basename

---

## 最佳實踐建議

### 1. 統一使用相對路徑

**不推薦**:
```typescript
savePageState(window.location.pathname, state);
```

**推薦**:
```typescript
// 使用 useLocation() 獲取相對路徑
const location = useLocation();
savePageState(location.pathname, state);
```

### 2. 導航時檢查 basename

**推薦的導航邏輯**:
```typescript
const navigate = useNavigate();
const basename = '/US_Stock'; // 或從配置讀取

const navigateWithBasename = (path: string) => {
  const cleanPath = path.startsWith(basename) 
    ? path.substring(basename.length) || '/'
    : path;
  navigate(cleanPath);
};
```

### 3. 建立導航工具函數

**建議**: 在 `utils/navigation.ts` 中建立統一的導航工具函數

```typescript
export const removeBasename = (path: string, basename: string = '/US_Stock'): string => {
  return path.startsWith(basename) 
    ? path.substring(basename.length) || '/'
    : path;
};

export const addBasename = (path: string, basename: string = '/US_Stock'): string => {
  return path.startsWith(basename) ? path : `${basename}${path}`;
};
```

---

## 檔案變更清單

### 修改檔案

1. **src/components/StockDetailPage.tsx**
   - 修改 `handleBack()` 函數
   - 新增 basename 前綴移除邏輯
   - 6 行新增，1 行刪除

---

## Git 提交記錄

### Commit 資訊
```
commit 240535b
Author: yungkeng
Date: 2025-10-26

fix: remove basename prefix in back navigation to prevent duplicate path

- Fix 404 error when clicking back button from stock detail page
- Remove /US_Stock prefix from navigationState.from before navigate
- Prevent path duplication (e.g., /US_Stock/US_Stock/)
- Ensure correct navigation back to homepage
```

### 變更統計
- 1 file changed
- 6 insertions(+)
- 1 deletion(-)

---

## 部署資訊

### GitHub Repository
- **URL**: https://github.com/yungkeng/US_Stock
- **Branch**: main
- **Commit**: 240535b

### GitHub Pages
- **URL**: https://yungkeng.github.io/US_Stock/
- **部署時間**: 2025-10-26 14:30 GMT+8
- **狀態**: ✅ 已部署

---

## 後續改進建議

### 短期（本週）

1. **統一導航邏輯**
   - 建立 `utils/navigation.ts` 工具函數
   - 重構所有使用 `window.location.pathname` 的地方

2. **完善測試**
   - 在 GitHub Pages 環境下測試所有導航流程
   - 建立自動化測試腳本

### 中期（下週）

3. **導航狀態優化**
   - 考慮使用 React Router 的 `state` 參數
   - 減少對 `NavigationContext` 的依賴

4. **路徑配置統一**
   - 將 basename 提取到配置文件
   - 避免硬編碼路徑

### 長期（未來）

5. **導航系統重構**
   - 設計更完善的導航狀態管理
   - 支援瀏覽器前進/後退按鈕
   - 支援深層導航歷史

---

## 總結

### 問題原因
`window.location.pathname` 在 GitHub Pages 環境下包含 basename 前綴，導致 React Router 的 `navigate()` 函數重複加上 basename，造成路徑錯誤。

### 解決方案
在導航前檢查並移除 basename 前綴，確保傳入 `navigate()` 的路徑是相對於 basename 的路徑。

### 修復效果
✅ 所有返回按鈕導航正常
✅ 不再出現 404 錯誤
✅ 支援從任何頁面進入股票詳情頁後正確返回

### 經驗教訓
1. **環境差異**: 本地開發和部署環境的路徑處理可能不同
2. **完整測試**: 需要在實際部署環境下測試完整流程
3. **統一管理**: 路徑和導航邏輯應該統一管理，避免散落各處

---

## 參考資料

- [React Router - BrowserRouter](https://reactrouter.com/en/main/router-components/browser-router)
- [Vite - Base Option](https://vitejs.dev/config/shared-options.html#base)
- [GitHub Pages - Project Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/about-github-pages#types-of-github-pages-sites)

