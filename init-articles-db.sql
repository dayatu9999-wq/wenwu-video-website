-- 文章数据库初始化脚本
-- 在服务器上执行

CREATE TABLE IF NOT EXISTS articles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    slug TEXT UNIQUE NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    category TEXT,
    tags TEXT,
    author TEXT DEFAULT '视频案例网',
    publish_date DATE NOT NULL,
    status TEXT DEFAULT 'published',
    views INTEGER DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- 插入示例文章
INSERT OR IGNORE INTO articles (title, slug, content, excerpt, category, tags, publish_date) VALUES
('什么是KOC？为什么2025年品牌都在抢KOC达人？', 'what-is-koc', 
'# 什么是KOC？

KOC（Key Opinion Consumer）是关键意见消费者，与KOL不同，他们是真实的产品使用者...

## KOC的核心优势

1. **真实体验** - 基于真实使用感受
2. **强互动性** - 与粉丝关系像朋友
3. **精准种草** - 垂直领域直达目标用户
4. **高性价比** - 成本低但转化率高

## 为什么品牌都在抢KOC？

- 消费者更相信真实用户推荐
- 私域流量价值凸显
- 短视频平台崛起
- ROI是KOL的3-5倍', 
'KOC是关键意见消费者，通过真实体验分享影响消费者决策，ROI是KOL的3-5倍', 
'KOC营销', 'KOC,达人营销,短视频带货', '2021-03-15');

INSERT OR IGNORE INTO articles (title, slug, content, excerpt, category, tags, publish_date) VALUES
('短视频带货入门：零基础也能做的电商新模式', 'short-video-beginner',
'# 短视频带货入门

## 什么是短视频带货？
通过拍摄短视频推销商品，实现销售转化的电商模式。

## 三大优势
1. 门槛低，人人可做
2. 流量大，曝光高
3. 转化率高

## 零基础开始步骤
1. 选择平台（抖音/快手/小红书）
2. 确定领域
3. 学习拍摄
4. 选品上架
5. 持续输出',
'短视频带货是通过拍摄短视频推销商品的电商模式，门槛低、流量大、转化率高',
'短视频带货', '短视频,电商,入门教程', '2022-07-22');

INSERT OR IGNORE INTO articles (title, slug, content, excerpt, category, tags, publish_date) VALUES
('KOC vs KOL：中小企业为什么更适合做KOC营销？', 'koc-vs-kol',
'# KOC vs KOL

## 对比
- KOL：粉丝百万，费用高，转化率1-3%
- KOC：粉丝几千到几万，费用低，转化率5-15%

## 中小企业选KOC的理由
1. 预算有限
2. 需要真实口碑
3. 精准触达用户
4. 测试市场反应
5. 长期合作关系',
'中小企业更适合KOC营销，因为KOC成本低、转化率高、更精准',
'KOC营销', 'KOC,KOL,中小企业', '2021-08-10');

-- 创建索引
CREATE INDEX IF NOT EXISTS idx_articles_date ON articles(publish_date);
CREATE INDEX IF NOT EXISTS idx_articles_category ON articles(category);
CREATE INDEX IF NOT EXISTS idx_articles_status ON articles(status);
