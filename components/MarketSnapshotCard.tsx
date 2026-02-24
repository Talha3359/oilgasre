'use client';

import { MarketSnapshot } from '@/types';
import { TrendingUp, TrendingDown, Activity, Sun, Zap, Leaf, Battery } from 'lucide-react';

const iconMap: Record<string, any> = {
  TrendingUp,
  TrendingDown,
  Activity,
  Sun,
  Zap,
  Leaf,
  Battery,
};

interface MarketSnapshotCardProps {
  snapshot: MarketSnapshot;
}

export default function MarketSnapshotCard({ snapshot }: MarketSnapshotCardProps) {
  const Icon = iconMap[snapshot.icon] || Activity;
  const isPositive = snapshot.trend === 'up';

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${isPositive ? 'bg-green-100' : 'bg-red-100'}`}>
          <Icon className={`w-6 h-6 ${isPositive ? 'text-green-600' : 'text-red-600'}`} />
        </div>
        <div className={`flex items-center space-x-1 text-sm font-semibold ${
          isPositive ? 'text-green-600' : 'text-red-600'
        }`}>
          {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
          <span>{snapshot.change}</span>
        </div>
      </div>
      <h3 className="text-gray-600 text-sm mb-1">{snapshot.name}</h3>
      <p className="text-2xl font-bold text-gray-900">{snapshot.value}</p>
    </div>
  );
}
