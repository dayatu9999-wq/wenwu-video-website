#!/bin/bash
# 阿里云服务器部署脚本

set -e

echo "=== 开始部署视频案例网站 ==="

# 1. 安装 Node.js 20
echo "[1/6] 安装 Node.js..."
curl -fsSL https://deb.nodesource.com/setup_20.x | bash -
apt-get install -y nodejs

# 2. 安装 Nginx 和 Git
echo "[2/6] 安装 Nginx 和 Git..."
apt-get install -y nginx git

# 3. 安装 PM2
echo "[3/6] 安装 PM2..."
npm install -g pm2

# 4. 创建网站目录
echo "[4/6] 创建网站目录..."
mkdir -p /var/www/video-case
cd /var/www/video-case

# 5. 配置 Nginx
echo "[5/6] 配置 Nginx..."
cat > /etc/nginx/sites-available/video-case << 'EOF'
server {
    listen 80;
    server_name dayatu.com www.dayatu.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
EOF

ln -sf /etc/nginx/sites-available/video-case /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# 6. 启动 Nginx
echo "[6/6] 启动服务..."
systemctl restart nginx
systemctl enable nginx

echo ""
echo "=== 部署环境准备完成 ==="
echo ""
echo "下一步："
echo "1. 将你的网站代码上传到 /var/www/video-case"
echo "2. 运行: npm install && npm run build"
echo "3. 运行: pm2 start npm --name 'video-case' -- start"
echo ""
echo "Node.js 版本: $(node -v)"
echo "NPM 版本: $(npm -v)"
