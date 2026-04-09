@echo off
cd /d C:\Users\Administrator\.openclaw\workspace
echo Starting services...

:: 启动后端API服务（在后台运行）
start "API Server" /min cmd /c "cd /d C:\Users\Administrator\.openclaw\workspace && node server\index.js"

:: 等待2秒让后端启动
timeout /t 2 /nobreak >nul

:: 启动前端Next.js
echo Starting Next.js frontend...
npm run dev

pause