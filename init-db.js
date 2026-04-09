const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const { v4: uuidv4 } = require('uuid');
const path = require('path');
const fs = require('fs');

// 确保数据目录存在
const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// 数据库初始化
const db = new sqlite3.Database(path.join(__dirname, 'data/database.sqlite'));

db.serialize(() => {
  console.log('Initializing database...');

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

  console.log('Tables created successfully');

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
      console.log('Default banners created');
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
      console.log('Default categories created');
    }
  });

  // 插入示例案例数据
  db.get("SELECT COUNT(*) as count FROM cases", (err, row) => {
    if (row && row.count === 0) {
      const sampleCases = [
        {
          title: '某品牌服装电商视频',
          description: '为某知名服装品牌制作的电商展示视频，突出产品质感和穿搭效果',
          category: '服装',
          clientName: '某服装品牌',
          coverImage: '/images/case1.jpg'
        },
        {
          title: '美妆产品推广视频',
          description: '美妆产品使用教程和推广视频，展示产品效果和使用方法',
          category: '美妆',
          clientName: '某美妆品牌',
          coverImage: '/images/case2.jpg'
        },
        {
          title: '食品电商广告片',
          description: '食品类产品电商广告视频，突出食材新鲜和美味诱人',
          category: '食品',
          clientName: '某食品品牌',
          coverImage: '/images/case3.jpg'
        }
      ];
      sampleCases.forEach((caseItem) => {
        db.run(`INSERT INTO cases (id, title, description, category, clientName, coverImage, views) 
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [uuidv4(), caseItem.title, caseItem.description, caseItem.category, caseItem.clientName, caseItem.coverImage, Math.floor(Math.random() * 1000)]);
      });
      console.log('Sample cases created');
    }
  });

  console.log('Database initialization completed!');
});

// 关闭数据库连接
db.close((err) => {
  if (err) {
    console.error('Error closing database:', err);
    process.exit(1);
  }
  console.log('Database connection closed');
  process.exit(0);
});