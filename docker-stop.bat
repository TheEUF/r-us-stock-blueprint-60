@echo off
chcp 65001 >nul
echo ===============================================
echo    停止 US_Stock Docker 容器
echo ===============================================
echo.

docker-compose down

if errorlevel 1 (
    echo [錯誤] 停止容器失敗！
    pause
    exit /b 1
)

echo.
echo ✅ 容器已成功停止並移除
echo.
pause

