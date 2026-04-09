@echo off
chcp 65001 >nul
title 视频案例网站部署工具
echo ==========================================
echo    视频案例网站 - 阿里云服务器部署工具
echo ==========================================
echo.

set SERVER_IP=118.190.150.3
set SERVER_USER=root
set SERVER_PASS=HAhage969
set LOCAL_PATH=C:\Users\Administrator\.openclaw\workspace

echo [1/4] 正在打包项目...
cd /d "%LOCAL_PATH%"
tar -czvf video-case.tar.gz --exclude=node_modules --exclude=.next --exclude=video-case.tar.gz . >nul 2>&1
if %errorlevel% neq 0 (
    echo [错误] 打包失败！
    pause
    exit /b 1
)
echo [1/4] 打包完成！
echo.

echo [2/4] 正在上传代码到服务器...
echo y | plink -ssh %SERVER_USER%@%SERVER_IP% -pw %SERVER_PASS% "mkdir -p /var/www/video-case" 2>nul
if %errorlevel% neq 0 (
    echo [提示] 使用备用上传方式...
)

echo [2/4] 使用 SCP 上传...
echo %SERVER_PASS% | scp -o StrictHostKeyChecking=no -o PasswordAuthentication=yes video-case.tar.gz %SERVER_USER%@%SERVER_IP%:/var/www/video-case/
if %errorlevel% neq 0 (
    echo [错误] 上传失败！请手动上传文件。
    echo 文件位置: %LOCAL_PATH%\video-case.tar.gz
    echo 服务器位置: /var/www/video-case/
    pause
    exit /b 1
)
echo [2/4] 上传完成！
echo.

echo [3/4] 正在服务器上部署...
echo %SERVER_PASS% | ssh -o StrictHostKeyChecking=no -o PasswordAuthentication=yes %SERVER_USER%@%SERVER_IP% "cd /var/www/video-case && tar -xzvf video-case.tar.gz && rm video-case.tar.gz && npm install && npm run build && pm2 delete video-case 2>/dev/null; pm2 start npm --name 'video-case' -- start && pm2 save"
if %errorlevel% neq 0 (
    echo [警告] 自动部署可能遇到问题，请检查服务器状态。
)
echo [3/4] 部署完成！
echo.

echo [4/4] 清理临时文件...
del video-case.tar.gz 2>nul
echo [4/4] 清理完成！
echo.

echo ==========================================
echo    部署完成！
echo ==========================================
echo.
echo 网站地址: http://%SERVER_IP%
echo.
echo 如果无法访问，请检查：
echo 1. 阿里云安全组是否开放 80 端口
echo 2. 服务器防火墙是否关闭
echo.
pause
