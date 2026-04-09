const express = require('express');
const cors = require('cors');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const multer = require('multer');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

// 中间件
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 静态文件服务
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// 配置文件上传
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = path.join(__dirname, '../uploads');
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 100 * 1024 * 1024 }, // 100MB限制
  fileFilter: function (req, file, cb) {
    // 允许的文件类型
    const allowedTypes = /jpeg|jpg|png|gif|mp4|mov|avi|webm/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('只允许上传图片和视频文件'));
    }
  }
});

// 数据库初始化
const db = new sqlite3.Database(path.join(__dirname, '../data/database.sqlite'));

db.serialize(() => {
  // 案例表
  db.run(`CREATE TABLE IF NOT EXISTS cases (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    category TEXT,
    clientName TEXT,
    videoUrl TEXT,
    coverImage TEXT,
    views INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 订单表
  db.run(`CREATE TABLE IF NOT EXISTS orders (
    id TEXT PRIMARY KEY,
    serviceType TEXT,
    packageName TEXT,
    price INTEGER,
    customerName TEXT NOT NULL,
    customerPhone TEXT NOT NULL,
    customerEmail TEXT,
    companyName TEXT,
    requirements TEXT,
    payMethod TEXT,
    status TEXT DEFAULT 'pending',
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 管理员表
  db.run(`CREATE TABLE IF NOT EXISTS admins (
    id TEXT PRIMARY KEY,
    username TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 分类表
  db.run(`CREATE TABLE IF NOT EXISTS categories (
    id TEXT PRIMARY KEY,
    name TEXT UNIQUE NOT NULL,
    sortOrder INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 模卡表
  db.run(`CREATE TABLE IF NOT EXISTS model_cards (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    height INTEGER,
    weight INTEGER,
    bust INTEGER,
    waist INTEGER,
    hips INTEGER,
    shoeSize INTEGER,
    photos TEXT,
    tags TEXT,
    description TEXT,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 模卡访问密码表
  db.run(`CREATE TABLE IF NOT EXISTS model_card_passwords (
    id TEXT PRIMARY KEY,
    password TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 场景展示表
  db.run(`CREATE TABLE IF NOT EXISTS scenes (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    images TEXT,
    category TEXT,
    isActive INTEGER DEFAULT 1,
    sortOrder INTEGER DEFAULT 0,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 场景访问密码表
  db.run(`CREATE TABLE IF NOT EXISTS scene_passwords (
    id TEXT PRIMARY KEY,
    password TEXT NOT NULL,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 首页轮播图表
  db.run(`CREATE TABLE IF NOT EXISTS banners (
    id TEXT PRIMARY KEY,
    title TEXT,
    subtitle TEXT,
    image TEXT,
    link TEXT,
    sortOrder INTEGER DEFAULT 0,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 访问统计表
  db.run(`CREATE TABLE IF NOT EXISTS visit_stats (
    id TEXT PRIMARY KEY,
    page TEXT,
    ip TEXT,
    userAgent TEXT,
    referer TEXT,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 每日访问统计表
  db.run(`CREATE TABLE IF NOT EXISTS daily_stats (
    date TEXT PRIMARY KEY,
    pv INTEGER DEFAULT 0,
    uv INTEGER DEFAULT 0,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 服务套餐表
  db.run(`CREATE TABLE IF NOT EXISTS services (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    monthlyPrice INTEGER DEFAULT 0,
    yearlyPrice INTEGER DEFAULT 0,
    features TEXT,
    isPopular INTEGER DEFAULT 0,
    sortOrder INTEGER DEFAULT 0,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // KOC服务表
  db.run(`CREATE TABLE IF NOT EXISTS koc_services (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    subtitle TEXT,
    description TEXT,
    icon TEXT DEFAULT 'trending',
    features TEXT,
    stats TEXT,
    sortOrder INTEGER DEFAULT 0,
    isActive INTEGER DEFAULT 1,
    createdAt DATETIME DEFAULT CURRENT_TIMESTAMP,
    updatedAt DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // 插入默认KOC服务
  db.get("SELECT COUNT(*) as count FROM koc_services", (err, row) => {
    if (row && row.count === 0) {
      const defaultKocServices = [
        { 
          title: '逛逛代运营', 
          subtitle: '专业团队运营',
          description: '5年商家账号运营经验，提供账号定位、人群分析、账号人设、内容方向、内容生产方式、人货场内容、运营方法、流量内容加精、活动工具、数据复盘、数据查询路径增粉、阅读数据结果。',
          icon: 'users',
          features: ['账号定位', '人群分析', '内容生产', '数据复盘'],
          stats: '5年经验',
          sortOrder: 0
        },
        { 
          title: '达人投放', 
          subtitle: '精准匹配达人',
          description: '2000+达人推广资源，逛逛话题参与，快速加入本类目的话题流量池，使内容更快获得流量，互应主题使内容更有价值，参加高热度话题，提升互动率。',
          icon: 'trending',
          features: ['2000+达人', '话题流量池', '高热度话题', '提升互动'],
          stats: '2000+达人',
          sortOrder: 1
        },
        { 
          title: '素人种草', 
          subtitle: '低成本高转化',
          description: '4000+素人推广资源，通过激励驱动素人生产逛逛内容，参与逛逛话题，征集相关话题内容，低成本获取优质内容，获取逛逛平台流量展现。',
          icon: 'message',
          features: ['4000+素人', '激励驱动', '低成本', '流量展现'],
          stats: '4000+素人',
          sortOrder: 2
        },
        { 
          title: '逛逛bigday', 
          subtitle: '大促活动爆发',
          description: '定制品牌专题及公域话题，可参加逛逛垂直领域、大促TAB话题活动1天，提供策划营销方案，推荐&匹配逛逛达人，代品牌下单，内容策划，把控质量，合作结案，协助复盘。',
          icon: 'calendar',
          features: ['品牌专题', '大促活动', '营销方案', '协助复盘'],
          stats: '大促爆发',
          sortOrder: 3
        }
      ];
      defaultKocServices.forEach((service) => {
        db.run(`INSERT INTO koc_services (id, title, subtitle, description, icon, features, stats, sortOrder) 
                VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
          [uuidv4(), service.title, service.subtitle, service.description, service.icon, JSON.stringify(service.features), service.stats, service.sortOrder]);
      });
      console.log('Default KOC services created');
    }
  });

  // 插入默认模卡密码 (默认: model123)
  db.get("SELECT * FROM model_card_passwords LIMIT 1", async (err, row) => {
    if (!row) {
      const hashedPassword = await bcrypt.hash('model123', 10);
      db.run("INSERT INTO model_card_passwords (id, password) VALUES (?, ?)", 
        [uuidv4(), hashedPassword]);
      console.log('Default model card password created: model123');
    }
  });

  // 插入默认场景密码 (默认: scene123)
  db.get("SELECT * FROM scene_passwords LIMIT 1", async (err, row) => {
    if (!row) {
      const hashedPassword = await bcrypt.hash('scene123', 10);
      db.run("INSERT INTO scene_passwords (id, password) VALUES (?, ?)", 
        [uuidv4(), hashedPassword]);
      console.log('Default scene password created: scene123');
    }
  });

  // 插入默认轮播图
  db.get("SELECT COUNT(*) as count FROM banners", (err, row) => {
    if (row && row.count === 0) {
      const defaultBanners = [
        { title: '专业电商视频制作', subtitle: '助力您的店铺销量翻倍', image: '/images/banner1.jpg' },
        { title: '高品质视觉呈现', subtitle: '让产品更具吸引力', image: '/images/banner2.jpg' },
        { title: '一站式服务', subtitle: '从拍摄到后期全程护航', image: '/images/banner3.jpg' }
      ];
      defaultBanners.forEach((banner, index) => {
        db.run("INSERT INTO banners (id, title, subtitle, image, sortOrder) VALUES (?, ?, ?, ?, ?)",
          [uuidv4(), banner.title, banner.subtitle, banner.image, index]);
      });
    }
  });

  // 插入默认管理员账号 (admin / admin123)
  db.get("SELECT * FROM admins WHERE username = 'admin'", async (err, row) => {
    if (!row) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      db.run("INSERT INTO admins (id, username, password) VALUES (?, ?, ?)", 
        [uuidv4(), 'admin', hashedPassword]);
      console.log('Default admin created: admin / admin123');
    }
  });

  // 插入默认分类
  db.get("SELECT COUNT(*) as count FROM categories", (err, row) => {
    if (row && row.count === 0) {
      const defaultCategories = ['服装', '美妆', '食品', '数码', '家居'];
      defaultCategories.forEach((name, index) => {
        db.run("INSERT INTO categories (id, name, sortOrder) VALUES (?, ?, ?)",
          [uuidv4(), name, index]);
      });
    }
  });
});

// 认证中间件
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ success: false, message: '未提供认证令牌' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ success: false, message: '令牌无效' });
    }
    req.user = user;
    next();
  });
};

