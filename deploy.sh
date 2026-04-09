# 部署脚本

echo "=== 视频案例网站部署脚本 ==="

# 检查Docker是否安装
if ! command -v docker &> /dev/null; then
    echo "错误: Docker未安装"
    exit 1
fi

# 创建必要目录
echo "创建数据目录..."
mkdir -p data uploads

# 构建并启动
echo "构建Docker镜像..."
docker-compose down
docker-compose up -d --build

# 等待服务启动
echo "等待服务启动..."
sleep 5

# 检查状态
if docker-compose ps | grep -q "Up"; then
    echo ""
    echo "=== 部署成功! ==="
    echo "前台访问: http://$(hostname -I | awk '{print $1}'):3000"
    echo "后台管理: http://$(hostname -I | awk '{print $1}'):3000/admin"
    echo ""
    echo "默认账号:"
    echo "  用户名: admin"
    echo "  密码: admin123"
    echo ""
    echo "请立即登录后台修改默认密码!"
else
    echo "部署可能出现问题，请检查日志:"
    echo "docker-compose logs"
fi
