# Docker 映像匯出與匯入指南

本指南說明如何將 US Stock Docker 映像從一台電腦匯出，並匯入到另一台伺服器。

---

## 📦 情境說明

- **來源電腦**: 已建置好 Docker 映像的電腦（例如：開發機）
- **目標伺服器**: 要部署應用的伺服器（例如：Windows Server）

---

## 📤 步驟 1: 在來源電腦匯出映像

### 1.1 確認映像存在

```powershell
# 列出所有映像
docker images

# 應該可以看到類似這樣的輸出：
# REPOSITORY       TAG       IMAGE ID       CREATED         SIZE
# us-stock-app     latest    77955d939cbf   2 hours ago     45.2MB
```

### 1.2 匯出映像為 tar 檔案

```powershell
# 創建匯出目錄
New-Item -ItemType Directory -Force -Path "C:\Docker_Images"

# 匯出映像
docker save -o C:\Docker_Images\us-stock-app.tar us-stock-app

# 或者使用壓縮（建議，檔案較小）
docker save us-stock-app | gzip > C:\Docker_Images\us-stock-app.tar.gz
```

### 1.3 確認匯出檔案

```powershell
# 查看檔案大小
Get-Item C:\Docker_Images\us-stock-app.tar | Select-Object Name, Length

# 查看檔案詳細資訊
Get-ChildItem C:\Docker_Images\us-stock-app.tar
```

**預期檔案大小**：
- `.tar` 格式：約 45-50 MB
- `.tar.gz` 格式：約 15-20 MB（壓縮後）

---

## 💾 步驟 2: 傳輸檔案到目標伺服器

### 方法 1: USB 隨身碟
1. 複製 `us-stock-app.tar` 到 USB
2. 插入目標伺服器
3. 複製到伺服器的 `C:\Docker_Images\` 目錄

### 方法 2: 網路共享
```powershell
# 在來源電腦上，透過網路共享複製
Copy-Item C:\Docker_Images\us-stock-app.tar \\SERVER_IP\C$\Docker_Images\
```

### 方法 3: SCP/SFTP（如果伺服器支援）
```powershell
# 使用 WinSCP 或其他 SFTP 工具
# 或使用 PowerShell（需要先安裝 OpenSSH）
scp C:\Docker_Images\us-stock-app.tar user@server:/path/to/destination/
```

### 方法 4: 雲端儲存（Google Drive、OneDrive 等）
1. 上傳 `us-stock-app.tar` 到雲端
2. 在目標伺服器下載

---

## 📥 步驟 3: 在目標伺服器匯入並部署

### 3.1 準備工作

在目標伺服器上確認：

```powershell
# 1. 檢查 Docker Desktop 是否安裝並運行
docker --version

# 2. 檢查檔案是否已複製到伺服器
Test-Path C:\Docker_Images\us-stock-app.tar
```

### 3.2 使用自動化腳本部署（推薦）

**使用 `deploy-us-stock.ps1` 腳本**：

```powershell
# 1. 將 deploy-us-stock.ps1 複製到伺服器
# 2. 在 PowerShell 中執行（以系統管理員身份）

cd C:\Work_Git\EUF\US_Stock
.\deploy-us-stock.ps1
```

這個腳本會自動執行：
- ✅ 檢查 tar 檔案是否存在
- ✅ 停止並移除舊容器
- ✅ 匯入映像
- ✅ 運行容器
- ✅ 確認容器狀態

### 3.3 手動部署步驟

如果想手動執行，按照以下步驟：

#### 3.3.1 匯入映像

```powershell
# 匯入映像（這可能需要 1-2 分鐘）
docker load -i C:\Docker_Images\us-stock-app.tar

# 如果是壓縮檔
gunzip -c C:\Docker_Images\us-stock-app.tar.gz | docker load
```

#### 3.3.2 確認映像已匯入

```powershell
docker images | Select-String "us-stock-app"
```

應該看到：
```
us-stock-app   latest   77955d939cbf   2 hours ago   45.2MB
```

#### 3.3.3 停止舊容器（如果有）

```powershell
docker stop us-stock-app
docker rm us-stock-app
```

#### 3.3.4 運行容器

```powershell
docker run -d `
  --name us-stock-app `
  -p 6800:80 `
  --restart unless-stopped `
  -e NODE_ENV=production `
  us-stock-app
```

#### 3.3.5 確認容器運行

```powershell
# 查看容器狀態
docker ps | Select-String "us-stock-app"

# 查看容器日誌
docker logs us-stock-app

# 測試容器健康狀態
docker inspect us-stock-app | Select-String "Status"
```

---

## 🌐 步驟 4: 訪問應用