// ========== API 路由 ==========

// 健康检查
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// ========== 案例相关 API ==========

// 获取案例列表
app.get('/api/cases', (req, res) => {
  const { limit = 100, category, search } = req.query;
  let sql = 'SELECT * FROM cases WHERE 1=1';
  const params = [];

  if (category && category !== 'all') {
    sql += ' AND category = ?';
    params.push(category);
  }

  if (search) {
    sql += ' AND (title LIKE ? OR description LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }

  sql += ' ORDER BY createdAt DESC LIMIT ?';
  params.push(parseInt(limit));

  db.all(sql, params, (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, cases: rows });
  });
});

// 获取单个案例
app.get('/api/cases/:id', (req, res) => {
  db.get('SELECT * FROM cases WHERE id = ?', [req.params.id], (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (!row) {
      return res.status(404).json({ success: false, message: '案例不存在' });
    }
    // 增加浏览量
    db.run('UPDATE cases SET views = views + 1 WHERE id = ?', [req.params.id]);
    res.json({ success: true, case: row });
  });
});

// 创建案例 (需要认证) - 支持文件上传
app.post('/api/cases', authenticateToken, upload.fields([{ name: 'video', maxCount: 1 }, { name: 'cover', maxCount: 1 }]), (req, res) => {
  const { title, description, category, clientName, videoUrl, coverImage } = req.body;
  const id = uuidv4();
  
  // 处理上传的文件
  let finalVideoUrl = videoUrl;
  let finalCoverImage = coverImage;
  
  if (req.files) {
    if (req.files['video']) {
      finalVideoUrl = '/uploads/' + req.files['video'][0].filename;
    }
    if (req.files['cover']) {
      finalCoverImage = '/uploads/' + req.files['cover'][0].filename;
    }
  }

  db.run(
    `INSERT INTO cases (id, title, description, category, clientName, videoUrl, coverImage) 
     VALUES (?, ?, ?, ?, ?, ?, ?)`,
    [id, title, description, category, clientName, finalVideoUrl, finalCoverImage],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, id });
    }
  );
});

