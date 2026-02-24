import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/data';
import { Leaf, Sun, Wind, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Renewable Energy News - OilGasRE',
  description: 'Solar, wind, hydrogen, and clean energy innovations. Latest news on renewable energy technologies, green hydrogen, and the global energy transition.',
};

export default function RenewableEnergyPage() {
  const articles = getArticlesByCategory('Renewable Energy');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-green-600 to-emerald-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <Leaf className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Renewable Energy</h1>
          </div>
          <p className="text-xl text-green-100 max-w-3xl">
            Solar, wind, hydrogen, and clean energy innovations driving the global energy transition. Get insights on green technology and sustainable power.
          </p>
        </div>
      </section>

      {/* Key Metrics */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">Solar Capacity</h3>
              <Sun className="w-5 h-5 text-yellow-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">1,247 GW</p>
            <p className="text-sm text-green-600">+18% YoY</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">Wind Capacity</h3>
              <Wind className="w-5 h-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">943 GW</p>
            <p className="text-sm text-green-600">+12% YoY</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">RE Adoption</h3>
              <Zap className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">38.2%</p>
            <p className="text-sm text-green-600">of global power</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-gray-600 text-sm">Investment</h3>
              <Leaf className="w-5 h-5 text-emerald-500" />
            </div>
            <p className="text-3xl font-bold text-gray-900">$495B</p>
            <p className="text-sm text-green-600">2025 total</p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Renewable Energy News</h2>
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
