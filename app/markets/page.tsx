import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import MarketSnapshotCard from '@/components/MarketSnapshotCard';
import { getArticlesByCategory } from '@/lib/data';
import { marketSnapshots } from '@/lib/mock-data';
import { TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Energy Markets - OilGasRE',
  description: 'Energy commodity prices, trading, and market analysis. Track oil, gas, and renewable energy market trends and forecasts.',
};

export default function MarketsPage() {
  const articles = getArticlesByCategory('Markets');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-orange-600 to-amber-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <TrendingUp className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Energy Markets</h1>
          </div>
          <p className="text-xl text-orange-100 max-w-3xl">
            Real-time energy commodity prices, trading insights, and market analysis. Track trends across oil, gas, and renewable energy markets.
          </p>
        </div>
      </section>

      {/* Market Snapshots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Market Overview</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketSnapshots.map((snapshot, index) => (
            <MarketSnapshotCard key={index} snapshot={snapshot} />
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Market Analysis & News</h2>
        {articles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <ArticleCard key={article.slug} article={article} />
            ))}
          </div>
        ) : (
          <p className="text-gray-600 text-center py-12">No articles available in this category.</p>
        )}
      </section>
    </div>
  );
}
