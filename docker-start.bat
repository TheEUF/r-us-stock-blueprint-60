@echo off
chcp 65001 >nul
echo ===============================================
echo    US_Stock 美股投資分析平台 - Docker 部署
echo ===============================================
echo.

REM 檢查 Docker 是否運行
docker info >nul 2>&1
if errorlevel 1 (
    echo [錯誤] Docker Desktop 未運行！
    echo 請先啟動 Docker Desktop，然後重試。
    pause
    exit /b 1
)

echo [1/3] 正在構建 Docker 映像檔...
docker-compose build

if errorlevel 1 (
    echo [錯誤] Docker 映像檔構建失敗！
    pause
    exit /b 1
)

echo.
echo [2/3] 正在啟動容器...
docker-compose up -d

if errorlevel 1 (
    echo [錯誤] 容器啟動失敗！
    pause
    exit /b 1
)

echo.
echo [3/3] 檢查容器狀態...
docker-compose ps

echo.
echo ===============================================
echo    🎉 部署成功！
echo ===============================================
echo.
echo 應用程式已啟動，請在瀏覽器中訪問:
echo   👉 http://localhost:6800/US_Stock/
echo.
echo 常用命令:
echo   - 查看日誌: docker-compose logs -f
echo   - 停止服務: docker-compose down
echo   - 重啟服務: docker-compose restart
echo.
echo 詳細說明請參閱: DOCKER_DEPLOYMENT_GUIDE.md
echo ===============================================
pause

