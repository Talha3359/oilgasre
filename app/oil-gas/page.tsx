import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/data';
import { Droplet, BarChart3, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Oil & Gas News - OilGasRE',
  description: 'Latest developments in crude oil, natural gas, and petroleum markets. Get breaking news, analysis, and insights on the global oil and gas industry.',
};

export default function OilGasPage() {
  const articles = getArticlesByCategory('Oil & Gas');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-700 to-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <Droplet className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Oil & Gas</h1>
          </div>
          <p className="text-xl text-blue-100 max-w-3xl">
            Latest developments in crude oil, natural gas, and petroleum markets. Breaking news, OPEC decisions, production updates, and market analysis.
          </p>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">Brent Crude</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">$87.42</p>
            <p className="text-sm text-green-600">+2.3% today</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">WTI Crude</h3>
              <TrendingUp className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">$82.15</p>
            <p className="text-sm text-green-600">+1.8% today</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">Natural Gas</h3>
              <BarChart3 className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-3xl font-bold text-gray-900">$3.12</p>
            <p className="text-sm text-red-600">-1.2% today</p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Oil & Gas News</h2>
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
