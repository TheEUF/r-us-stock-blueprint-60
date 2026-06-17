# US Stock App Docker 部署腳本
# 適用於 Windows Server

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  US Stock App Docker 部署腳本" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# 設定變數
$tarFile = "C:\Docker_Images\us-stock-app.tar"
$containerName = "us-stock-app"
$imageName = "us-stock-app"
$port = 6800

# 步驟 1: 檢查 tar 檔案是否存在
Write-Host "步驟 1: 檢查映像檔案..." -ForegroundColor Yellow
if (Test-Path $tarFile) {
    Write-Host "  ✓ 找到映像檔案: $tarFile" -ForegroundColor Green
} else {
    Write-Host "  ✗ 找不到映像檔案: $tarFile" -ForegroundColor Red
    Write-Host "  請確認檔案已複製到 C:\Docker_Images\" -ForegroundColor Red
    exit 1
}

# 步驟 2: 檢查並停止舊容器
Write-Host ""
Write-Host "步驟 2: 檢查現有容器..." -ForegroundColor Yellow
$existingContainer = docker ps -a --filter "name=$containerName" --format "{{.Names}}"
if ($existingContainer -eq $containerName) {
    Write-Host "  找到現有容器，正在停止並移除..." -ForegroundColor Yellow
    docker stop $containerName | Out-Null
    docker rm $containerName | Out-Null
    Write-Host "  ✓ 舊容器已移除" -ForegroundColor Green
} else {
    Write-Host "  ✓ 沒有現有容器" -ForegroundColor Green
}

# 步驟 3: 匯入映像
Write-Host ""
Write-Host "步驟 3: 匯入 Docker 映像..." -ForegroundColor Yellow
Write-Host "  (這可能需要幾分鐘時間，請稍候...)" -ForegroundColor Gray
docker load -i $tarFile
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✓ 映像匯入成功" -ForegroundColor Green
} else {
    Write-Host "  ✗ 映像匯入失敗" -ForegroundColor Red
    exit 1
}

# 步驟 4: 運行容器
Write-Host ""
Write-Host "步驟 4: 啟動容器..." -ForegroundColor Yellow
docker run -d --name $containerName -p "${port}:80" --restart unless-stopped -e NODE_ENV=production $imageName
if ($LASTEXITCODE -eq 0) {
    Write-Host "  ✓ 容器已成功啟動" -ForegroundColor Green
} else {
    Write-Host "  ✗ 容器啟動失敗" -ForegroundColor Red
    exit 1
}

# 步驟 5: 確認容器狀態
Write-Host ""
Write-Host "步驟 5: 確認容器狀態..." -ForegroundColor Yellow
Start-Sleep -Seconds 2
$containerStatus = docker ps --filter "name=$containerName" --format "{{.Status}}"
if ($containerStatus) {
    Write-Host "  ✓ 容器正在運行: $containerStatus" -ForegroundColor Green
} else {
    Write-Host "  ✗ 容器未運行" -ForegroundColor Red
    Write-Host "  檢查日誌:" -ForegroundColor Yellow
    docker logs $containerName
    exit 1
}

# 完成
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  部署完成！" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "訪問地址: http://localhost:$port/" -ForegroundColor White
Write-Host ""
Write-Host "常用命令:" -ForegroundColor Yellow
Write-Host "  查看容器狀態: docker ps" -ForegroundColor Gray
Write-Host "  查看日誌:     docker logs $containerName" -ForegroundColor Gray
Write-Host "  停止容器:     docker stop $containerName" -ForegroundColor Gray
Write-Host "  啟動容器:     docker start $containerName" -ForegroundColor Gray
Write-Host ""