// 上传案例视频
app.post('/api/cases/upload-video', authenticateToken, upload.single('video'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: '没有上传文件' });
  }
  res.json({ 
    success: true, 
    url: '/uploads/' + req.file.filename,
    filename: req.file.filename
  });
});

// 上传案例封面
app.post('/api/cases/upload-cover', authenticateToken, upload.single('cover'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: '没有上传文件' });
  }
  res.json({ 
    success: true, 
    url: '/uploads/' + req.file.filename,
    filename: req.file.filename
  });
});

// 更新案例 (需要认证)
app.put('/api/cases/:id', authenticateToken, (req, res) => {
  const { title, description, category, clientName, videoUrl, coverImage } = req.body;

  db.run(
    `UPDATE cases SET title = ?, description = ?, category = ?, clientName = ?, 
     videoUrl = ?, coverImage = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
    [title, description, category, clientName, videoUrl, coverImage, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    }
  );
});

// 删除案例 (需要认证)
app.delete('/api/cases/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM cases WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 分类相关 API ==========

// 获取分类列表
app.get('/api/categories', (req, res) => {
  db.all('SELECT * FROM categories ORDER BY sortOrder', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, categories: rows });
  });
});

// ========== 订单相关 API ==========

// 创建订单
app.post('/api/orders', (req, res) => {
  const { 
    serviceType, packageName, price, 
    customerName, customerPhone, customerEmail, 
    companyName, requirements, payMethod 
  } = req.body;
  
  const id = 'ORD' + Date.now().toString(36).toUpperCase();

  db.run(
    `INSERT INTO orders (id, serviceType, packageName, price, customerName, customerPhone, 
     customerEmail, companyName, requirements, payMethod) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, serviceType, packageName, price, customerName, customerPhone, 
     customerEmail, companyName, requirements, payMethod],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, orderId: id });
    }
  );
});

// 获取订单列表 (需要认证)
app.get('/api/admin/orders', authenticateToken, (req, res) => {
  db.all('SELECT * FROM orders ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, orders: rows });
  });
});

