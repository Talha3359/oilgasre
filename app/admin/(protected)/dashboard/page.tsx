import Link from 'next/link';
import {
  Users,
  CreditCard,
  TrendingUp,
  DollarSign,
  UserCheck,
  UserX,
  Activity,
  ArrowRight,
  Calendar,
  BarChart3,
} from 'lucide-react';
import db from '@/lib/db';

function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  color,
  href,
}: {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: React.ElementType;
  color: string;
  href?: string;
}) {
  const content = (
    <div
      className={`bg-slate-900 border border-white/10 rounded-xl p-5 hover:border-white/20 transition-all ${
        href ? 'cursor-pointer group' : ''
      }`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-slate-400 text-sm mb-1">{title}</p>
          <p className="text-2xl font-bold text-white">{value}</p>
          {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-2.5 rounded-lg ${color}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
      {href && (
        <div className="mt-4 flex items-center text-xs text-slate-500 group-hover:text-blue-400 transition-colors">
          View details <ArrowRight className="h-3 w-3 ml-1" />
        </div>
      )}
    </div>
  );
  return href ? <Link href={href}>{content}</Link> : content;
}

export default async function AdminDashboardPage() {
  let stats = {
    totalUsers: 0,
    newToday: 0,
    newThisWeek: 0,
    newThisMonth: 0,
    totalSubscriptions: 0,
    activeSubscriptions: 0,
    cancelledSubscriptions: 0,
    monthlyRevenue: 0,
    proUsers: 0,
    enterpriseUsers: 0,
    recentUsers: [] as any[],
    recentPayments: [] as any[],
  };

  try {
    const totalUsers = (db.prepare('SELECT COUNT(*) as c FROM users').get() as any).c;
    const newToday = (db.prepare(
      `SELECT COUNT(*) as c FROM users WHERE date(created_at) = date('now')`
    ).get() as any).c;
    const newThisWeek = (db.prepare(
      `SELECT COUNT(*) as c FROM users WHERE created_at >= datetime('now', '-7 days')`
    ).get() as any).c;
    const newThisMonth = (db.prepare(
      `SELECT COUNT(*) as c FROM users WHERE created_at >= datetime('now', '-30 days')`
    ).get() as any).c;

    const subStats = db.prepare(`
      SELECT
        COUNT(*) as total,
        SUM(CASE WHEN status = 'active' THEN 1 ELSE 0 END) as active,
        SUM(CASE WHEN status = 'cancelled' THEN 1 ELSE 0 END) as cancelled,
        COALESCE(SUM(CASE WHEN status = 'active' THEN plan_price ELSE 0 END), 0) as revenue,
        COUNT(CASE WHEN plan_name = 'pro' AND status = 'active' THEN 1 END) as pro_users,
        COUNT(CASE WHEN plan_name = 'enterprise' AND status = 'active' THEN 1 END) as enterprise_users
      FROM subscriptions
    `).get() as any;

    const recentUsers = db.prepare(`
      SELECT id, email, name, created_at FROM users ORDER BY created_at DESC LIMIT 5
    `).all() as any[];

    const recentPayments = db.prepare(`
      SELECT s.id, s.plan_name, s.plan_price, s.status, s.created_at, u.email
      FROM subscriptions s
      LEFT JOIN users u ON u.id = s.user_id
      ORDER BY s.created_at DESC LIMIT 5
    `).all() as any[];

    stats = {
      totalUsers,
      newToday,
      newThisWeek,
      newThisMonth,
      totalSubscriptions: subStats?.total ?? 0,
      activeSubscriptions: subStats?.active ?? 0,
      cancelledSubscriptions: subStats?.cancelled ?? 0,
      monthlyRevenue: subStats?.revenue ?? 0,
      proUsers: subStats?.pro_users ?? 0,
      enterpriseUsers: subStats?.enterprise_users ?? 0,
      recentUsers,
      recentPayments,
    };
  } catch (e) {
    console.warn('Dashboard stats error:', e);
  }

  const now = new Date();
  const greeting =
    now.getHours() < 12 ? 'Good morning' : now.getHours() < 18 ? 'Good afternoon' : 'Good evening';

  return (
    <div className="p-6 space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white">{greeting}, Admin 👋</h1>
        <p className="text-slate-400 text-sm mt-1">
          {now.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}{' '}
          · Here&apos;s what&apos;s happening on OilGasRE
        </p>
      </div>

      {/* Key Metrics */}
      <div>
        <h2 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-4">Overview</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard
            title="Total Users"
            value={stats.totalUsers.toLocaleString()}
            subtitle={`+${stats.newThisMonth} this month`}
            icon={Users}
            color="bg-blue-600"
            href="/admin/users"
          />
          <StatCard
            title="New Today"
            value={stats.newToday}
            subtitle={`+${stats.newThisWeek} this week`}
            icon={Activity}
            color="bg-green-600"
          />
          <StatCard
            title="Active Subscriptions"
            value={stats.activeSubscriptions}
            subtitle={`${stats.totalSubscriptions} total`}
            icon={UserCheck}
            color="bg-purple-600"
            href="/admin/payments"
          />
          <StatCard
            title="Monthly Revenue"
            value={`$${stats.monthlyRevenue.toLocaleString('en-US', { minimumFractionDigits: 2 })}`}
            subtitle="From active plans"
            icon={DollarSign}
            color="bg-amber-600"
            href="/admin/payments"
          />
        </div>
      </div>

      {/* Plan breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-slate-700 rounded-lg">
              <BarChart3 className="h-4 w-4 text-slate-300" />
            </div>
            <span className="text-slate-300 text-sm font-medium">Free Plan</span>
          </div>
          <p className="text-2xl font-bold text-white">
            {Math.max(0, stats.totalUsers - stats.proUsers - stats.enterpriseUsers)}
          </p>
          <p className="text-xs text-slate-500 mt-1">Free tier users</p>
        </div>
        <div className="bg-slate-900 border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blue-600/30 rounded-lg">
              <TrendingUp className="h-4 w-4 text-blue-400" />
            </div>
            <span className="text-blue-300 text-sm font-medium">Pro Plan</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.proUsers}</p>
          <p className="text-xs text-slate-500 mt-1">Active Pro subscribers</p>
        </div>
        <div className="bg-slate-900 border border-white/10 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-amber-600/30 rounded-lg">
              <CreditCard className="h-4 w-4 text-amber-400" />
            </div>
            <span className="text-amber-300 text-sm font-medium">Enterprise Plan</span>
          </div>
          <p className="text-2xl font-bold text-white">{stats.enterpriseUsers}</p>
          <p className="text-xs text-slate-500 mt-1">Active Enterprise subscribers</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Recent Users */}
        <div className="bg-slate-900 border border-white/10 rounded-xl">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-blue-400" />
              <h3 className="text-sm font-semibold text-white">Recent Sign-ups</h3>
            </div>
            <Link href="/admin/users" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {stats.recentUsers.length === 0 ? (
              <div className="p-5 text-center text-slate-500 text-sm">No users yet</div>
            ) : (
              stats.recentUsers.map((user: any) => (
                <div key={user.id} className="flex items-center gap-3 p-4 hover:bg-white/5 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-green-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                    {(user.name || user.email).charAt(0).toUpperCase()}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white truncate">{user.name || 'No name'}</p>
                    <p className="text-xs text-slate-400 truncate">{user.email}</p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-slate-500 shrink-0">
                    <Calendar className="h-3 w-3" />
                    {new Date(user.created_at).toLocaleDateString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Payments */}
        <div className="bg-slate-900 border border-white/10 rounded-xl">
          <div className="flex items-center justify-between p-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <CreditCard className="h-4 w-4 text-green-400" />
              <h3 className="text-sm font-semibold text-white">Recent Payments</h3>
            </div>
            <Link href="/admin/payments" className="text-xs text-blue-400 hover:text-blue-300 flex items-center gap-1">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="divide-y divide-white/5">
            {stats.recentPayments.length === 0 ? (
              <div className="p-5 text-center text-slate-500 text-sm">No payments yet</div>
            ) : (
              stats.recentPayments.map((payment: any) => (
                <div key={payment.id} className="flex items-center gap-3 p-4 hover:bg-white/5 transition-colors">
                  <div className={`p-2 rounded-lg shrink-0 ${payment.status === 'active' ? 'bg-green-500/20' : payment.status === 'cancelled' ? 'bg-red-500/20' : 'bg-yellow-500/20'}`}>
                    <CreditCard className={`h-4 w-4 ${payment.status === 'active' ? 'text-green-400' : payment.status === 'cancelled' ? 'text-red-400' : 'text-yellow-400'}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-white capitalize">{payment.plan_name} Plan</p>
                    <p className="text-xs text-slate-400 truncate">{payment.email ?? 'Anonymous'}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-sm font-semibold text-white">${payment.plan_price?.toFixed(2) ?? '0.00'}</p>
                    <span className={`text-xs px-1.5 py-0.5 rounded capitalize ${payment.status === 'active' ? 'bg-green-500/20 text-green-400' : payment.status === 'cancelled' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'}`}>
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {stats.cancelledSubscriptions > 0 && (
        <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 flex items-center gap-3">
          <UserX className="h-5 w-5 text-red-400 shrink-0" />
          <div>
            <p className="text-sm text-red-300 font-medium">
              {stats.cancelledSubscriptions} cancelled subscription{stats.cancelledSubscriptions > 1 ? 's' : ''}
            </p>
            <p className="text-xs text-red-400/70">Review churn in the Payments section</p>
          </div>
          <Link href="/admin/payments?status=cancelled" className="ml-auto text-xs text-red-400 hover:text-red-300 flex items-center gap-1 shrink-0">
            Review <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      )}
    </div>
  );
}
