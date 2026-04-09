import Database from 'better-sqlite3';
import path from 'path';
import Link from 'next/link';

const dbPath = path.join(process.cwd(), 'data', 'database.sqlite');

interface Article {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  category: string;
  publish_date: string;
  views: number;
}

export default function ArticlesPage() {
  let articles: Article[] = [];
  
  try {
    const db = new Database(dbPath);
    articles = db.prepare(`
      SELECT id, title, slug, excerpt, category, publish_date, views
      FROM articles 
      WHERE status = 'published'
      ORDER BY publish_date DESC
    `).all() as Article[];
    db.close();
  } catch (error) {
    console.error('获取文章失败:', error);
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 text-white py-16">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-4">电商资讯</h1>
          <p className="text-xl text-gray-300">
            KOC营销、短视频带货、拍摄技巧等干货分享
          </p>
        </div>
      </div>

      {/* Articles Grid */}
      <div className="container mx-auto px-4 py-12">
        {articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">暂无文章，敬请期待...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <Link 
                key={article.id} 
                href={`/articles/${article.slug}`}
                className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                      {article.category}
                    </span>
                    <span className="text-gray-400 text-sm">{article.publish_date}</span>
                  </div>
                  
                  <h2 className="text-xl font-bold mb-3 line-clamp-2">
                    {article.title}
                  </h2>
                  
                  <p className="text-gray-600 line-clamp-3 mb-4">
                    {article.excerpt || '暂无摘要'}
                  </p>
                  
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <span>阅读更多 →</span>
                    <span>{article.views} 次阅读</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