// 更新订单状态 (需要认证)
app.put('/api/admin/orders/:id', authenticateToken, (req, res) => {
  const { status } = req.body;
  db.run('UPDATE orders SET status = ? WHERE id = ?', [status, req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 管理员相关 API ==========

// 登录
app.post('/api/admin/login', async (req, res) => {
  const { username, password } = req.body;

  db.get('SELECT * FROM admins WHERE username = ?', [username], async (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (!row) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' });
    }

    const validPassword = await bcrypt.compare(password, row.password);
    if (!validPassword) {
      return res.status(401).json({ success: false, message: '用户名或密码错误' });
    }

    const token = jwt.sign({ id: row.id, username: row.username }, JWT_SECRET, { expiresIn: '24h' });
    res.json({ success: true, token });
  });
});

// 获取统计数据 (需要认证)
app.get('/api/admin/stats', authenticateToken, (req, res) => {
  db.get('SELECT COUNT(*) as cases FROM cases', [], (err, casesResult) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    db.get('SELECT COUNT(*) as orders FROM orders', [], (err, ordersResult) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      db.get('SELECT SUM(views) as views FROM cases', [], (err, viewsResult) => {
        if (err) {
          return res.status(500).json({ success: false, message: err.message });
        }
        res.json({
          success: true,
          cases: casesResult.cases,
          orders: ordersResult.orders,
          views: viewsResult.views || 0
        });
      });
    });
  });
});

// ========== 联系表单 API ==========

app.post('/api/contact', (req, res) => {
  const { name, phone, email, company, message } = req.body;
  // 这里可以保存到数据库或发送邮件
  console.log('Contact form:', { name, phone, email, company, message });
  res.json({ success: true, message: '提交成功' });
});

// ========== 场景展示相关 API ==========

// 验证场景访问密码
app.post('/api/scenes/verify', async (req, res) => {
  const { password } = req.body;
  
  db.get('SELECT * FROM scene_passwords LIMIT 1', async (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (!row) {
      return res.status(500).json({ success: false, message: '密码未设置' });
    }

    const validPassword = await bcrypt.compare(password, row.password);
    if (validPassword) {
      res.json({ success: true });
    } else {
      res.json({ success: false, message: '密码错误' });
    }
  });
});

// 获取场景列表
app.get('/api/scenes', (req, res) => {
  db.all('SELECT * FROM scenes WHERE isActive = 1 ORDER BY sortOrder, createdAt DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    // 解析images JSON
    const scenes = rows.map(row => ({
      ...row,
      images: row.images ? JSON.parse(row.images) : []
    }));
    res.json({ success: true, scenes });
  });
});

// 创建场景 (需要认证)
app.post('/api/scenes', authenticateToken, upload.array('images', 10), (req, res) => {
  const { name, description, category } = req.body;
  const id = uuidv4();
  
  // 处理上传的图片
  const images = req.files ? req.files.map(file => '/uploads/' + file.filename) : [];

  db.run(
    `INSERT INTO scenes (id, name, description, images, category) 
     VALUES (?, ?, ?, ?, ?)`,
    [id, name, description, JSON.stringify(images), category],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, id });
    }
  );
});

// 更新场景 (需要认证)
app.put('/api/scenes/:id', authenticateToken, (req, res) => {
  const { name, description, images, category, isActive, sortOrder } = req.body;

  db.run(
    `UPDATE scenes SET name = ?, description = ?, images = ?, category = ?, 
     isActive = ?, sortOrder = ?, updatedAt = CURRENT_TIMESTAMP WHERE id = ?`,
    [name, description, JSON.stringify(images || []), category, isActive, sortOrder, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    }
  );
});

// 删除场景 (需要认证)
app.delete('/api/scenes/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM scenes WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// 修改场景密码 (需要认证)
app.put('/api/scenes/password', authenticateToken, async (req, res) => {
  const { password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.run('UPDATE scene_passwords SET password = ?', [hashedPassword], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 轮播图相关 API ==========

// 获取轮播图列表
app.get('/api/banners', (req, res) => {
  db.all('SELECT * FROM banners WHERE isActive = 1 ORDER BY sortOrder', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true, banners: rows });
  });
});

// 创建轮播图 (需要认证)
app.post('/api/banners', authenticateToken, upload.single('image'), (req, res) => {
  const { title, subtitle, link, sortOrder } = req.body;
  const id = uuidv4();
  
  const imageUrl = req.file ? '/uploads/' + req.file.filename : req.body.image;

  db.run(
    `INSERT INTO banners (id, title, subtitle, image, link, sortOrder) 
     VALUES (?, ?, ?, ?, ?, ?)`,
    [id, title, subtitle, imageUrl, link, sortOrder || 0],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, id });
    }
  );
});

