# GitHub Pages 部署指引

本文件提供完整的 GitHub Pages 部署流程，讓協作者可以 step by step 完成部署到 `yungkeng.github.io/US_Stock/`。

---

## 📋 目錄

1. [前置準備](#前置準備)
2. [環境設置](#環境設置)
3. [配置檢查](#配置檢查)
4. [部署流程](#部署流程)
5. [驗證部署](#驗證部署)
6. [常見問題](#常見問題)
7. [回滾操作](#回滾操作)

---

## 前置準備

### 1. 必要工具

確保已安裝以下工具：

| 工具 | 版本要求 | 檢查命令 | 安裝連結 |
|------|---------|---------|---------|
| **Node.js** | >= 18.0.0 | `node --version` | [nodejs.org](https://nodejs.org/) |
| **npm** | >= 9.0.0 | `npm --version` | 隨 Node.js 安裝 |
| **Git** | >= 2.30.0 | `git --version` | [git-scm.com](https://git-scm.com/) |

### 2. GitHub 權限

確保您有以下權限：

- ✅ 對 `yungkeng/US_Stock` 倉庫的 **Write** 權限
- ✅ 能夠推送到 `main` 分支
- ✅ 能夠推送到 `gh-pages` 分支

### 3. 克隆倉庫

```bash
# 克隆倉庫
git clone https://github.com/yungkeng/US_Stock.git

# 進入專案目錄
cd US_Stock

# 進入源代碼目錄
cd Source_Code
```

---

## 環境設置

### 1. 安裝依賴

```bash
# 在 Source_Code 目錄下執行
npm install
```

**預期輸出**：
```
added 1234 packages in 30s
```

### 2. 驗證本地開發

```bash
# 啟動開發伺服器
npm run dev
```

**預期輸出**：
```
VITE v5.4.19  ready in 1234 ms

➜  Local:   http://localhost:8080/US_Stock/
➜  Network: use --host to expose
```

**驗證步驟**：
1. 打開瀏覽器訪問 `http://localhost:8080/US_Stock/`
2. 確認頁面正常顯示
3. 測試基本功能（首頁、股票搜尋等）
4. 按 `Ctrl + C` 停止開發伺服器

---

## 配置檢查

### 1. 檢查 Vite 配置

**文件**: `Source_Code/vite.config.ts`

**必要配置**：
```typescript
export default defineConfig(({ mode }) => ({
  base: '/US_Stock/',  // ✅ 必須是 '/US_Stock/'
  // ... 其他配置
}));
```

**檢查命令**：
```bash
# 在 Source_Code 目錄下執行
grep "base:" vite.config.ts
```

**預期輸出**：
```
  base: '/US_Stock/',
```

### 2. 檢查 React Router 配置

**文件**: `Source_Code/src/App.tsx`

**必要配置**：
```tsx
<BrowserRouter basename="/US_Stock">
  {/* ... */}
</BrowserRouter>
```

**檢查命令**：
```bash
# 在 Source_Code 目錄下執行
grep "basename=" src/App.tsx
```

**預期輸出**：
```tsx
          <BrowserRouter basename="/US_Stock">
```

### 3. 配置對比表

| 配置項 | 正確值 | 錯誤值 | 影響 |
|--------|--------|--------|------|
| vite base | `/US_Stock/` | `/` 或其他 | 資源文件 404 |
| Router basename | `/US_Stock` | 無或其他 | 路由失效 |

**⚠️ 重要**：如果配置不正確，請參考 [修復配置](#修復配置) 章節。

---

## 部署流程

### Step 1: 確保代碼最新

```bash
# 在 US_Stock 目錄下執行
git checkout main
git pull origin main
```

**預期輸出**：
```
Already up to date.
```
或
```
Updating abc1234..def5678
Fast-forward
 Source_Code/src/... | 10 +++++++---
 1 file changed, 7 insertions(+), 3 deletions(-)
```

### Step 2: 編譯專案

```bash
# 進入 Source_Code 目錄
cd Source_Code

# 執行構建
npm run build
```

**預期輸出**：
```
> vite_react_shadcn_ts@0.0.0 build
> vite build

vite v5.4.19 building for production...
✓ 3509 modules transformed.
dist/index.html                     1.55 kB │ gzip:   0.75 kB
dist/assets/index-voT92-Zv.css     90.31 kB │ gzip:  15.28 kB
dist/assets/index-Bh4xPCZk.js   1,878.86 kB │ gzip: 432.98 kB
✓ built in 12.68s
```

**檢查構建結果**：
```bash
# 確認 dist 目錄存在
ls -la dist/

# 預期輸出
drwxr-xr-x  5 user  staff   160 Oct 28 10:00 .
drwxr-xr-x 20 user  staff   640 Oct 28 10:00 ..
drwxr-xr-x  4 user  staff   128 Oct 28 10:00 assets
-rw-r--r--  1 user  staff  1585 Oct 28 10:00 index.html
-rw-r--r--  1 user  staff  1234 Oct 28 10:00 favicon.png
```

### Step 3: 部署到 GitHub Pages

```bash
# 在 Source_Code 目錄下執行
npx gh-pages -d dist
```

**首次執行可能需要安裝 gh-pages**：
```bash
# 如果提示需要安裝，選擇 y
Need to install the following packages:
gh-pages@6.1.1
Ok to proceed? (y) y
```

**預期輸出**：
```
Published
```

**部署過程說明**：
1. `gh-pages` 工具會將 `dist` 目錄的內容推送到 `gh-pages` 分支
2. GitHub Pages 會自動檢測到 `gh-pages` 分支的更新
3. GitHub Pages 會自動構建並部署網站

### Step 4: 提交源代碼（可選但建議）

```bash
# 返回專案根目錄
cd ..

# 檢查是否有未提交的變更
git status

# 如果有變更，提交它們
git add -A
git commit -m "chore: deploy to GitHub Pages"
git push origin main
```

---

## 驗證部署

### 1. 檢查 GitHub Pages 狀態

1. 訪問 GitHub 倉庫：https://github.com/yungkeng/US_Stock
2. 點擊 **Settings** 標籤
3. 在左側選單點擊 **Pages**
4. 確認以下設置：
   - **Source**: Deploy from a branch
   - **Branch**: `gh-pages` / `(root)`
   - **Custom domain**: 無（使用預設）

**預期顯示**：
```
Your site is live at https://yungkeng.github.io/US_Stock/
```

### 2. 訪問網站

**等待時間**: 首次部署或大更新可能需要 **5-10 分鐘**

**訪問地址**: https://yungkeng.github.io/US_Stock/

**驗證清單**：
- [ ] 首頁正常顯示
- [ ] 側邊欄 Logo 顯示「美股輕鬆投」
- [ ] 股票排行四個標籤正常運作（交易熱門/分析師排行/五力排行/動能排行）
- [ ] 搜尋功能正常
- [ ] 股票詳情頁正常（例如：訪問 `/stock/AAPL`）
- [ ] 無 404 錯誤（檢查瀏覽器開發者工具的 Console 和 Network 標籤）

### 3. 清空快取測試

**為什麼需要清空快取**：
- 瀏覽器可能快取了舊版本的資源文件
- CDN 可能需要時間更新

**清空快取方法**：

#### 方法 1: 強制重新整理（推薦）
- **Windows/Linux**: `Ctrl + Shift + R`
- **Mac**: `Cmd + Shift + R`

#### 方法 2: 無痕模式
- **Chrome**: `Ctrl + Shift + N` (Windows/Linux) 或 `Cmd + Shift + N` (Mac)
- **Firefox**: `Ctrl + Shift + P` (Windows/Linux) 或 `Cmd + Shift + P` (Mac)
- **Safari**: `Cmd + Shift + N`

#### 方法 3: 清空瀏覽器快取
1. 打開瀏覽器設定
2. 搜尋「清除瀏覽資料」或「Clear browsing data」
3. 選擇「快取的圖片和檔案」
4. 點擊「清除資料」

---

## 常見問題

### Q1: 部署後顯示 404 Not Found

**可能原因**：
1. GitHub Pages 尚未完成部署（等待 5-10 分鐘）
2. `base` 配置錯誤
3. `gh-pages` 分支不存在或為空

**解決方法**：

#### 檢查 gh-pages 分支
```bash
# 查看所有分支
git branch -a

# 預期輸出應包含
* main
  remotes/origin/gh-pages
  remotes/origin/main
```

#### 檢查 gh-pages 分支內容
```bash
# 切換到 gh-pages 分支
git checkout gh-pages

# 查看文件
ls -la

# 預期輸出應包含
-rw-r--r--  1 user  staff  1585 Oct 28 10:00 index.html
drwxr-xr-x  4 user  staff   128 Oct 28 10:00 assets

# 切換回 main 分支
git checkout main
```

### Q2: 資源文件 404（CSS/JS 載入失敗）

**症狀**：
- 頁面顯示但沒有樣式
- 瀏覽器 Console 顯示 404 錯誤

**可能原因**：
- `vite.config.ts` 的 `base` 配置錯誤

**解決方法**：
1. 檢查 `vite.config.ts` 的 `base` 是否為 `/US_Stock/`
2. 重新構建並部署

```bash
cd Source_Code
npm run build
npx gh-pages -d dist
```

### Q3: 路由失效（刷新頁面後 404）

**症狀**：
- 首頁正常
- 點擊連結可以導航
- 刷新頁面後顯示 404

**可能原因**：
- `App.tsx` 缺少 `basename` 配置
- GitHub Pages 不支援 SPA 路由

**解決方法**：
1. 確認 `App.tsx` 有 `basename="/US_Stock"`
2. 確認 `dist` 目錄有 `404.html`（gh-pages 會自動處理）

### Q4: 部署後顯示舊版本

**可能原因**：
- 瀏覽器快取
- CDN 快取

**解決方法**：
1. 清空瀏覽器快取（參考 [清空快取測試](#3-清空快取測試)）
2. 等待 10-15 分鐘讓 CDN 更新
3. 使用無痕模式測試

### Q5: npm run build 失敗

**可能原因**：
- 依賴未安裝
- Node.js 版本過舊
- 代碼錯誤

**解決方法**：

#### 重新安裝依賴
```bash
cd Source_Code
rm -rf node_modules package-lock.json
npm install
npm run build
```

#### 檢查 Node.js 版本
```bash
node --version
# 應該 >= 18.0.0
```

#### 查看錯誤訊息
```bash
npm run build 2>&1 | tee build.log
# 錯誤訊息會保存在 build.log
```

---

## 修復配置

### 修復 vite.config.ts

**文件位置**: `Source_Code/vite.config.ts`

**正確配置**：
```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  base: '/US_Stock/',  // ✅ 必須是這個值
  server: {
    host: "::",
    port: 8080,
    allowedHosts: [".manus-asia.computer"],
  },
  plugins: [
    react(),
    mode === 'development' &&
    componentTagger(),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
```

### 修復 App.tsx

**文件位置**: `Source_Code/src/App.tsx`

**正確配置**：
```tsx
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <SidebarProvider>
        <NavigationProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter basename="/US_Stock">  {/* ✅ 必須加這個 */}
            <Routes>
              <Route path="/" element={<Index />} />
              {/* ... 其他路由 */}
            </Routes>
          </BrowserRouter>
        </NavigationProvider>
      </SidebarProvider>
    </TooltipProvider>
  </QueryClientProvider>
);
```

**修改後記得**：
1. 重新構建：`npm run build`
2. 重新部署：`npx gh-pages -d dist`
3. 提交變更：`git commit` 和 `git push`

---

## 回滾操作

### 回滾到上一個版本

如果新部署出現問題，可以回滾到上一個版本：

```bash
# 1. 查看 gh-pages 分支的提交歷史
git checkout gh-pages
git log --oneline -10

# 輸出示例
abc1234 Updates
def5678 Updates
ghi9012 Updates

# 2. 回滾到上一個提交（例如 def5678）
git reset --hard def5678

# 3. 強制推送
git push origin gh-pages --force

# 4. 切換回 main 分支
git checkout main
```

**⚠️ 警告**：強制推送會覆蓋遠端分支，請確保您知道自己在做什麼。

### 回滾源代碼

```bash
# 1. 查看提交歷史
git log --oneline -10

# 2. 回滾到特定提交
git reset --hard <commit-hash>

# 3. 強制推送（如果已經推送到遠端）
git push origin main --force
```

---

## 自動化部署（進階）

### 使用 GitHub Actions

**未來改進建議**：設置 GitHub Actions 自動部署

**優點**：
- 推送到 `main` 分支後自動部署
- 無需手動執行 `npm run build` 和 `npx gh-pages`
- 部署歷史可追溯

**實現步驟**（待實作）：
1. 創建 `.github/workflows/deploy.yml`
2. 配置構建和部署步驟
3. 推送到 GitHub

---

## 部署檢查清單

在部署前，請確認以下項目：

### 代碼檢查
- [ ] 所有變更已提交到 Git
- [ ] 本地開發伺服器運行正常
- [ ] 沒有 TypeScript 錯誤
- [ ] 沒有 ESLint 警告

### 配置檢查
- [ ] `vite.config.ts` 的 `base` 為 `/US_Stock/`
- [ ] `App.tsx` 的 `basename` 為 `/US_Stock`
- [ ] 所有 API 金鑰已配置（如 FMP API）

### 構建檢查
- [ ] `npm run build` 成功
- [ ] `dist` 目錄存在且包含 `index.html`
- [ ] 構建產物大小合理（< 2MB）

### 部署檢查
- [ ] `npx gh-pages -d dist` 成功
- [ ] 等待 5-10 分鐘
- [ ] 訪問 https://yungkeng.github.io/US_Stock/ 正常

### 功能檢查
- [ ] 首頁顯示正常
- [ ] 股票排行四個標籤正常
- [ ] 搜尋功能正常
- [ ] 股票詳情頁正常
- [ ] 無 Console 錯誤

---

## 聯絡與支援

### 遇到問題？

1. **查看本文件的「常見問題」章節**
2. **檢查 GitHub Issues**: https://github.com/yungkeng/US_Stock/issues
3. **聯絡專案維護者**: yungkeng@gmail.com

### 貢獻指南

如果您發現本文件有錯誤或需要改進，請：
1. Fork 本倉庫
2. 修改文件
3. 提交 Pull Request

---

## 參考資源

### 官方文件
- [GitHub Pages 文件](https://docs.github.com/en/pages)
- [Vite 配置文件](https://vitejs.dev/config/)
- [React Router 文件](https://reactrouter.com/)
- [gh-pages 套件](https://www.npmjs.com/package/gh-pages)

### 專案文件
- [Docker 部署指南](./DOCKER_DEPLOYMENT_GUIDE.md)
- [技術報告](./Stock_Rankings_Technical_Report.md)
- [工作日誌](./Work_Log_2025-10-27.md)

---

## 版本歷史

| 版本 | 日期 | 變更內容 | 作者 |
|------|------|----------|------|
| 1.0 | 2025-10-28 | 初始版本 | Manus AI |

---

**文件完成時間**: 2025-10-28  
**最後更新**: 2025-10-28  
**維護者**: yungkeng  
**專案**: US Stock Investment Platform  
**GitHub Repo**: https://github.com/yungkeng/US_Stock  
**部署地址**: https://yungkeng.github.io/US_Stock/

