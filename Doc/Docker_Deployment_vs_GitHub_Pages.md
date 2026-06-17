# Docker 部署 vs GitHub Pages 說明文件

## 📋 概述

本專案支援兩種部署方式：
1. **Docker 本地部署** - 用於本地開發、測試、演示
2. **GitHub Pages 線上部署** - 用於生產環境

這兩種部署方式**完全獨立**，互不影響，可以同時維護。

---

## 🔄 部署方式比較

| 特性 | Docker 部署 | GitHub Pages 部署 |
|------|------------|------------------|
| **用途** | 本地開發、測試、演示 | 線上生產環境 |
| **訪問 URL** | `http://localhost:6800/US_Stock/` | `https://yourusername.github.io/US_Stock/` |
| **伺服器** | 本地 Nginx (Docker 容器) | GitHub 伺服器 |
| **構建方式** | Docker 內部自動構建 | GitHub Actions 或手動 |
| **依賴環境** | Docker Desktop | Git + Node.js |
| **啟動速度** | 快速（容器啟動） | 快速（已構建） |
| **更新方式** | 重新構建容器 | Push 到 GitHub |

---

## 📁 Docker 專用文件

以下文件**僅用於 Docker 部署**，不會影響 GitHub Pages：

### 核心配置文件

- **`Dockerfile`**
  - Docker 映像檔構建配置
  - 使用多階段構建（Node.js + Nginx）
  - 自動執行 `npm run build`

- **`docker-compose.yml`**
  - Docker Compose 配置
  - 定義服務、網路、端口映射
  - 端口：6800 → 80

- **`nginx.conf`**
  - Nginx 伺服器配置
  - 支持 SPA 路由
  - 靜態資源快取優化
  - 安全標頭設定

- **`.dockerignore`**
  - Docker 構建時排除的文件
  - 類似 `.gitignore`

### 輔助腳本

- **`docker-start.bat`** - Windows 快速啟動腳本
- **`docker-stop.bat`** - Windows 快速停止腳本
- **`DOCKER_DEPLOYMENT_GUIDE.md`** - 完整的 Docker 部署指南

---

## 🔧 共用配置文件

### `Source_Code/vite.config.ts`

這是**唯一**被兩種部署方式共用的配置文件：

```typescript
export default defineConfig(({ mode }) => ({
  base: '/US_Stock/',  // ⚠️ 兩者都使用這個路徑
  // ...
}));
```

#### 重要說明

- `base: '/US_Stock/'` 設定對兩種部署方式都生效
- GitHub Pages URL: `https://yourusername.github.io/US_Stock/`
- Docker 本地 URL: `http://localhost:6800/US_Stock/`
- **路徑必須一致**，確保應用程式在兩個環境中行為相同

---

## 🚀 部署流程說明

### Docker 部署流程

```mermaid
graph LR
    A[源代碼] --> B[docker-compose up --build]
    B --> C[Docker 構建階段]
    C --> D[npm ci 安裝依賴]
    D --> E[npm run build 構建]
    E --> F[複製到 Nginx 容器]
    F --> G[啟動 Nginx 服務]
    G --> H[http://localhost:6800/US_Stock/]
```

**關鍵步驟**：
1. Docker 讀取 `Dockerfile`
2. 在 Node.js 容器中執行 `npm ci` 和 `npm run build`
3. 將構建產物（`dist/`）複製到 Nginx 容器
4. Nginx 提供靜態文件服務
5. 應用程式可通過本地端口訪問

### GitHub Pages 部署流程

```mermaid
graph LR
    A[源代碼] --> B[git push]
    B --> C[GitHub Actions 觸發]
    C --> D[npm ci 安裝依賴]
    D --> E[npm run build 構建]
    E --> F[部署到 gh-pages 分支]
    F --> G[GitHub 伺服器發布]
    G --> H[https://yourusername.github.io/US_Stock/]
```

**關鍵步驟**：
1. 推送代碼到 GitHub
2. GitHub Actions 自動觸發（或手動觸發）
3. 執行 `npm run build`
4. 部署構建產物到 `gh-pages` 分支
5. GitHub 自動發布到線上環境

---

## ✅ 互不影響的保證

### 1. 文件隔離

