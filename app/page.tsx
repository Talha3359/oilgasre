import Link from 'next/link';
import ArticleCard from '@/components/ArticleCard';
import MarketSnapshotCard from '@/components/MarketSnapshotCard';
import HeroSection from '@/components/HeroSection';
import { getFeaturedArticles, mockArticles, categories } from '@/lib/data';
import { marketSnapshots } from '@/lib/mock-data';

export default function HomePage() {
  const featuredArticles = getFeaturedArticles(3);
  const latestArticles = mockArticles.slice(3, 9);

  return (
    <div>
      {/* Hero Section */}
      <HeroSection />

      {/* Market Snapshots */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">Market Snapshots</h2>
          <Link href="/markets" className="text-blue-600 hover:text-blue-700 font-medium">
            View All Markets →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {marketSnapshots.slice(0, 6).map((snapshot, index) => (
            <MarketSnapshotCard key={index} snapshot={snapshot} />
          ))}
        </div>
      </section>

      {/* Featured Articles */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Featured Stories</h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {featuredArticles.slice(0, 2).map((article) => (
            <ArticleCard key={article.slug} article={article} featured />
          ))}
        </div>
        {featuredArticles[2] && (
          <ArticleCard article={featuredArticles[2]} featured />
        )}
      </section>

      {/* Energy Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Energy Sectors</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.slug}`}
              className="group bg-white rounded-lg shadow-md hover:shadow-xl transition-all p-6 border-l-4"
              style={{ borderColor: category.color }}
            >
              <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-gray-600 text-sm">{category.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Latest News */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl font-bold text-gray-900">Latest News</h2>
          <Link href="/insights" className="text-blue-600 hover:text-blue-700 font-medium">
            View All Articles →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestArticles.map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-blue-600 to-green-500 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Stay Ahead in Energy Markets?
            </h2>
            <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
              Join thousands of energy professionals who trust OilGasRE for real-time insights and analysis.
            </p>
            <Link
              href="/signup"
              className="inline-block px-8 py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              Start Your Free Trial
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
