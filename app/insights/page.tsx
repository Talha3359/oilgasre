import { Metadata } from 'next';
import ArticleCard from '@/components/ArticleCard';
import { mockArticles } from '@/lib/data';
import { Lightbulb } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Energy Insights - OilGasRE',
  description: 'Expert analysis, forecasts, and industry reports on energy markets. In-depth insights from leading energy analysts.',
};

export default function InsightsPage() {
  const articles = mockArticles.slice(0, 9);

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-cyan-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center space-x-3 mb-4">
            <Lightbulb className="w-10 h-10" />
            <h1 className="text-4xl md:text-5xl font-bold">Energy Insights</h1>
          </div>
          <p className="text-xl text-cyan-100 max-w-3xl">
            Expert analysis, market forecasts, and in-depth reports from leading energy analysts and industry experts.
          </p>
        </div>
      </section>

      {/* Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">All Insights & Analysis</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
