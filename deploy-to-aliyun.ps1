# 视频案例网站 - 阿里云服务器部署脚本
# 右键点击"使用 PowerShell 运行"

$ErrorActionPreference = "Stop"

$serverIP = "118.190.150.3"
$serverUser = "root"
$serverPass = "HAhage969"
$localPath = "C:\Users\Administrator\.openclaw\workspace"

Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   视频案例网站 - 阿里云服务器部署工具" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""

# 步骤1: 打包
Write-Host "[1/4] 正在打包项目..." -ForegroundColor Yellow
Set-Location $localPath

# 使用 7z 或 tar 打包
$tarPath = "C:\Program Files\Git\usr\bin\tar.exe"
if (Test-Path $tarPath) {
    & $tarPath -czvf video-case.tar.gz --exclude=node_modules --exclude=.next --exclude=video-case.tar.gz .
} else {
    # 使用 PowerShell 压缩
    Compress-Archive -Path * -DestinationPath video-case.zip -Force
    Write-Host "[提示] 使用 ZIP 格式打包" -ForegroundColor Gray
}
Write-Host "[1/4] 打包完成！" -ForegroundColor Green
Write-Host ""

# 步骤2: 上传
Write-Host "[2/4] 正在上传代码到服务器..." -ForegroundColor Yellow
Write-Host "[提示] 请在弹出的窗口中输入密码: $serverPass" -ForegroundColor Gray

# 使用 scp 上传
$scpCmd = "scp -o StrictHostKeyChecking=no video-case.tar.gz ${serverUser}@${serverIP}:/var/www/video-case/"
Start-Process cmd -ArgumentList "/c", $scpCmd -Wait

Write-Host "[2/4] 上传完成！" -ForegroundColor Green
Write-Host ""

# 步骤3: 部署
Write-Host "[3/4] 正在服务器上部署..." -ForegroundColor Yellow
Write-Host "[提示] 请在弹出的 SSH 窗口中输入密码并执行以下命令:" -ForegroundColor Cyan
Write-Host ""
Write-Host "    cd /var/www/video-case" -ForegroundColor White
Write-Host "    tar -xzvf video-case.tar.gz" -ForegroundColor White
Write-Host "    rm video-case.tar.gz" -ForegroundColor White
Write-Host "    npm install" -ForegroundColor White
Write-Host "    npm run build" -ForegroundColor White
Write-Host "    pm2 start npm --name 'video-case' -- start" -ForegroundColor White
Write-Host "    pm2 save" -ForegroundColor White
Write-Host ""

$sshCmd = "ssh -o StrictHostKeyChecking=no ${serverUser}@${serverIP}"
Start-Process cmd -ArgumentList "/c", $sshCmd

Write-Host "[3/4] 请在 SSH 窗口中完成部署" -ForegroundColor Yellow
Write-Host ""

# 步骤4: 完成
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host "   部署指南" -ForegroundColor Cyan
Write-Host "==========================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "网站地址: http://$serverIP" -ForegroundColor Green
Write-Host ""
Write-Host "如果无法访问，请检查:" -ForegroundColor Yellow
Write-Host "1. 阿里云安全组是否开放 80 端口" -ForegroundColor White
Write-Host "2. 服务器防火墙: systemctl stop firewalld" -ForegroundColor White
Write-Host ""

Read-Host "按 Enter 键退出"
