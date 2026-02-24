'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  Users,
  Search,
  ChevronLeft,
  ChevronRight,
  Trash2,
  Loader2,
  RefreshCw,
  UserCheck,
  BookMarked,
  Calendar,
  AlertTriangle,
  X,
} from 'lucide-react';

type User = {
  id: number;
  email: string;
  name: string | null;
  created_at: string;
  updated_at: string;
  saved_articles_count: number;
  plan_name: string | null;
  subscription_status: string | null;
  plan_price: number | null;
};

type Pagination = {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

function StatusBadge({ plan }: { plan: string | null }) {
  if (!plan || plan === 'free')
    return <span className="px-2 py-0.5 text-xs bg-slate-700 text-slate-300 rounded-full">Free</span>;
  if (plan === 'pro')
    return <span className="px-2 py-0.5 text-xs bg-blue-500/20 text-blue-400 rounded-full">Pro</span>;
  return <span className="px-2 py-0.5 text-xs bg-amber-500/20 text-amber-400 rounded-full capitalize">{plan}</span>;
}

function DeleteModal({
  user,
  onConfirm,
  onCancel,
  loading,
}: {
  user: User;
  onConfirm: () => void;
  onCancel: () => void;
  loading: boolean;
}) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-slate-900 border border-white/20 rounded-2xl p-6 max-w-sm w-full shadow-2xl">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-red-500/20 rounded-lg">
            <AlertTriangle className="h-5 w-5 text-red-400" />
          </div>
          <h3 className="text-white font-semibold">Delete User</h3>
        </div>
        <p className="text-slate-400 text-sm mb-2">Are you sure you want to permanently delete:</p>
        <p className="text-white font-medium text-sm mb-1">{user.name || 'No name'}</p>
        <p className="text-slate-400 text-xs mb-6">{user.email}</p>
        <p className="text-red-400 text-xs mb-6 bg-red-500/10 rounded-lg px-3 py-2">
          This action is irreversible. All user data including saved articles will be removed.
        </p>
        <div className="flex gap-3">
          <button onClick={onCancel} className="flex-1 py-2 px-4 bg-white/10 text-white rounded-lg text-sm hover:bg-white/20 transition-colors">
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={loading}
            className="flex-1 py-2 px-4 bg-red-600 text-white rounded-lg text-sm hover:bg-red-500 transition-colors disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="h-3 w-3 animate-spin" /> : <Trash2 className="h-3 w-3" />}
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default function AdminUsersPage() {
  const [users, setUsers] = useState<User[]>([]);
  const [pagination, setPagination] = useState<Pagination>({ page: 1, limit: 20, total: 0, totalPages: 1 });
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [deleteTarget, setDeleteTarget] = useState<User | null>(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchUsers = useCallback(async (page = 1, searchTerm = search) => {
    setLoading(true);
    setError('');
    try {
      const params = new URLSearchParams({ page: String(page), limit: '20', search: searchTerm });
      const res = await fetch(`/api/admin/users?${params}`);
      if (!res.ok) throw new Error('Failed to fetch users');
      const data = await res.json();
      setUsers(data.users);
      setPagination(data.pagination);
    } catch (e: any) {
      setError(e.message || 'Failed to load users');
    } finally {
      setLoading(false);
    }
  }, [search]);

  useEffect(() => { fetchUsers(1, ''); }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearch(searchInput);
    fetchUsers(1, searchInput);
  };

  const clearSearch = () => {
    setSearchInput('');
    setSearch('');
    fetchUsers(1, '');
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleteLoading(true);
    try {
      const res = await fetch(`/api/admin/users?id=${deleteTarget.id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Delete failed');
      setDeleteTarget(null);
      fetchUsers(pagination.page, search);
    } catch {
      setError('Failed to delete user');
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white flex items-center gap-2">
            <Users className="h-6 w-6 text-blue-400" /> User Accounts
          </h1>
          <p className="text-slate-400 text-sm mt-1">{pagination.total} registered user{pagination.total !== 1 ? 's' : ''}</p>
        </div>
        <button onClick={() => fetchUsers(pagination.page, search)} className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-all" title="Refresh">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      <form onSubmit={handleSearch} className="flex gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search by name or email…"
            className="w-full pl-10 pr-10 py-2.5 bg-slate-900 border border-white/10 rounded-lg text-white placeholder-slate-500 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-colors"
          />
          {searchInput && (
            <button type="button" onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white">
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
        <button type="submit" className="px-4 py-2.5 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-500 transition-colors">Search</button>
      </form>

      {error && <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-sm">{error}</div>}

      <div className="bg-slate-900 border border-white/10 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/10 bg-white/5">
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">User</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3">Plan</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 hidden md:table-cell">Saved Articles</th>
                <th className="text-left text-xs font-semibold text-slate-400 uppercase tracking-wider px-4 py-3 hidden lg:table-cell">Joined</th>
                <th className="text-right text-xs font-semibold text-slate-400 uppercase tracking-wider px-5 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {loading ? (
                <tr><td colSpan={5} className="text-center py-12 text-slate-400"><Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />Loading users…</td></tr>
              ) : users.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-slate-500">
                    <Users className="h-8 w-8 mx-auto mb-2 opacity-40" />
                    No users found
                    {search && <button onClick={clearSearch} className="block mx-auto mt-2 text-xs text-blue-400 hover:text-blue-300">Clear search</button>}
                  </td>
                </tr>
              ) : (
                users.map((user) => (
                  <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-green-500 flex items-center justify-center text-white text-xs font-bold shrink-0">
                          {(user.name || user.email).charAt(0).toUpperCase()}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm text-white font-medium truncate">{user.name || <span className="text-slate-500">No name</span>}</p>
                          <p className="text-xs text-slate-400 truncate">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4"><StatusBadge plan={user.plan_name} /></td>
                    <td className="px-4 py-4 hidden md:table-cell">
                      <div className="flex items-center gap-1 text-sm text-slate-300">
                        <BookMarked className="h-3.5 w-3.5 text-slate-500" />{user.saved_articles_count}
                      </div>
                    </td>
                    <td className="px-4 py-4 hidden lg:table-cell">
                      <div className="flex items-center gap-1 text-xs text-slate-400">
                        <Calendar className="h-3 w-3" />{new Date(user.created_at).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="px-5 py-4 text-right">
                      <button onClick={() => setDeleteTarget(user)} className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all opacity-0 group-hover:opacity-100" title="Delete user">
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))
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
              <button onClick={() => fetchUsers(pagination.page - 1, search)} disabled={pagination.page <= 1 || loading} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-40 hover:bg-white/10 rounded-lg transition-all">
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="text-xs text-slate-400">{pagination.page} / {pagination.totalPages}</span>
              <button onClick={() => fetchUsers(pagination.page + 1, search)} disabled={pagination.page >= pagination.totalPages || loading} className="p-1.5 text-slate-400 hover:text-white disabled:opacity-40 hover:bg-white/10 rounded-lg transition-all">
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-slate-900 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-white">{pagination.total}</p>
          <p className="text-xs text-slate-400 mt-1">Total Users</p>
        </div>
        <div className="bg-slate-900 border border-white/10 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-white">{users.filter((u) => u.plan_name && u.plan_name !== 'free').length}</p>
          <p className="text-xs text-slate-400 mt-1">Paid (on page)</p>
        </div>
        <div className="bg-slate-900 border border-white/10 rounded-xl p-4 text-center">
          <UserCheck className="h-5 w-5 text-green-400 mx-auto mb-1" />
          <p className="text-xs text-slate-400">Verified Accounts</p>
        </div>
      </div>

      {deleteTarget && (
        <DeleteModal user={deleteTarget} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} loading={deleteLoading} />
      )}
    </div>
  );
}
