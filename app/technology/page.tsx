import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { getArticlesByCategory } from '@/lib/data';
import { Cpu, Battery, Zap } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Energy Technology - OilGasRE',
  description: 'Energy tech innovations, electric vehicles, batteries, and storage solutions. Latest developments in clean energy technology.',
};

export default function TechnologyPage() {
  const articles = getArticlesByCategory('Technology');

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <Cpu className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Energy Technology</h1>
          </div>
          <p className="text-xl text-purple-100 max-w-3xl">
            Cutting-edge innovations in electric vehicles, battery storage, smart grids, and clean energy technology shaping the future of energy.
          </p>
        </div>
      </section>

      {/* Key Focus Areas */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-purple-600">
            <Battery className="w-8 h-8 text-purple-600 mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Energy Storage</h3>
            <p className="text-gray-600 text-sm">Advanced battery technologies and grid-scale storage solutions</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-indigo-600">
            <Zap className="w-8 h-8 text-indigo-600 mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Electric Vehicles</h3>
            <p className="text-gray-600 text-sm">EV adoption, charging infrastructure, and automotive innovation</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-blue-600">
            <Cpu className="w-8 h-8 text-blue-600 mb-3" />
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Grids</h3>
            <p className="text-gray-600 text-sm">Digital transformation of energy infrastructure</p>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Technology News</h2>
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
