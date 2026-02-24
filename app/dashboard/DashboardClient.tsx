'use client';

import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { 
  LayoutDashboard, 
  Bookmark, 
  User, 
  Settings, 
  LogOut,
  TrendingUp,
  Zap,
  Activity
} from 'lucide-react';
import ArticleCard from '@/components/ArticleCard';
import MarketSnapshotCard from '@/components/MarketSnapshotCard';
import { Article, MarketSnapshot } from '@/types';

interface DashboardClientProps {
  user: any;
  savedArticles: Article[];
  marketSnapshots: MarketSnapshot[];
}

export default function DashboardClient({ user, savedArticles, marketSnapshots }: DashboardClientProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.name || user?.email}!
          </h1>
          <p className="text-gray-600">Your energy intelligence dashboard</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-green-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{user?.name || 'User'}</h3>
                  <p className="text-sm text-gray-600">Free Plan</p>
                </div>
              </div>

              <nav className="space-y-2">
                <Link
                  href="/dashboard"
                  className="flex items-center space-x-3 px-3 py-2 bg-blue-50 text-blue-600 rounded-lg font-medium"
                >
                  <LayoutDashboard className="w-5 h-5" />
                  <span>Dashboard</span>
                </Link>
                <Link
                  href="/dashboard/saved"
                  className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Bookmark className="w-5 h-5" />
                  <span>Saved Articles</span>
                </Link>
                <Link
                  href="/dashboard/profile"
                  className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <User className="w-5 h-5" />
                  <span>Profile</span>
                </Link>
                <Link
                  href="/dashboard/settings"
                  className="flex items-center space-x-3 px-3 py-2 text-gray-700 hover:bg-gray-50 rounded-lg"
                >
                  <Settings className="w-5 h-5" />
                  <span>Settings</span>
                </Link>
              </nav>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button
                  onClick={() => signOut({ callbackUrl: '/' })}
                  className="flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg w-full"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>

            {/* Upgrade CTA */}
            <div className="mt-6 bg-gradient-to-r from-blue-600 to-green-500 rounded-lg p-6 text-white">
              <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
              <p className="text-sm text-blue-100 mb-4">
                Get unlimited access to premium insights and real-time data
              </p>
              <Link
                href="/pricing"
                className="block w-full py-2 bg-white text-blue-600 rounded-lg font-semibold text-center hover:bg-gray-100 transition-colors"
              >
                View Plans
              </Link>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 text-sm">Saved Articles</h3>
                  <Bookmark className="w-5 h-5 text-blue-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">12</p>
                <p className="text-sm text-gray-600">+3 this week</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 text-sm">Reading Time</h3>
                  <Activity className="w-5 h-5 text-green-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">2.5h</p>
                <p className="text-sm text-gray-600">This month</p>
              </div>

              <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-gray-600 text-sm">Watchlist</h3>
                  <TrendingUp className="w-5 h-5 text-orange-600" />
                </div>
                <p className="text-3xl font-bold text-gray-900">8</p>
                <p className="text-sm text-gray-600">Energy sectors</p>
              </div>
            </div>

            {/* Market Snapshots */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Market Overview</h2>
                <Link href="/markets" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {marketSnapshots.slice(0, 4).map((snapshot, index) => (
                  <MarketSnapshotCard key={index} snapshot={snapshot} />
                ))}
              </div>
            </div>

            {/* Saved Articles */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-900">Recently Saved</h2>
                <Link href="/dashboard/saved" className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View All →
                </Link>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {savedArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
            </div>

            {/* Energy Watchlist */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Your Energy Watchlist</h2>
              <div className="space-y-3">
                {[
                  { name: 'Solar Capacity Growth', value: '+18% YoY', trend: 'up' },
                  { name: 'EV Market Share', value: '25.3%', trend: 'up' },
                  { name: 'Natural Gas Prices', value: '$3.12', trend: 'down' },
                  { name: 'Green Hydrogen Investment', value: '€50B', trend: 'up' },
                ].map((item) => (
                  <div key={item.name} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <span className="text-gray-900 font-medium">{item.name}</span>
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-900 font-semibold">{item.value}</span>
                      {item.trend === 'up' ? (
                        <TrendingUp className="w-4 h-4 text-green-600" />
                      ) : (
                        <Activity className="w-4 h-4 text-red-600" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
