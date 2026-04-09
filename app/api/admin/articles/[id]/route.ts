import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'database.sqlite');

// 获取单篇文章
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const db = new Database(dbPath);
    const article = db.prepare(`
      SELECT * FROM articles WHERE id = ?
    `).get(params.id);
    db.close();
    
    if (!article) {
      return NextResponse.json({ error: '文章不存在' }, { status: 404 });
    }
    
    return NextResponse.json(article);
  } catch (error) {
    console.error('获取文章失败:', error);
    return NextResponse.json({ error: '获取文章失败' }, { status: 500 });
  }
}

// 更新文章
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const { title, slug, content, excerpt, category, tags, author, publish_date, status } = body;

    const db = new Database(dbPath);
    
    db.prepare(`
      UPDATE articles 
      SET title = ?, slug = ?, content = ?, excerpt = ?, category = ?, 
          tags = ?, author = ?, publish_date = ?, status = ?, updated_at = CURRENT_TIMESTAMP
      WHERE id = ?
    `).run(title, slug, content, excerpt, category, tags, author, publish_date, status, params.id);
    
    db.close();
    
    return NextResponse.json({ message: '文章更新成功' });
  } catch (error) {
    console.error('更新文章失败:', error);
    return NextResponse.json({ error: '更新文章失败' }, { status: 500 });
  }
}

// 删除文章
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const db = new Database(dbPath);
    db.prepare('DELETE FROM articles WHERE id = ?').run(params.id);
    db.close();
    
    return NextResponse.json({ message: '文章删除成功' });
  } catch (error) {
    console.error('删除文章失败:', error);
    return NextResponse.json({ error: '删除文章失败' }, { status: 500 });
  }
}
