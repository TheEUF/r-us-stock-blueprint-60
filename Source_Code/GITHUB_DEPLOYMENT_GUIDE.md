# GitHub Pages 部署指南

本文件說明如何將專案提交到 GitHub repository 並自動部署到 GitHub Pages。

---

## 📋 目錄

1. [專案結構說明](#專案結構說明)
2. [提交到 GitHub Repository](#提交到-github-repository)
3. [GitHub Actions 自動部署](#github-actions-自動部署)
4. [驗證部署結果](#驗證部署結果)
5. [常見問題排除](#常見問題排除)

---

## 專案結構說明

本專案採用**雙目錄結構**：

```
us-stock-deploy/
├── src/                    # 開發目錄（本地開發使用）
│   ├── components/
│   ├── data/
│   ├── types/
│   └── ...
├── Source_Code/            # 生產目錄（GitHub Actions 構建使用）
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── types/
│   │   └── ...
│   ├── vite.config.ts
│   ├── package.json
│   └── ...
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions 工作流程配置
└── ...
```

### 重要說明

- **開發時**：修改 `src/` 目錄下的檔案
- **部署前**：必須將更改複製到 `Source_Code/src/` 目錄
- **GitHub Actions**：只會構建 `Source_Code/` 目錄

---

## 提交到 GitHub Repository

### 步驟 1：複製更改到 Source_Code

在提交前，必須將所有更改從 `src/` 複製到 `Source_Code/src/`：

```bash
# 複製組件
cp -f src/components/EarningsCallsContent.tsx Source_Code/src/components/
cp -f src/components/NewsContent.tsx Source_Code/src/components/

# 複製 types
cp -f src/types/earningsCall.ts Source_Code/src/types/

# 複製 data
cp -f src/data/mockEarningsCalls.ts Source_Code/src/data/
```

### 步驟 2：檢查 Git 狀態

```bash
cd /home/ubuntu/us-stock-deploy
git status
```

### 步驟 3：添加更改到 Git

```bash
# 添加所有更改
git add Source_Code/src/

# 或者添加特定檔案
git add Source_Code/src/components/EarningsCallsContent.tsx
git add Source_Code/src/data/mockEarningsCalls.ts
```

### 步驟 4：提交更改

```bash
git commit -m "feat: 新增法說會逐字稿功能

- 新增 EarningsCallsContent 組件
- 更新 NewsContent 組件整合法說會頁籤
- 新增 mock data 和 types
- 包含 AI 智能摘要、財務指標、完整逐字稿功能"
```

### 步驟 5：推送到 GitHub

```bash
git push github main
```

---

## GitHub Actions 自動部署

### 工作流程配置

GitHub Actions 會在推送到 `main` 分支時自動觸發，配置檔案位於 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches:
      - main
  workflow_dispatch:

permissions:
  contents: write

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'

      - name: Install pnpm
        uses: pnpm/action-setup@v2
        with:
          version: 8

      - name: Install dependencies
        run: cd Source_Code && pnpm install

      - name: Build
        run: cd Source_Code && pnpm run build

      - name: Deploy to gh-pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./Source_Code/dist
          publish_branch: gh-pages
```

### 構建流程

1. **Checkout**：檢出程式碼
2. **Setup Node.js**：安裝 Node.js 20
3. **Install pnpm**：安裝 pnpm 套件管理器
4. **Install dependencies**：在 `Source_Code/` 目錄安裝依賴
5. **Build**：執行 `pnpm run build` 構建專案
6. **Deploy**：將 `Source_Code/dist/` 部署到 `gh-pages` 分支

### 監控構建狀態

1. 訪問 GitHub Actions 頁面：
   ```
   https://github.com/yungkeng/US_Stock/actions
   ```

2. 查看最新的工作流程執行狀態：
   - 🟡 **進行中**：黃色圓圈
   - ✅ **成功**：綠色勾勾
   - ❌ **失敗**：紅色叉叉

3. 點擊工作流程查看詳細日誌

---

## 驗證部署結果

### 等待部署完成

GitHub Actions 通常需要 **2-3 分鐘**完成構建和部署。

### 訪問 GitHub Pages

部署完成後，訪問您的 GitHub Pages 網站：

```
https://yungkeng.github.io/US_Stock/
```

### 清除瀏覽器快取

如果看到舊版本，請強制重新載入頁面：

- **Windows/Linux**：`Ctrl + Shift + R`
- **Mac**：`Cmd + Shift + R`

### 驗證功能

1. 點擊側邊欄的「資訊」選項
2. 切換到「法說會逐字稿」頁籤
3. 確認左側顯示公司清單（NVDA、AAPL、MSFT）
4. 點擊公司卡片，確認右側顯示對應的法說會詳情

---

## 常見問題排除

### 問題 1：頁面空白或 404 錯誤

**原因**：`vite.config.ts` 的 `base` 路徑配置錯誤

**解決方案**：

檢查 `Source_Code/vite.config.ts`：

```typescript
export default defineConfig(({ mode }) => ({
  base: '/US_Stock/',  // 必須與 GitHub Pages URL 匹配（注意大小寫）
  // ...
}));
```

### 問題 2：公司清單不顯示

**原因**：Mock data 的日期超過篩選範圍

**解決方案**：

更新 `Source_Code/src/data/mockEarningsCalls.ts` 的日期：

```typescript
export const mockEarningsCalls: EarningsCall[] = [
  {
    id: "1",
    symbol: "NVDA",
    date: "2025-11-20",  // 確保日期在最近 30 天內
    // ...
  },
];
```

### 問題 3：GitHub Actions 構建失敗

**可能原因**：

1. **依賴安裝失敗**：檢查 `package.json` 是否正確
2. **TypeScript 錯誤**：檢查類型定義是否正確
3. **構建錯誤**：查看 Actions 日誌的詳細錯誤訊息

**解決方案**：

1. 訪問 GitHub Actions 頁面
2. 點擊失敗的工作流程
3. 查看詳細日誌
4. 根據錯誤訊息修正問題
5. 重新提交並推送

### 問題 4：更改沒有反映在 GitHub Pages

**可能原因**：

1. **GitHub Actions 還在構建中**：等待幾分鐘
2. **瀏覽器快取**：強制重新載入頁面
3. **CDN 快取**：等待 5-10 分鐘讓 CDN 更新

**解決方案**：

1. 確認 GitHub Actions 已成功完成
2. 清除瀏覽器快取
3. 使用無痕模式訪問網站
4. 等待 CDN 快取過期

### 問題 5：檔案沒有複製到 Source_Code

**原因**：忘記將更改從 `src/` 複製到 `Source_Code/src/`

**解決方案**：

```bash
# 檢查哪些檔案需要複製
diff -r src/ Source_Code/src/

# 複製所有更改
cp -rf src/components/* Source_Code/src/components/
cp -rf src/data/* Source_Code/src/data/
cp -rf src/types/* Source_Code/src/types/

# 提交並推送
git add Source_Code/
git commit -m "sync: 同步更改到 Source_Code"
git push github main
```

---

## 完整部署檢查清單

在推送到 GitHub 之前，請確認：

- [ ] 所有更改已從 `src/` 複製到 `Source_Code/src/`
- [ ] `Source_Code/vite.config.ts` 的 `base` 路徑正確（`/US_Stock/`）
- [ ] Mock data 的日期在有效範圍內（最近 30 天）
- [ ] 本地開發環境測試通過
- [ ] Git 提交訊息清晰明確
- [ ] 已推送到 `main` 分支

部署後驗證：

- [ ] GitHub Actions 構建成功（綠色勾勾）
- [ ] GitHub Pages 網站可以訪問
- [ ] 新功能正常顯示和運作
- [ ] 沒有控制台錯誤

---

## 提交歷史記錄

### 最近的提交

1. **637e45d** - `fix: 更新法說會 mock data 日期為 2025 年，確保公司清單正常顯示`
2. **801e3e5** - `fix: 修正 vite base path 大小寫（US_STOCK -> US_Stock）`
3. **26aa5e4** - `fix: 新增法說會相關的 types 和 mock data 檔案`
4. **fb04e0d** - `feat: 新增法說會逐字稿功能到 Source_Code`
5. **09f6935** - `feat: 新增法說會逐字稿功能`

---

## 聯絡資訊

如有問題，請聯絡：

- **GitHub Repository**: https://github.com/yungkeng/US_Stock
- **GitHub Pages**: https://yungkeng.github.io/US_Stock/

---

**最後更新**：2025-12-02
