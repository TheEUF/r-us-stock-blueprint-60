不可改
@echo off
REM === 自動推送修改到 GitHub ===

cd /d %~dp0

echo.
echo ?? 當前路徑：%cd%
echo.

REM 加入所有修改
git add .

REM 使用當前日期時間當作 commit 訊息
for /f "tokens=1-4 delims=/ " %%i in ("%date%") do (
    set mydate=%%i-%%j-%%k
)
for /f "tokens=1-2 delims=: " %%i in ("%time%") do (
    set mytime=%%i-%%j
)
set msg=Auto commit at %mydate% %mytime%

git commit -m "%msg%"

REM 推送到 main 分支
git push origin main

echo.
echo ? 已完成推送到 GitHub
pause
