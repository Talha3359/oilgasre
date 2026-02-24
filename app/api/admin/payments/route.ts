import { NextRequest, NextResponse } from 'next/server';
import { isAdminAuthenticated } from '@/lib/admin-auth';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  const isAdmin = await isAdminAuthenticated();
  if (!isAdmin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const page = parseInt(searchParams.get('page') || '1', 10);
    const limit = parseInt(searchParams.get('limit') || '20', 10);
    const statusFilter = searchParams.get('status') || '';
    const offset = (page - 1) * limit;

    let query = `
      SELECT
        s.id,
        s.stripe_customer_id,
        s.stripe_subscription_id,
        s.stripe_session_id,
        s.plan_name,
        s.plan_price,
        s.status,
        s.currency,
        s.billing_period,
        s.current_period_start,
        s.current_period_end,
        s.created_at,
        u.email AS user_email,
        u.name AS user_name
      FROM subscriptions s
      LEFT JOIN users u ON u.id = s.user_id
    `;

    const params: any[] = [];
    if (statusFilter) {
      query += ` WHERE s.status = ?`;
      params.push(statusFilter);
    }

    query += ` ORDER BY s.created_at DESC LIMIT ? OFFSET ?`;
    params.push(limit, offset);

    const payments = db.prepare(query).all(...params);

    // Total count
    let countQuery = `SELECT COUNT(*) as total FROM subscriptions s`;
    const countParams: any[] = [];
    if (statusFilter) {
      countQuery += ` WHERE s.status = ?`;
      countParams.push(statusFilter);
    }
    const { total } = db.prepare(countQuery).get(...countParams) as { total: number };

    // Revenue stats
    const revenueStats = db.prepare(`
      SELECT
        SUM(CASE WHEN status = 'active' THEN plan_price ELSE 0 END) AS monthly_revenue,
        COUNT(CASE WHEN status = 'active' THEN 1 END) AS active_subscriptions,
        COUNT(CASE WHEN status = 'cancelled' THEN 1 END) AS cancelled_subscriptions,
        COUNT(*) AS total_payments
      FROM subscriptions
    `).get() as any;

    return NextResponse.json({
      payments,
      stats: revenueStats,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    console.error('Admin payments fetch error:', error);
    return NextResponse.json({ error: 'Failed to fetch payments' }, { status: 500 });
  }
}
