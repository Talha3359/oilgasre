'use client';

import { useEffect, useState, useCallback, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CreditCard,
  ChevronLeft,
  ChevronRight,
  Loader2,
  RefreshCw,
  DollarSign,
  TrendingUp,
  X,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
  Calendar,
} from 'lucide-react';

type Payment = {
  id: number;
  stripe_customer_id: string | null;
  stripe_subscription_id: string | null;
  stripe_session_id: string | null;
  plan_name: string;
  plan_price: number;
  status: string;
  currency: string;
  billing_period: string;
  current_period_start: string | null;
  current_period_end: string | null;
  created_at: string;
  user_email: string | null;
  user_name: string | null;
};

type Stats = {
  monthly_revenue: number;
  active_subscriptions: number;
  cancelled_subscriptions: number;
  total_payments: number;
};

type Pagination = { page: number; limit: number; total: number; totalPages: number };

function StatusBadge({ status }: { status: string }) {
  if (status === 'active')
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-green-500/20 text-green-400 rounded-full"><CheckCircle className="h-3 w-3" /> Active</span>;
  if (status === 'cancelled')
    return <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-red-500/20 text-red-400 rounded-full"><XCircle className="h-3 w-3" /> Cancelled</span>;
  return <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-400 rounded-full"><Clock className="h-3 w-3" /> {status}</span>;
}

function PlanBadge({ plan }: { plan: string }) {
  if (plan === 'pro') return <span className="px-2 py-0.5 text-xs bg-blue-500/20 text-blue-400 rounded-full">Pro</span>;
  if (plan === 'enterprise') return <span className="px-2 py-0.5 text-xs bg-amber-500/20 text-amber-400 rounded-full">Enterprise</span>;
  return <span className="px-2 py-0.5 text-xs bg-slate-700 text-slate-300 rounded-full capitalize">{plan}</span>;
}

const STATUS_FILTERS = [
  { value: '', label: 'All' },
  { value: 'active', label: 'Active' },
  { value: 'cancelled', label: 'Cancelled' },
  { value: 'past_due', label: 'Past Due' },
];

