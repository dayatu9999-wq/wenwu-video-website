#!/bin/bash
# 视频案例网站完整部署脚本
# 在服务器上执行此脚本

echo "=== 开始部署视频案例网站 ==="

# 1. 进入目录
cd /var/www/video-case

# 2. 停止现有服务
echo "[1/8] 停止现有服务..."
pm2 stop video-case 2>/dev/null || true

# 3. 备份并清理
echo "[2/8] 清理旧文件..."
rm -rf pages public app components lib utils .next
rm -f *.json *.js *.ts *.tsx *.css *.md

# 4. 创建 package.json
echo "[3/8] 创建配置文件..."
cat > package.json << 'EOF'
{
  "name": "video-case-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start"
  },
  "dependencies": {
    "next": "14.2.35",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.454.0"
  },
  "devDependencies": {
    "typescript": "^5.8.2",
    "@types/node": "^22.14.0",
    "@types/react": "^19.1.0",
    "@types/react-dom": "^19.1.1",
    "tailwindcss": "^3.4.17",
    "autoprefixer": "^10.4.21",
    "postcss": "^8.5.3"
  }
}
EOF

# 5. 创建 next.config.js
cat > next.config.js << 'EOF'
/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  images: { unoptimized: true },
}
module.exports = nextConfig
EOF

# 6. 创建 tailwind.config.js
cat > tailwind.config.js << 'EOF'
module.exports = {
  content: ['./pages/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: { extend: {} },
  plugins: [],
}
EOF

# 7. 创建 postcss.config.js
cat > postcss.config.js << 'EOF'
module.exports = { plugins: { tailwindcss: {}, autoprefixer: {} } }
EOF

# 8. 创建 tsconfig.json
cat > tsconfig.json << 'EOF'
{
  "compilerOptions": {
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true, "skipLibCheck": true, "strict": true,
    "noEmit": true, "esModuleInterop": true,
    "module": "esnext", "moduleResolution": "bundler",
    "resolveJsonModule": true, "isolatedModules": true,
    "jsx": "preserve", "incremental": true,
    "plugins": [{"name": "next"}],
    "paths": {"@/*": ["./*"]}
  },
  "include": ["**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
EOF

# 9. 创建页面目录和首页
echo "[4/8] 创建页面..."
mkdir -p pages public components

# 创建首页
cat > pages/index.tsx << 'EOF'
import Head from 'next/head'

export default function Home() {
  return (
    <>
      <Head>
        <title>视频案例网站</title>
        <meta name="description" content="专业视频制作服务" />
      </Head>
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-pink-800">
        <div className="container mx-auto px-4 py-20">
          <h1 className="text-5xl font-bold text-white text-center mb-8">
            视频案例网站
          </h1>
          <p className="text-xl text-gray-300 text-center mb-12">
            专业视频制作 · 创意策划 · 后期制作
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">企业宣传片</h3>
              <p className="text-gray-300">专业企业形象宣传片制作</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">产品视频</h3>
              <p className="text-gray-300">产品展示与营销视频</p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4">活动记录</h3>
              <p className="text-gray-300">活动现场拍摄与制作</p>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
EOF

# 创建全局样式
cat > pages/_app.tsx << 'EOF'
import type { AppProps } from 'next/app'
import '../styles/globals.css'

export default function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
EOF

# 创建样式目录和文件
mkdir -p styles
cat > styles/globals.css << 'EOF'
@tailwind base;
@tailwind components;
@tailwind utilities;

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}
EOF

# 10. 安装依赖
echo "[5/8] 安装依赖..."
npm install

# 11. 构建项目
echo "[6/8] 构建项目..."
npm run build

# 12. 启动服务
echo "[7/8] 启动服务..."
pm2 delete video-case 2>/dev/null || true
pm2 start npm --name "video-case" -- start
pm2 save

# 13. 配置 Nginx
echo "[8/8] 配置 Nginx..."
cat > /etc/nginx/sites-available/video-case << 'NGINXEOF'
server {
    listen 80;
    server_name wenwu.tv www.wenwu.tv dayatu.cn www.dayatu.cn dayatu.com www.dayatu.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
NGINXEOF

ln -sf /etc/nginx/sites-available/video-case /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default
nginx -t && systemctl restart nginx

echo ""
echo "=== 部署完成！==="
echo "网站地址:"
echo "  - http://wenwu.tv"
echo "  - http://dayatu.cn"
echo "  - http://dayatu.com"
echo ""
pm2 status
