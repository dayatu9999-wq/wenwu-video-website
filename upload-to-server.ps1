# 上传文件到服务器
$localFile = "C:\Users\Administrator\.openclaw\workspace\video-case.tar.gz"
$remotePath = "root@118.190.150.3:/var/www/video-case/"
$privateKey = "C:\Users\Administrator\.ssh\id_ed25519_aliyun"

Write-Host "正在上传文件到服务器..." -ForegroundColor Green

# 使用 scp 命令
$scpArgs = "-o StrictHostKeyChecking=no -o UserKnownHostsFile=NUL -i `"$privateKey`" `"$localFile`" `"$remotePath`""

Invoke-Expression "scp $scpArgs"

if ($LASTEXITCODE -eq 0) {
    Write-Host "上传成功！" -ForegroundColor Green
} else {
    Write-Host "上传失败，错误码: $LASTEXITCODE" -ForegroundColor Red
}

Read-Host "按 Enter 键退出"
