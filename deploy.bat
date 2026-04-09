@echo off
chcp 65001 >nul
echo === 视频案例网站部署脚本 ===

REM 检查Docker是否安装
docker --version >nul 2>&1
if errorlevel 1 (
    echo 错误: Docker未安装
    exit /b 1
)

REM 创建必要目录
echo 创建数据目录...
if not exist data mkdir data
if not exist uploads mkdir uploads

REM 构建并启动
echo 构建Docker镜像...
docker-compose down
docker-compose up -d --build

REM 等待服务启动
echo 等待服务启动...
timeout /t 5 /nobreak >nul

REM 检查状态
docker-compose ps | findstr "Up" >nul
if not errorlevel 1 (
    echo.
    echo === 部署成功! ===
    echo 前台访问: http://localhost:3000
    echo 后台管理: http://localhost:3000/admin
    echo.
    echo 默认账号:
    echo   用户名: admin
    echo   密码: admin123
    echo.
    echo 请立即登录后台修改默认密码!
) else (
    echo 部署可能出现问题，请检查日志:
    echo docker-compose logs
)

pause
