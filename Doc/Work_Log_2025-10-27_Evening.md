# 工作日誌 - 2025/10/27 晚間

## 📋 工作摘要

本次工作主要完成了 Docker 部署配置、網頁標題更新、以及五力分析頁面的多項 UI/UX 優化。

---

## 🐳 Docker 部署配置

### 1. 初始 Docker 配置
**時間**: 10:36 - 10:52

**完成項目**:
- ✅ 創建 `Dockerfile`（多階段構建）
  - 第一階段：Node.js 20 Alpine 構建應用
  - 第二階段：Nginx Alpine 提供靜態服務
- ✅ 創建 `docker-compose.yml`
- ✅ 創建 `nginx.conf`（支持 SPA 路由）
- ✅ 創建 `.dockerignore`
- ✅ 創建 `docker-start.bat` 和 `docker-stop.bat`（Windows 快速腳本）
- ✅ 創建 `DOCKER_DEPLOYMENT_GUIDE.md`（完整部署指南）
- ✅ 創建 `doc/Docker_Deployment_vs_GitHub_Pages.md`（對比說明）

**初始配置**:
```yaml
端口映射: 3000:80
路徑配置: /US_Stock/
```

### 2. 端口調整
**時間**: 10:52

**變更**:
- 端口從 3000 改為 **6800**
- 更新所有文檔中的端口引用

### 3. 路徑問題排查與修復
**時間**: 10:52 - 11:00

**問題**:
- 初始構建後，訪問 `http://localhost:6800/` 顯示空白
- 檢查發現資源文件 404 錯誤

**原因分析**:
- `vite.config.ts` 配置了 `base: '/US_Stock/'`
- Docker 構建時嘗試覆蓋為 `/`，但覆蓋失敗
- 實際需要訪問 `http://localhost:6800/US_Stock/`

**解決方案 1**（臨時）:
- 修改 Nginx 配置支持 `/US_Stock/` 子路徑

### 4. 改用根路徑部署
**時間**: 22:51 - 22:57

**用戶需求**: 直接在根路徑訪問（`http://localhost:6800/`）

**完成修改**:
1. `vite.config.ts`: `base: '/US_Stock/'` → `base: '/'`
2. `nginx.conf`: 移除子路徑配置
3. `App.tsx`: 移除 `basename="/US_Stock"`
4. `StockDetailPage.tsx`: 移除硬編碼的 basename 處理

**結果**: ✅ 成功在根路徑訪問

### 5. 改用純 Docker 命令部署
**時間**: 22:54 - 22:57

**用戶反饋**: Docker Compose 創建兩層結構（項目組 + 容器）

**改進**:
```bash
# 改用純 Docker 命令
docker build -t us-stock-app:latest .
docker run -d -p 6800:80 --name us-stock-app --restart unless-stopped us-stock-app:latest
```

**結果**: ✅ Docker Desktop 中只顯示單一容器

### 6. Docker 配置提交到 GitHub
**時間**: 22:58

**提交內容**:
- 8 個文件，773 行新增
- Commit: `feat: add Docker deployment configuration and documentation`
- 成功推送到遠端倉庫

---

## 🏷️ 網頁標題更新

### 標題修改
**時間**: 22:44 - 22:50

**需求**: 將 "美股小幫手" 改為 "美股輕鬆投"

**修改文件**:
1. **`Source_Code/index.html`** (3 處)
   - `<title>`: 美股小幫手 → 美股輕鬆投
   - `<meta name="author">`: 美股小幫手 → 美股輕鬆投
   - `<meta property="og:title">`: 美股小幫手 → 美股輕鬆投

2. **`Source_Code/src/components/AppSidebar.tsx`** (1 處)
   - 側邊欄 Logo 文字：美股投資 → 美股輕鬆投

**結果**: ✅ 瀏覽器標籤頁、側邊欄、Open Graph 標題全部更新

---

## 📊 五力分析頁面優化

### 1. 雷達圖標籤重疊修復
**時間**: 22:50 - 22:57

**問題**: 雷達圖頂端的 "競爭力" 標籤與數值軸標籤 "100" 重疊

**文件**: `Source_Code/src/components/FiveForcesTab.tsx` (第 160 行)

