# Docker 部署指南

本指南說明如何使用 Docker Desktop 部署 US_Stock 美股投資分析平台。

## 📋 前置需求

1. **安裝 Docker Desktop**
   - Windows: 從 [Docker 官網](https://www.docker.com/products/docker-desktop) 下載並安裝
   - 確保 Docker Desktop 正在運行

2. **檢查 Docker 版本**
   ```powershell
   docker --version
   docker-compose --version
   ```

## 🚀 快速開始

### 方法 1: 使用 Docker Compose (推薦)

1. **構建並啟動容器**
   ```powershell
   docker-compose up -d --build
   ```

2. **訪問應用程式**
   - 在瀏覽器中打開: `http://localhost:6800/US_Stock/`

3. **查看容器狀態**
   ```powershell
   docker-compose ps
   ```

4. **查看日誌**
   ```powershell
   docker-compose logs -f
   ```

5. **停止容器**
   ```powershell
   docker-compose down
   ```

### 方法 2: 使用 Docker 命令

1. **構建映像檔**
   ```powershell
   docker build -t us-stock-app:latest .
   ```

2. **運行容器**
   ```powershell
   docker run -d -p 6800:80 --name us-stock-app us-stock-app:latest
   ```

3. **訪問應用程式**
   - 在瀏覽器中打開: `http://localhost:6800/US_Stock/`

4. **停止容器**
   ```powershell
   docker stop us-stock-app
   docker rm us-stock-app
   ```

## 📊 Docker 架構說明

### Dockerfile (多階段構建)

專案使用多階段構建來優化映像檔大小：

1. **構建階段 (Builder)**
   - 使用 `node:20-alpine` 作為基礎映像檔
   - 安裝依賴並構建生產版本
   - 生成優化的靜態文件

2. **生產階段**
   - 使用 `nginx:alpine` 作為基礎映像檔
   - 僅複製構建產物，大幅減少映像檔大小
   - 使用 Nginx 提供高效能的靜態文件服務

### 端口配置

- **容器內部**: 80 (Nginx 預設端口)
- **主機端口**: 6800 (可在 docker-compose.yml 中修改)

## 🔧 常用 Docker 命令

### 映像檔管理

```powershell
# 列出所有映像檔
docker images

# 刪除映像檔
docker rmi us-stock-app:latest

# 清理未使用的映像檔
docker image prune -a
```

### 容器管理

```powershell
# 列出運行中的容器
docker ps

# 列出所有容器（包含停止的）
docker ps -a

# 進入容器內部
docker exec -it us-stock-app sh

# 查看容器日誌
docker logs us-stock-app
docker logs -f us-stock-app  # 持續顯示日誌

# 重啟容器
docker restart us-stock-app
```

### Docker Compose 命令

```powershell
# 啟動服務（背景執行）
docker-compose up -d

# 重新構建並啟動
docker-compose up -d --build

# 停止服務
docker-compose stop

# 停止並移除容器
docker-compose down

# 停止並移除容器、網路、映像檔
docker-compose down --rmi all

# 查看服務狀態
docker-compose ps

# 查看日誌
docker-compose logs
docker-compose logs -f  # 持續顯示
docker-compose logs us-stock-frontend  # 指定服務
```

## 🐛 問題排查

### 問題 1: 端口已被佔用

**錯誤訊息**: `Bind for 0.0.0.0:6800 failed: port is already allocated`

**解決方法**:
1. 修改 `docker-compose.yml` 中的端口映射:
   ```yaml
   ports:
     - "8080:80"  # 改用 8080 端口
   ```
2. 或者停止佔用 6800 端口的程序

### 問題 2: Docker Desktop 未啟動

**錯誤訊息**: `error during connect: This error may indicate that the docker daemon is not running`

**解決方法**:
1. 啟動 Docker Desktop 應用程式
2. 等待 Docker Desktop 完全啟動（圖標顯示綠色）

### 問題 3: 構建失敗

**解決方法**:
```powershell
# 清理 Docker 快取並重新構建
docker-compose build --no-cache
docker-compose up -d
```

### 問題 4: 無法訪問應用程式

**檢查步驟**:
1. 確認容器正在運行:
   ```powershell
   docker ps
   ```
2. 檢查容器日誌:
   ```powershell
   docker logs us-stock-app
   ```
3. 確認端口映射正確:
   ```powershell
   docker port us-stock-app
   ```

## 🔒 安全建議

1. **不要在映像檔中包含敏感資訊**
   - 使用環境變數管理敏感配置
   - 確保 `.env` 文件在 `.dockerignore` 中

2. **定期更新基礎映像檔**
   ```powershell
   docker pull node:20-alpine
   docker pull nginx:alpine
   ```

3. **使用最小權限原則**
   - Nginx 容器以非 root 用戶運行

## 📈 效能優化

1. **映像檔大小優化**
   - 使用 Alpine Linux 作為基礎映像檔
   - 多階段構建僅保留必要文件
   - 最終映像檔大小約 30-40MB

2. **Nginx 配置優化**
   - 啟用 Gzip 壓縮
   - 設定靜態資源快取
   - 優化緩衝區設定

## 🌐 生產環境部署建議

1. **使用環境變數管理配置**
   ```yaml
   environment:
     - NODE_ENV=production
     - API_BASE_URL=https://api.example.com
   ```

2. **設定健康檢查**
   ```yaml
   healthcheck:
     test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://localhost/"]
     interval: 30s
     timeout: 10s
     retries: 3
   ```

3. **使用持久化存儲（如需要）**
   ```yaml
   volumes:
     - ./data:/app/data
   ```

4. **配置反向代理（如 Traefik 或 Nginx Proxy Manager）**
   - 處理 HTTPS
   - 域名管理
   - 負載平衡

## 📞 支援

如遇到問題，請查看：
1. Docker Desktop 官方文件
2. 專案 README.md
3. GitHub Issues

## 🎉 完成！

現在您的 US_Stock 應用程式已經在 Docker 容器中運行了！
訪問 `http://localhost:6800/US_Stock/` 開始使用。

**注意**：記得在 URL 最後加上 `/US_Stock/` 路徑。

