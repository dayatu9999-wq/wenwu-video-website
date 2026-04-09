# 视频案例展示网站

一个功能完整的电商视频案例展示网站，支持案例管理、在线下单、支付集成等功能。

## 功能特性

- 🎬 视频案例展示（支持分类筛选、搜索）
- 📱 响应式设计（手机+电脑完美适配）
- 🛒 在线下单系统（套餐选择、表单提交）
- 💳 多种支付方式（支付宝、微信、淘宝跳转）
- 🔐 后台管理系统（案例管理、订单管理、数据统计）
- 🐳 Docker一键部署

## 技术栈

- **前端**: Next.js 14 + React + TypeScript + Tailwind CSS
- **后端**: Node.js + Express
- **数据库**: SQLite
- **部署**: Docker + Docker Compose

## 快速开始

### 方式一：Docker部署（推荐）

1. 克隆代码到群晖
```bash
cd /volume1/docker
# 上传项目文件到此目录
cd video-case-website
```

2. 启动服务
```bash
docker-compose up -d
```

3. 访问网站
- 前台: http://你的IP:3000
- 后台: http://你的IP:3000/admin

### 方式二：手动部署

1. 安装依赖
```bash
npm install
```

2. 构建
```bash
npm run build
```

3. 启动
```bash
npm start
```

## 默认账号

- 后台地址: `/admin`
- 用户名: `admin`
- 密码: `admin123`

**首次登录后请立即修改密码！**

## 配置说明

### 修改网站信息

编辑 `app/layout.tsx` 和各个页面文件中的标题、描述等信息。

### 配置支付

编辑 `app/order/page.tsx` 中的支付相关代码，替换为真实的支付接口。

### 配置淘宝链接

在后台管理 → 系统设置中配置你的淘宝店铺链接。

## 目录结构

```
video-case-website/
├── app/                    # Next.js 页面
│   ├── page.tsx           # 首页
│   ├── cases/             # 案例展示
│   ├── services/          # 服务报价
│   ├── contact/           # 联系我们
│   ├── order/             # 下单页面
│   └── admin/             # 后台管理
├── server/                # 后端API
│   └── index.js          # Express服务器
├── data/                  # 数据库文件
├── uploads/               # 上传文件
├── docker-compose.yml     # Docker配置
└── README.md             # 本文件
```

## 群晖部署详细步骤

### 1. 准备工作

- 确保群晖已安装 Docker 套件
- 开启群晖的 SSH 访问（控制面板 → 终端机和SNMP → 启用SSH）

### 2. 上传代码

通过 File Station 或 SFTP 将项目文件上传到群晖，建议路径：
```
/volume1/docker/video-case-website/
```

### 3. 构建并启动

通过 SSH 连接到群晖：
```bash
ssh admin@你的群晖IP
cd /volume1/docker/video-case-website
docker-compose up -d --build
```

### 4. 配置反向代理（推荐）

在群晖控制面板 → 应用程序门户 → 反向代理服务器中添加：

- 来源: `你的域名` (HTTPS, 端口 443)
- 目的地: `localhost`, 端口 3000

### 5. 配置域名和SSL

1. 在域名服务商处添加 A 记录指向你的公网IP
2. 在群晖控制面板 → 安全性 → 证书中添加 SSL 证书
3. 配置反向代理使用 HTTPS

### 6. 备份数据

定期备份以下目录：
- `/volume1/docker/video-case-website/data/` - 数据库
- `/volume1/docker/video-case-website/uploads/` - 上传的文件

## 常见问题

### Q: 如何修改默认管理员密码？

A: 登录后台后，在"系统设置"中可以修改。

### Q: 如何添加视频案例？

A: 登录后台 → 案例管理 → 添加案例。支持本地视频上传或外部视频链接。

### Q: 如何接入真实支付？

A: 需要申请支付宝/微信商户账号，然后在 `server/index.js` 中集成对应的 SDK。

### Q: 网站访问慢怎么办？

A: 
1. 视频建议使用云存储（如阿里云OSS）
2. 开启 CDN 加速
3. 优化图片大小

## 许可证

MIT