**Docker 文件不會被上傳到 GitHub Pages**：
- GitHub Pages 只使用 `dist/` 目錄的構建產物
- Docker 配置文件存在於 repo 中，但不參與 Pages 構建

### 2. 構建過程獨立

**Docker 構建**：
```dockerfile
# 在 Docker 容器內部執行
RUN npm ci
RUN npm run build
```

**GitHub Pages 構建**：
```yaml
# 在 GitHub Actions 中執行（或本地執行後推送）
- run: npm ci
- run: npm run build
```

兩者都使用相同的 `vite.config.ts`，但在不同的環境中執行。

### 3. 伺服器獨立

- **Docker**: 使用本地 Nginx 伺服器（容器內）
- **GitHub Pages**: 使用 GitHub 的伺服器

兩個伺服器完全獨立，沒有任何連接。

---

## 📊 使用場景建議

### 使用 Docker 部署的場景

✅ **本地開發測試**
- 快速啟動完整環境
- 模擬生產環境（Nginx）
- 測試構建產物

✅ **團隊協作**
- 統一開發環境
- 避免"在我機器上可以運行"的問題
- 快速 onboarding 新成員

✅ **演示展示**
- 不需要網路連接
- 可在本地網路內分享
- 完全掌控環境

### 使用 GitHub Pages 部署的場景

✅ **線上生產環境**
- 24/7 可用
- 全球 CDN 加速
- 免費託管

✅ **公開分享**
- 任何人都可以訪問
- 永久穩定的 URL
- SEO 友好

✅ **持續部署**
- 自動化工作流程
- Git 版本控制
- 回滾容易

---

## 🔧 常見問題 (FAQ)

### Q1: Docker 配置會影響 GitHub Pages 嗎？

**A**: 不會。Docker 配置文件只在本地構建容器時使用，GitHub Pages 完全忽略這些文件。

### Q2: 為什麼兩個環境都使用 `/US_Stock/` 路徑？

**A**: 為了保持一致性。這樣應用程式在兩個環境中的行為完全相同，路由、資源載入都不會出錯。

### Q3: 可以修改 Docker 的端口嗎？

**A**: 可以。編輯 `docker-compose.yml`：
```yaml
ports:
  - "8080:80"  # 改為任何可用端口
```

### Q4: 如果我修改了 `vite.config.ts` 中的 `base` 會怎樣？

**A**: 兩個環境都會受影響。需要：
- 更新 Docker 的 URL
- 更新 GitHub Pages 的 URL
- 重新部署兩個環境

### Q5: 我可以同時運行開發伺服器和 Docker 嗎？

**A**: 可以，但端口不能衝突：
- 開發伺服器：`http://localhost:8080/US_Stock/`
- Docker 容器：`http://localhost:6800/US_Stock/`

---

## 🎯 最佳實踐

### 開發工作流程建議

1. **日常開發** → 使用開發伺服器（`npm run dev`）
2. **測試構建** → 使用 Docker 部署
3. **功能完成** → Push 到 GitHub，觸發 Pages 部署
4. **演示展示** → 使用 Docker 本地部署

### 版本控制建議

```bash
# 提交代碼時，包含所有配置文件
git add .
git commit -m "feat: add Docker deployment configuration"
git push origin main

# Docker 配置和源代碼一起版本控制
# 團隊成員 pull 後可立即使用 Docker 部署
```

### 環境變數管理

如果需要使用環境變數：

**Docker 方式**：
```yaml
# docker-compose.yml
environment:
  - API_BASE_URL=https://api.example.com
  - NODE_ENV=production
```

**GitHub Pages 方式**：
```yaml
# .github/workflows/deploy.yml
env:
  VITE_API_BASE_URL: ${{ secrets.API_BASE_URL }}
```

---

## 📚 相關文件

- [Docker 完整部署指南](../DOCKER_DEPLOYMENT_GUIDE.md)
- [專案 README](../README.md)
- [系統分析文件](./System_Analysis_Document.md)
- [開發規範文件](./Development_Specification.md)

---

## 🎉 總結

- ✅ Docker 和 GitHub Pages 可以**並存**
- ✅ 配置文件**相互獨立**
- ✅ 使用相同的**構建配置** (`vite.config.ts`)
- ✅ 應用程式在兩個環境中**行為一致**
- ✅ 根據**使用場景**選擇合適的部署方式

享受靈活的部署選擇！🚀