// 更新轮播图 (需要认证)
app.put('/api/banners/:id', authenticateToken, (req, res) => {
  const { title, subtitle, image, link, sortOrder, isActive } = req.body;

  db.run(
    `UPDATE banners SET title = ?, subtitle = ?, image = ?, link = ?, 
     sortOrder = ?, isActive = ? WHERE id = ?`,
    [title, subtitle, image, link, sortOrder, isActive, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    }
  );
});

// 删除轮播图 (需要认证)
app.delete('/api/banners/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM banners WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 模卡相关 API ==========

// 验证模卡访问密码
app.post('/api/model-cards/verify', async (req, res) => {
  const { password } = req.body;
  
  db.get('SELECT * FROM model_card_passwords LIMIT 1', async (err, row) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    if (!row) {
      return res.status(500).json({ success: false, message: '密码未设置' });
    }

    const validPassword = await bcrypt.compare(password, row.password);
    if (validPassword) {
      res.json({ success: true });
    } else {
      res.json({ success: false, message: '密码错误' });
    }
  });
});

// 获取模卡列表
app.get('/api/model-cards', (req, res) => {
  db.all('SELECT * FROM model_cards WHERE isActive = 1 ORDER BY createdAt DESC', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    // 解析photos JSON
    const cards = rows.map(row => ({
      ...row,
      photos: row.photos ? JSON.parse(row.photos) : []
    }));
    res.json({ success: true, cards });
  });
});

// 创建模卡 (需要认证)
app.post('/api/model-cards', authenticateToken, (req, res) => {
  const { name, height, weight, bust, waist, hips, shoeSize, photos, tags, description } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO model_cards (id, name, height, weight, bust, waist, hips, shoeSize, photos, tags, description) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, name, height, weight, bust, waist, hips, shoeSize, JSON.stringify(photos || []), tags, description],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, id });
    }
  );
});

// 更新模卡 (需要认证)
app.put('/api/model-cards/:id', authenticateToken, (req, res) => {
  const { name, height, weight, bust, waist, hips, shoeSize, photos, tags, description, isActive } = req.body;

  db.run(
    `UPDATE model_cards SET name = ?, height = ?, weight = ?, bust = ?, waist = ?, hips = ?, 
     shoeSize = ?, photos = ?, tags = ?, description = ?, isActive = ?, updatedAt = CURRENT_TIMESTAMP 
     WHERE id = ?`,
    [name, height, weight, bust, waist, hips, shoeSize, JSON.stringify(photos || []), tags, description, isActive, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    }
  );
});

// 删除模卡 (需要认证)
app.delete('/api/model-cards/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM model_cards WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// 修改模卡密码 (需要认证)
app.put('/api/model-cards/password', authenticateToken, async (req, res) => {
  const { password } = req.body;
  const hashedPassword = await bcrypt.hash(password, 10);

  db.run('UPDATE model_card_passwords SET password = ?', [hashedPassword], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 通用文件上传 API ==========

// 通用文件上传
app.post('/api/upload', authenticateToken, upload.single('file'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: '没有上传文件' });
  }
  res.json({ 
    success: true, 
    url: '/uploads/' + req.file.filename,
    filename: req.file.filename
  });
});

// 多文件上传
app.post('/api/upload/multiple', authenticateToken, upload.array('files', 10), (req, res) => {
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: '没有上传文件' });
  }
  const urls = req.files.map(file => '/uploads/' + file.filename);
  res.json({ 
    success: true, 
    urls: urls
  });
});

// ========== KOC服务 API ==========

// 获取KOC服务列表（前台）
app.get('/api/koc-services', (req, res) => {
  db.all('SELECT * FROM koc_services WHERE isActive = 1 ORDER BY sortOrder', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    const services = rows.map(row => ({
      ...row,
      features: row.features ? JSON.parse(row.features) : []
    }));
    res.json({ success: true, services });
  });
});