**修改**:
```typescript
// 修改前
<PolarRadiusAxis angle={90} domain={[0, 100]} />

// 修改後
<PolarRadiusAxis angle={90} domain={[0, 100]} tick={false} />
```

**說明**:
- 隱藏數值軸刻度標籤（0, 20, 40, 60, 80, 100）
- 避免與頂端 "競爭力" 標籤重疊
- 圖表下方仍顯示 "評分範圍：0-100 分" 說明

**結果**: ✅ 標籤不再重疊

### 2. 市值數據修復
**時間**: 22:50 - 22:57

**問題**: 競爭力區塊的市值顯示為 `$NaNB`

**根本原因**:
```typescript
// 錯誤：marketCap 是已格式化的字符串（如 "$1.98T"）
marketCap: stockData?.marketCap || 0

// 正確：應該使用 marketCapRaw（原始數字）
marketCap: stockData?.marketCapRaw || 0
```

**文件**: `Source_Code/src/components/FiveForcesTab.tsx` (第 87 行)

**修改**:
```typescript
// 修改前
competitiveness: {
  roe: latestRatio?.returnOnEquity || 0,
  marketCap: stockData?.marketCap || 0,  // ❌ 字符串
  revenue: latestBalance?.totalAssets || 0,
}

// 修改後
competitiveness: {
  roe: latestRatio?.returnOnEquity || 0,
  marketCap: stockData?.marketCapRaw || 0,  // ✅ 數字
  revenue: latestBalance?.totalAssets || 0,
}
```

**數據來源**: FMP API `quote/{symbol}` 端點返回的 `marketCap` 字段

**結果**: ✅ 正確顯示真實市值數據（如 $1.98B）

### 3. 比率數值格式化
**時間**: 23:00 - 23:05

**問題**: 流動比率和速動比率數值後缺少 % 符號

**用戶需求**: 
- 原顯示：0.33
- 期望顯示：33%（數值 × 100 再加 %）

**文件**: `Source_Code/src/components/FiveForcesTab.tsx` (第 259 和 265 行)

**修改**:
```typescript
// 修改前
流動比率: {Number(detailedMetrics.risk.currentRatio || 0).toFixed(2)}
速動比率: {Number(detailedMetrics.risk.quickRatio || 0).toFixed(2)}

// 修改後
流動比率: {(Number(detailedMetrics.risk.currentRatio || 0) * 100).toFixed(2)}%
速動比率: {(Number(detailedMetrics.risk.quickRatio || 0) * 100).toFixed(2)}%
```

**結果**:
- ✅ 負債比率: 10.89%（已有 %）
- ✅ 流動比率: 0.33 → 33%
- ✅ 速動比率: 0.33 → 33%

---

## 📦 Docker 部署記錄

### 部署歷史

| 時間 | 版本 | 變更內容 | 容器 ID |
|------|------|----------|---------|
| 10:37 | 1.0 | 初始部署，端口 3000 | e3b5a5b20337 |
| 10:52 | 1.1 | 端口改為 6800 | - |
| 10:54 | 1.2 | 修復路徑問題 | a12250d84d91 |
| 22:54 | 2.0 | 改用根路徑 `/` | b70960cb0630 |
| 22:57 | 2.1 | 改用純 Docker 命令 | 6e2f20a7cb94 |
| 22:58 | 2.2 | 包含標題更新 | - |
| 23:00 | 2.3 | 修復市值和雷達圖 | 36e9a7ccd672 |
| 23:05 | 2.4 | 修復比率格式 | 33be4606bab6 |

### 最終配置

**Dockerfile**:
- 多階段構建（Node.js → Nginx）
- 最終映像檔大小：約 30-40MB

**運行命令**:
```bash
docker build -t us-stock-app:latest .
docker run -d -p 6800:80 --name us-stock-app --restart unless-stopped us-stock-app:latest
```

**訪問地址**:
- Docker 本地: `http://localhost:6800/`

---

## 🔄 配置文件狀態管理

### 當前配置（供 GitHub Pages 部署）

**vite.config.ts**:
```typescript
base: '/US_Stock/'  // ✅ GitHub Pages 需要
```

