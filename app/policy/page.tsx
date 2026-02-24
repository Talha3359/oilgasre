import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/data';
import { FileText, Scale } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Energy Policy - OilGasRE',
  description: 'Energy regulations, climate policy, and government initiatives. Track policy changes affecting the global energy landscape.',
};

export default function PolicyPage() {
  const articles = getArticlesByCategory('Policy');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-red-600 to-rose-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <Scale className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Energy Policy</h1>
          </div>
          <p className="text-xl text-red-100 max-w-3xl">
            Energy regulations, climate policy, and government initiatives shaping the future of global energy markets and sustainability.
          </p>
        </div>
      </section>

      {/* Policy Focus Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Climate Policy', count: '70+ Countries', icon: '🌍' },
            { title: 'Carbon Pricing', count: '€92.50/tonne', icon: '💰' },
            { title: 'Renewable Mandates', count: '45% by 2030', icon: '⚡' },
            { title: 'Energy Subsidies', count: '$634B Global', icon: '📊' },
          ].map((stat) => (
            <div key={stat.title} className="bg-white rounded-lg shadow-md p-6 text-center">
              <div className="text-4xl mb-3">{stat.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-1">{stat.title}</h3>
              <p className="text-sm text-gray-600">{stat.count}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Policy News</h2>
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
