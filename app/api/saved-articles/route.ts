import { getServerSession } from 'next-auth/next';
import { NextResponse } from 'next/server';
import { Session } from 'next-auth';
import { authOptions } from '@/lib/auth';
import db from '@/lib/db';

export async function GET(request: Request) {
  try {
    const session = await getServerSession(authOptions as any) as Session | null;

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const savedArticles = db
      .prepare('SELECT article_slug FROM saved_articles WHERE user_id = ?')
      .all(Number(session.user.id));

    return NextResponse.json({
      articles: savedArticles.map((row: any) => row.article_slug),
    });
  } catch (error) {
    console.error('Error fetching saved articles:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const session = await getServerSession(authOptions as any) as Session | null;

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { articleSlug } = await request.json();

    if (!articleSlug) {
      return NextResponse.json(
        { error: 'Article slug is required' },
        { status: 400 }
      );
    }

    db.prepare(
      'INSERT OR IGNORE INTO saved_articles (user_id, article_slug) VALUES (?, ?)'
    ).run(Number(session.user.id), articleSlug);

    return NextResponse.json({ message: 'Article saved' });
  } catch (error) {
    console.error('Error saving article:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await getServerSession(authOptions as any) as Session | null;

    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const articleSlug = searchParams.get('articleSlug');

    if (!articleSlug) {
      return NextResponse.json(
        { error: 'Article slug is required' },
        { status: 400 }
      );
    }

    db.prepare(
      'DELETE FROM saved_articles WHERE user_id = ? AND article_slug = ?'
    ).run(Number(session.user.id), articleSlug);

    return NextResponse.json({ message: 'Article removed from saved' });
  } catch (error) {
    console.error('Error removing saved article:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
