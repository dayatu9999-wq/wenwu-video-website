import { NextResponse } from 'next/server';
import Database from 'better-sqlite3';
import path from 'path';

const dbPath = path.join(process.cwd(), 'data', 'database.sqlite');

// 获取所有文章
export async function GET() {
  try {
    const db = new Database(dbPath);
    const articles = db.prepare(`
      SELECT id, title, slug, category, author, publish_date, status, views
      FROM articles 
      ORDER BY publish_date DESC
    `).all();
    db.close();
    
    return NextResponse.json(articles);
  } catch (error) {
    console.error('获取文章失败:', error);
    return NextResponse.json({ error: '获取文章失败' }, { status: 500 });
  }
}

// 创建新文章
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, slug, content, excerpt, category, tags, author, publish_date, status } = body;

    const db = new Database(dbPath);
    
    const result = db.prepare(`
      INSERT INTO articles (title, slug, content, excerpt, category, tags, author, publish_date, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).run(title, slug, content, excerpt, category, tags, author, publish_date, status);
    
    db.close();
    
    return NextResponse.json({ id: result.lastInsertRowid, message: '文章创建成功' });
  } catch (error) {
    console.error('创建文章失败:', error);
    return NextResponse.json({ error: '创建文章失败' }, { status: 500 });
  }
}
