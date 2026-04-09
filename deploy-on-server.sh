#!/bin/bash
# 在服务器上执行的部署脚本

cd /var/www/video-case

# 解压代码
echo "=== 解压代码 ==="
tar -xzvf video-case.tar.gz
rm video-case.tar.gz

# 安装依赖
echo "=== 安装依赖 ==="
npm install

# 构建项目
echo "=== 构建项目 ==="
npm run build

# 启动 PM2
echo "=== 启动服务 ==="
pm2 delete video-case 2>/dev/null || true
pm2 start npm --name "video-case" -- start

# 保存 PM2 配置
echo "=== 保存配置 ==="
pm2 save
pm2 startup

echo ""
echo "=== 部署完成 ==="
echo "网站地址: http://118.190.150.3"
echo ""
