import Database from 'better-sqlite3';
import path from 'path';
import { notFound } from 'next/navigation';
import Link from 'next/link';

const dbPath = path.join(process.cwd(), 'data', 'database.sqlite');

interface Article {
  id: number;
  title: string;
  slug: string;
  content: string;
  category: string;
  tags: string;
  author: string;
  publish_date: string;
  views: number;
}

// 生成静态参数
export async function generateStaticParams() {
  try {
    const db = new Database(dbPath);
    const articles = db.prepare(`
      SELECT slug FROM articles WHERE status = 'published'
    `).all() as { slug: string }[];
    db.close();
    
    return articles.map((article) => ({
      slug: article.slug,
    }));
  } catch (error) {
    return [];
  }
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  let article: Article | null = null;
  
  try {
    const db = new Database(dbPath);
    
    // 增加浏览量
    db.prepare(`
      UPDATE articles SET views = views + 1 WHERE slug = ?
    `).run(params.slug);
    
    // 获取文章
    article = db.prepare(`
      SELECT * FROM articles WHERE slug = ? AND status = 'published'
    `).get(params.slug) as Article | null;
    
    db.close();
  } catch (error) {
    console.error('获取文章失败:', error);
  }

  if (!article) {
    notFound();
  }

  // 简单的 Markdown 渲染（实际项目中可以使用 marked 等库）
  const renderContent = (content: string) => {
    return content
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-6">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-bold mb-4 mt-8">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-bold mb-3 mt-6">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/- (.*$)/gim, '<li class="ml-6 mb-2">$1</li>')
      .replace(/\n/g, '<br/>');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">首页</Link>
            <span>/</span>
            <Link href="/articles" className="hover:text-blue-600">文章</Link>
            <span>/</span>
            <span className="text-gray-900">{article.title}</span>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <header className="mb-12">
            <div className="flex items-center gap-4 mb-6">
              <span className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full">
                {article.category}
              </span>
              <span className="text-gray-500">{article.publish_date}</span>
              <span className="text-gray-500">{article.views} 次阅读</span>
            </div>
            
            <h1 className="text-4xl font-bold mb-6">{article.title}</h1>
            
            <div className="flex items-center gap-4 text-gray-600">
              <span>作者：{article.author}</span>
              {article.tags && (
                <div className="flex gap-2">
                  {article.tags.split(',').map((tag, index) => (
                    <span key={index} className="bg-gray-100 px-3 py-1 rounded-full text-sm">
                      {tag.trim()}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </header>

          {/* Content */}
          <div 
            className="prose prose-lg max-w-none bg-white rounded-xl p-8 shadow-lg"
            dangerouslySetInnerHTML={{ __html: renderContent(article.content) }}
          />

          {/* Footer */}
          <footer className="mt-12 pt-8 border-t">
            <div className="flex justify-between items-center">
              <Link 
                href="/articles"
                className="text-blue-600 hover:text-blue-800"
              >
                ← 返回文章列表
              </Link>
              
              <div className="flex gap-4">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
                  分享文章
                </button>
              </div>
            </div>
          </footer>
        </div>
      </article>
    </div>
  );
}
