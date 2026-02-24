'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Users,
  CreditCard,
  LogOut,
  Menu,
  X,
  Shield,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  {
    href: '/admin/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    description: 'Overview & stats',
  },
  {
    href: '/admin/users',
    label: 'User Accounts',
    icon: Users,
    description: 'Manage users',
  },
  {
    href: '/admin/payments',
    label: 'Payment Records',
    icon: CreditCard,
    description: 'Subscriptions & billing',
  },
];

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/logout', { method: 'POST' });
      router.push('/admin/login');
      router.refresh();
    } catch {
      setLoggingOut(false);
    }
  };

  const NavContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-5 border-b border-white/10">
        <Link href="/" className="flex items-center">
          <img src="/adminpanel.png" alt="OilGasRE Admin" className="h-10 w-auto object-contain" />
        </Link>
      </div>

      {/* Admin badge */}
      <div className="px-4 py-3 mx-4 mt-4 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center gap-2">
        <Shield className="h-4 w-4 text-blue-400 shrink-0" />
        <div>
          <p className="text-blue-300 text-xs font-semibold">Signed in as</p>
          <p className="text-white text-xs truncate">admin@oilgasre.com</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1">
        <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-3">
          Management
        </p>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className={cn(
                'flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all group',
                isActive
                  ? 'bg-gradient-to-r from-blue-600/30 to-green-600/20 text-white border border-blue-500/30'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              )}
            >
              <Icon
                className={cn(
                  'h-5 w-5 shrink-0 transition-colors',
                  isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'
                )}
              />
              <div className="flex-1">
                <span className="block">{item.label}</span>
                <span className="text-xs text-slate-500 font-normal">{item.description}</span>
              </div>
              {isActive && <ChevronRight className="h-3 w-3 text-blue-400" />}
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button
          onClick={handleLogout}
          disabled={loggingOut}
          className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-all group disabled:opacity-60"
        >
          <LogOut className="h-5 w-5 shrink-0 group-hover:text-red-400" />
          {loggingOut ? 'Signing out…' : 'Sign Out'}
        </button>
        <div className="mt-3 text-center">
          <Link
            href="/"
            className="text-xs text-slate-600 hover:text-slate-400 transition-colors"
          >
            ← Back to OilGasRE.com
          </Link>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-slate-900 border-r border-white/10">
        <NavContent />
      </aside>

      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-slate-900 border-b border-white/10 px-4 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center">
          <img src="/adminpanel.png" alt="OilGasRE Admin" className="h-8 w-auto object-contain" />
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 text-slate-300 hover:text-white"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40 flex">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative w-72 bg-slate-900 border-r border-white/10 h-full overflow-y-auto">
            <NavContent />
          </aside>
        </div>
      )}
    </>
  );
}