// 获取所有KOC服务（后台）
app.get('/api/admin/koc-services', authenticateToken, (req, res) => {
  db.all('SELECT * FROM koc_services ORDER BY sortOrder', [], (err, rows) => {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    const services = rows.map(row => ({
      ...row,
      features: row.features ? JSON.parse(row.features) : []
    }));
    res.json({ success: true, services });
  });
});

// 创建KOC服务
app.post('/api/admin/koc-services', authenticateToken, (req, res) => {
  const { title, subtitle, description, icon, features, stats, sortOrder } = req.body;
  const id = uuidv4();

  db.run(
    `INSERT INTO koc_services (id, title, subtitle, description, icon, features, stats, sortOrder) 
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    [id, title, subtitle, description, icon, JSON.stringify(features || []), stats, sortOrder || 0],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, id });
    }
  );
});

// 更新KOC服务
app.put('/api/admin/koc-services/:id', authenticateToken, (req, res) => {
  const { title, subtitle, description, icon, features, stats, sortOrder, isActive } = req.body;

  db.run(
    `UPDATE koc_services SET title = ?, subtitle = ?, description = ?, icon = ?, 
     features = ?, stats = ?, sortOrder = ?, isActive = ?, updatedAt = CURRENT_TIMESTAMP 
     WHERE id = ?`,
    [title, subtitle, description, icon, JSON.stringify(features || []), stats, sortOrder, isActive, req.params.id],
    function(err) {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true });
    }
  );
});

// 删除KOC服务
app.delete('/api/admin/koc-services/:id', authenticateToken, (req, res) => {
  db.run('DELETE FROM koc_services WHERE id = ?', [req.params.id], function(err) {
    if (err) {
      return res.status(500).json({ success: false, message: err.message });
    }
    res.json({ success: true });
  });
});

// ========== 访问统计 API ==========

// 记录访问
app.post('/api/stats/visit', (req, res) => {
  const { page } = req.body;
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const userAgent = req.headers['user-agent'];
  const referer = req.headers['referer'] || '';
  
  const id = uuidv4();
  
  db.run(
    `INSERT INTO visit_stats (id, page, ip, userAgent, referer) VALUES (?, ?, ?, ?, ?)`,
    [id, page, ip, userAgent, referer],
    function(err) {
      if (err) {
        console.error('Visit stats error:', err);
      }
    }
  );
  
  // 更新每日统计
  const today = new Date().toISOString().split('T')[0];
  db.run(
    `INSERT INTO daily_stats (date, pv, uv) VALUES (?, 1, 1)
     ON CONFLICT(date) DO UPDATE SET 
     pv = pv + 1,
     updatedAt = CURRENT_TIMESTAMP`,
    [today]
  );
  
  res.json({ success: true });
});

// 获取访问统计 (需要认证)
app.get('/api/admin/stats/visits', authenticateToken, (req, res) => {
  const { days = 7 } = req.query;
  
  db.all(
    `SELECT * FROM daily_stats 
     WHERE date >= date('now', '-${days} days')
     ORDER BY date DESC`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      
      // 获取总访问量
      db.get('SELECT COUNT(*) as total FROM visit_stats', [], (err, totalRow) => {
        if (err) {
          return res.status(500).json({ success: false, message: err.message });
        }
        
        // 获取今日访问量
        const today = new Date().toISOString().split('T')[0];
        db.get('SELECT pv, uv FROM daily_stats WHERE date = ?', [today], (err, todayRow) => {
          if (err) {
            return res.status(500).json({ success: false, message: err.message });
          }
          
          res.json({
            success: true,
            total: totalRow.total,
            today: todayRow || { pv: 0, uv: 0 },
            daily: rows
          });
        });
      });
    }
  );
});

// 获取最近访问记录 (需要认证)
app.get('/api/admin/stats/recent', authenticateToken, (req, res) => {
  db.all(
    `SELECT * FROM visit_stats 
     ORDER BY createdAt DESC 
     LIMIT 100`,
    [],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ success: false, message: err.message });
      }
      res.json({ success: true, visits: rows });
    }
  );
});

// ========== 支付相关 API ==========

// 获取支付二维码
app.get('/api/pay', (req, res) => {
  const { orderId, method } = req.query;
  // 这里集成真实的支付接口
  // 返回支付二维码URL或跳转链接
  res.json({ 
    success: true, 
    message: '请使用真实支付接口',
    orderId,
    method
  });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}/api`);
});

module.exports = app;