function AdminPaymentsContent() {
  const searchParams = useSearchParams();
  const initialStatus = searchParams.get('status') || '';

  const [payments, setPayments] = useState<Payment[]>([]);
  const [stats, setStats] = useState<Stats | null>(null);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [statusFilter, setStatusFilter] = useState(initialStatus);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedRow, setExpandedRow] = useState<number | null>(null);

  const fetchPayments = useCallback(async (page = 1, status = statusFilter) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20', status });
      const res = await fetch(`/api/admin/payments?${params}`);
      if (!res.ok) throw new Error('Failed to fetch payments');
      const data = await res.json();
      setPayments(data.payments);
      setStats(data.stats);
      setPagination(data.pagination);
    } catch (e: any) {
      setError(e.message || 'Failed to load payments');
    } finally {
      setLoading(false);
    }
  }, [statusFilter]);

  useEffect(() => { fetchPayments(1, initialStatus); }, []);

  const handleStatusFilter = (status: string) => {
    setStatusFilter(status);
    fetchPayments(1, status);
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <CreditCard className="h-6 w-6 text-green-400" /> Payment Records
          </h1>
          <p className="text-slate-400 text-sm mt-1">{pagination.total} subscription record{pagination.total !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => fetchPayments(pagination.page, statusFilter)} className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all" title="Refresh">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {stats && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-900 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><DollarSign className="h-4 w-4 text-green-400" /><span className="text-xs text-slate-400">MRR</span></div>
            <p className="text-xl font-bold text-white">${(stats.monthly_revenue ?? 0).toLocaleString('en-US', { minimumFractionDigits: 2 })}</p>
          </div>
          <div className="bg-slate-900 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><CheckCircle className="h-4 w-4 text-blue-400" /><span className="text-xs text-slate-400">Active</span></div>
            <p className="text-xl font-bold text-white">{stats.active_subscriptions ?? 0}</p>
          </div>
          <div className="bg-slate-900 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><XCircle className="h-4 w-4 text-red-400" /><span className="text-xs text-slate-400">Cancelled</span></div>
            <p className="text-xl font-bold text-white">{stats.cancelled_subscriptions ?? 0}</p>
          </div>
          <div className="bg-slate-900 border border-white/10 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2"><TrendingUp className="h-4 w-4 text-purple-400" /><span className="text-xs text-slate-400">Total</span></div>
            <p className="text-xl font-bold text-white">{stats.total_payments ?? 0}</p>
          </div>
        </div>
      )}

      <div className="flex items-center gap-2">
        <Filter className="h-4 w-4 text-slate-400 shrink-0" />
        <div className="flex gap-2 flex-wrap">
          {STATUS_FILTERS.map((f) => (
            <button key={f.value} onClick={() => handleStatusFilter(f.value)}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors ${statusFilter === f.value ? 'bg-blue-600 text-white' : 'bg-white/5 text-slate-400 hover:bg-white/10 hover:text-white'}`}>
              {f.label}
            </button>
          ))}
        </div>
        {statusFilter && <button onClick={() => handleStatusFilter('')} className="p-1 text-slate-500 hover:text-white"><X className="h-3 w-3" /></button>}
      </div>

      {error && <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">{error}</div>}

      <div className="bg-slate-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Customer</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3">Plan</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3">Amount</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3">Status</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Date</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 hidden xl:table-cell">Stripe ID</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan={6} className="text-center py-12 text-slate-400"><Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />Loading payments…</td></tr>
              ) : payments.length === 0 ? (
                <tr>
                  <td colSpan={6} className="text-center py-12 text-slate-500">
                    <CreditCard className="h-8 w-8 mx-auto mb-2 opacity-40" />
                    No payment records found
                    {statusFilter && <button onClick={() => handleStatusFilter('')} className="block mx-auto mt-2 text-xs text-blue-400 hover:text-blue-300">Clear filter</button>}
                  </td>
                </tr>
              ) : (
                payments.flatMap((payment) => [
                  <tr key={payment.id} onClick={() => setExpandedRow(expandedRow === payment.id ? null : payment.id)} className="hover:bg-white/5 transition-colors cursor-pointer">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-600 to-blue-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {(payment.user_name || payment.user_email || '?').charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm text-white font-medium truncate">{payment.user_name || <span className="text-slate-500">No name</span>}</p>
                          <p className="text-xs text-slate-400 truncate">{payment.user_email ?? 'Anonymous / Direct'}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <PlanBadge plan={payment.plan_name} />
                      <p className="text-xs text-slate-500 mt-1 capitalize">{payment.billing_period}</p>
                    </td>
                    <td className="px-4 py-4">
                      <p className="text-sm font-semibold text-white">${payment.plan_price?.toFixed(2) ?? '0.00'}</p>
                      <p className="text-xs text-slate-500 uppercase">{payment.currency}</p>
                    </td>
                    <td className="px-4 py-4"><StatusBadge status={payment.status} /></td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-xs text-slate-400"><Calendar className="h-3 w-3" />{new Date(payment.created_at).toLocaleDateString()}</div>
                    </td>
                    <td className="px-4 py-4 hidden xl:table-cell">
                      <p className="text-xs text-slate-500 font-mono truncate max-w-[140px]">
                        {payment.stripe_subscription_id ?? payment.stripe_session_id ?? '—'}
                      </p>
                    </td>
                  </tr>,
                  expandedRow === payment.id ? (
                    <tr key={`${payment.id}-exp`} className="bg-white/5">
                      <td colSpan={6} className="px-5 py-4">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                          <div><p className="text-slate-500 mb-1">Stripe Customer ID</p><p className="text-slate-300 font-mono break-all">{payment.stripe_customer_id ?? '—'}</p></div>
                          <div><p className="text-slate-500 mb-1">Subscription ID</p><p className="text-slate-300 font-mono break-all">{payment.stripe_subscription_id ?? '—'}</p></div>
                          <div><p className="text-slate-500 mb-1">Session ID</p><p className="text-slate-300 font-mono break-all">{payment.stripe_session_id ?? '—'}</p></div>
                          <div>
                            <p className="text-slate-500 mb-1">Period</p>
                            <p className="text-slate-300">
                              {payment.current_period_start
                                ? `${new Date(payment.current_period_start).toLocaleDateString()} → ${payment.current_period_end ? new Date(payment.current_period_end).toLocaleDateString() : 'ongoing'}`
                                : '—'}
                            </p>
                          </div>
                        </div>
                      </td>
                    </tr>
                  ) : null,
                ]).filter(Boolean)
              )}
            </tbody>
          </table>
        </div>

        {pagination.totalPages > 1 && (
          <div className="flex items-center justify-between px-5 py-3 border-t border-white/10">
            <p className="text-xs text-slate-500">
              Showing {(pagination.page - 1) * pagination.limit + 1}–{Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total}
            </p>
            <div className="flex items-center gap-2">
              <button onClick={() => fetchPayments(pagination.page - 1, statusFilter)} disabled={pagination.page <= 1 || loading} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-40 hover:bg-white/10 rounded-lg transition-all">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs text-slate-400">{pagination.page} / {pagination.totalPages}</span>
              <button onClick={() => fetchPayments(pagination.page + 1, statusFilter)} disabled={pagination.page >= pagination.totalPages || loading} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-40 hover:bg-white/10 rounded-lg transition-all">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs text-slate-600 text-center">
        Click any row to expand Stripe IDs and subscription period details. Live data is populated via the Stripe webhook handler.
      </p>
    </div>
  );
}

export default function AdminPaymentsPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-gray-500">Loading payments...</div>}>
      <AdminPaymentsContent />
    </Suspense>
  );
}