在目標伺服器或其他電腦的瀏覽器中：

### 本地訪問
```
http://localhost:6800/US_STOCK/
```

### 網路訪問
```
http://SERVER_IP:6800/US_STOCK/
```

**注意**：如果是 Windows Server，可能需要在防火牆開啟 6800 端口。

---

## 🔥 防火牆設定（Windows Server）

```powershell
# 新增防火牆規則允許 6800 端口
New-NetFirewallRule `
  -DisplayName "US Stock App" `
  -Direction Inbound `
  -LocalPort 6800 `
  -Protocol TCP `
  -Action Allow

# 確認規則已新增
Get-NetFirewallRule -DisplayName "US Stock App"
```

---

## 🔄 更新應用（重新匯出/匯入）

當有新版本需要更新時：

### 在來源電腦

```powershell
# 1. 重新構建映像
docker build -t us-stock-app .

# 2. 匯出新版本（建議加上版本號和日期）
$version = "v1.1"
$date = Get-Date -Format "yyyyMMdd"
docker save -o "C:\Docker_Images\us-stock-app-${version}-${date}.tar" us-stock-app
```

### 在目標伺服器

```powershell
# 1. 停止並移除舊容器
docker stop us-stock-app
docker rm us-stock-app

# 2. 移除舊映像（可選）
docker rmi us-stock-app

# 3. 匯入新映像
docker load -i C:\Docker_Images\us-stock-app-v1.1-20251103.tar

# 4. 運行新容器
docker run -d --name us-stock-app -p 6800:80 --restart unless-stopped -e NODE_ENV=production us-stock-app
```

---

## 🛠️ 常見問題排除

### 問題 1: 匯入時出現 "no space left on device"

**原因**: 磁碟空間不足

**解決方法**:
```powershell
# 清理未使用的映像和容器
docker system prune -a

# 查看磁碟使用情況
docker system df
```

### 問題 2: 容器無法啟動

**檢查步驟**:
```powershell
# 1. 查看詳細日誌
docker logs us-stock-app

# 2. 檢查端口是否被佔用
netstat -ano | Select-String ":6800"

# 3. 查看容器詳細資訊
docker inspect us-stock-app
```

### 問題 3: 無法訪問應用

**檢查清單**:
1. ✅ 容器是否正在運行：`docker ps`
2. ✅ 端口映射是否正確：`docker port us-stock-app`
3. ✅ 防火牆是否開放：檢查 Windows 防火牆設定
4. ✅ 瀏覽器 URL 是否正確：確保包含 `/US_STOCK/`

### 問題 4: 映像檔案損壞

**解決方法**:
```powershell
# 重新匯出映像（在來源電腦）
docker save us-stock-app | gzip > us-stock-app.tar.gz

# 驗證檔案完整性
Get-FileHash C:\Docker_Images\us-stock-app.tar.gz -Algorithm MD5
```

---

## 📊 檔案清單

完整的部署需要以下檔案：

| 檔案名稱 | 說明 | 必要性 |
|---------|------|--------|
| `us-stock-app.tar` | Docker 映像檔 | ✅ 必要 |
| `deploy-us-stock.ps1` | 自動化部署腳本 | 🟡 建議 |
| `Docker_Export_Import_Guide.md` | 本指南文件 | 📖 參考 |

---

## 🎯 快速參考命令表

### 匯出映像
```powershell
docker save -o us-stock-app.tar us-stock-app
```

### 匯入映像
```powershell
docker load -i us-stock-app.tar
```

### 運行容器
```powershell
docker run -d --name us-stock-app -p 6800:80 --restart unless-stopped us-stock-app
```

### 查看狀態
```powershell
docker ps
docker logs us-stock-app
```

### 停止容器
```powershell
docker stop us-stock-app
docker rm us-stock-app
```

---

## 📚 相關文件

- **`deploy-us-stock.ps1`** - 自動化部署腳本（匯入階段）
- **`DOCKER_DEPLOYMENT_GUIDE.md`** - Docker 部署完整指南
- **`README.md`** - 專案總覽

---

## ✅ 部署檢查清單

在目標伺服器上完成部署後，請檢查：

- [ ] Docker Desktop 已安裝並運行
- [ ] 映像檔已成功匯入：`docker images`
- [ ] 容器正在運行：`docker ps`
- [ ] 應用可以訪問：`http://localhost:6800/US_STOCK/`
- [ ] 防火牆規則已設定（如需網路訪問）
- [ ] 容器設定為自動重啟：`--restart unless-stopped`

---

**完成！** 🎉

現在您的 US Stock 應用已在目標伺服器上運行！