**App.tsx**:
```typescript
<BrowserRouter basename="/US_Stock">  // ✅ GitHub Pages 需要
```

### Docker 與 GitHub Pages 配置差異

| 配置項 | Docker | GitHub Pages |
|--------|--------|--------------|
| vite base | `/` | `/US_Stock/` |
| Router basename | 無 | `/US_Stock` |
| 訪問 URL | `localhost:6800/` | `yungkeng.github.io/US_Stock/` |

**注意**: 
- 本地 Docker 部署時需要臨時修改為根路徑
- 推送到 GitHub 前務必恢復 `/US_Stock/` 配置
- 已在本次提交前恢復正確配置 ✅

---

## 📝 技術要點記錄

### 1. Docker 多階段構建優勢
- **體積優化**: 最終映像檔不包含 Node.js 和構建工具
- **安全性**: 生產環境只有必要的文件
- **效能**: Nginx 提供靜態文件服務效能優異

### 2. FMP API 數據處理
- **Quote API** 返回的 `marketCap` 是數字類型
- **StockDetail** 轉換時創建了格式化的 `marketCap` 字符串
- **原始數據** 保存在 `marketCapRaw` 字段供計算使用

### 3. React Router basename 處理
- SPA 應用部署在子路徑時必須設置 basename
- 導航時需要注意是否包含 basename 前綴
- 可以使用相對路徑避免硬編碼 basename

### 4. Nginx SPA 配置
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```
- 所有非文件請求都返回 index.html
- 讓 React Router 處理前端路由

---

## 🐛 遇到的問題與解決

### 問題 1: 瀏覽器快取導致更新不生效
**現象**: 修改後重新部署，但瀏覽器仍顯示舊內容

**解決**: 
- 強制刷新：`Ctrl + Shift + R`
- 或清除瀏覽器快取

### 問題 2: PowerShell 不支持 && 語法
**現象**: `cd Source_Code && npm run dev` 報錯

**解決**: 
- 改用 PowerShell 語法：`cd Source_Code; npm run dev`

### 問題 3: Docker Compose 創建兩層結構
**現象**: Docker Desktop 顯示項目組和容器兩層

**解決**: 
- 改用純 Docker 命令（build + run）
- 避免使用 docker-compose

### 問題 4: 市值顯示 NaN
**根本原因**: 使用了格式化後的字符串而非原始數字

**解決**: 
- 使用 `marketCapRaw` 而非 `marketCap`

---

## ✅ 完成清單

- [x] Docker 部署配置（Dockerfile, docker-compose, nginx.conf）
- [x] Docker 部署文檔（中文完整指南）
- [x] Docker vs GitHub Pages 對比說明文檔
- [x] Windows 快速啟動/停止腳本
- [x] 網頁標題更新（美股小幫手 → 美股輕鬆投）
- [x] 五力分析：雷達圖標籤重疊修復
- [x] 五力分析：市值數據 NaN 修復
- [x] 五力分析：比率數值格式化（加 %）
- [x] 提交所有修改到 GitHub
- [x] 恢復 GitHub Pages 所需配置

---

## 📈 下次工作建議

1. **環境變數管理**
   - 使用環境變數區分 Docker 和 GitHub Pages 配置
   - 避免手動切換 base 路徑

2. **自動化部署**
   - 設置 GitHub Actions 自動部署到 Pages
   - Docker 映像檔自動推送到 Docker Hub

3. **API 數據驗證**
   - 檢查所有 FMP API 數據字段的實際類型
   - 統一數據處理邏輯

4. **用戶體驗優化**
   - 添加載入狀態提示
   - 錯誤處理優化
   - 空數據時的友善提示

---

## 📚 參考資源

- [Docker 官方文檔](https://docs.docker.com/)
- [Vite 配置文檔](https://vitejs.dev/config/)
- [React Router 文檔](https://reactrouter.com/)
- [Nginx 配置文檔](https://nginx.org/en/docs/)
- [FMP API 文檔](https://site.financialmodelingprep.com/developer/docs)

---

**工作日誌完成時間**: 2025/10/27 23:15
**總工作時長**: 約 3 小時
**部署狀態**: ✅ Docker 本地部署成功，等待 GitHub Pages 部署

