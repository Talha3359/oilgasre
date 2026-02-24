import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import db from '@/lib/db';

export async function GET(_req: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const totalUsers = (db.prepare('SELECT COUNT(*) as count FROM users').get() as any).count;
    const newUsersToday = (db.prepare(
      `SELECT COUNT(*) as count FROM users WHERE date(created_at) = date('now')`
    ).get() as any).count;
    const newUsersThisWeek = (db.prepare(
      `SELECT COUNT(*) as count FROM users WHERE created_at >= datetime('now', '-7 days')`
    ).get() as any).count;
    const newUsersThisMonth = (db.prepare(
      `SELECT COUNT(*) as count FROM users WHERE created_at >= datetime('now', '-30 days')`
    ).get() as any).count;

    const subscriptionStats = db.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        SUM(CASE WHEN status = 'active' THEN plan_price ELSE 0 END) as monthly_revenue,
        COUNT(DISTINCT CASE WHEN plan_name = 'pro' AND status = 'active' THEN user_id END) as pro_users,
        COUNT(DISTINCT CASE WHEN plan_name = 'enterprise' AND status = 'active' THEN user_id END) as enterprise_users
      FROM subscriptions
    `).get() as any;

    // Recent user signups (last 7 days grouped by day)
    const recentSignups = db.prepare(`
      SELECT
        date(created_at) as date,
        COUNT(*) as count
      FROM users
      WHERE created_at >= datetime('now', '-7 days')
      GROUP BY date(created_at)
      ORDER BY date ASC
    `).all();

    // Plan distribution
    const planDistribution = db.prepare(`
      SELECT
        plan_name,
        COUNT(*) as count
      FROM subscriptions
      WHERE status = 'active'
      GROUP BY plan_name
    `).all();

    return NextResponse.json({
      users: {
        total: totalUsers,
        new_today: newUsersToday,
        new_this_week: newUsersThisWeek,
        new_this_month: newUsersThisMonth,
      },
      subscriptions: subscriptionStats,
      charts: {
        recentSignups,
        planDistribution,
      },
    });
  } catch (error) {
    console.error('Admin stats error:', error);
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
