'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Article } from '@/types';
import { formatDateShort } from '@/lib/utils';
import { Clock, User } from 'lucide-react';

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
}

export default function ArticleCard({ article, featured = false }: ArticleCardProps) {
  if (featured) {
    return (
      <Link
        href={`/article/${article.slug}`}
        className="group block overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition-all"
      >
        <div className="relative h-64 md:h-96">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full">
              {article.category}
            </span>
          </div>
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <h2 className="text-2xl md:text-3xl font-bold mb-2 group-hover:text-blue-300 transition-colors">
              {article.title}
            </h2>
            <p className="text-gray-200 mb-3 line-clamp-2">{article.excerpt}</p>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-1">
                <User className="w-4 h-4" />
                <span>{article.author}</span>
              </div>
              <div className="flex items-center space-x-1">
                <Clock className="w-4 h-4" />
                <span>{article.readTime} min read</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/article/${article.slug}`}
      className="group block bg-white rounded-lg shadow-md hover:shadow-xl transition-all overflow-hidden"
    >
      <div className="relative h-48">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-3 left-3">
          <span className="px-2 py-1 bg-blue-600 text-white text-xs font-semibold rounded">
            {article.category}
          </span>
        </div>
      </div>
      <div className="p-4">
        <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors line-clamp-2">
          {article.title}
        </h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.excerpt}</p>
        <div className="flex items-center justify-between text-xs text-gray-500">
          <span className="flex items-center space-x-1">
            <User className="w-3 h-3" />
            <span>{article.author}</span>
          </span>
          <span>{formatDateShort(article.publishedAt)}</span>
        </div>
      </div>
    </Link>
  );
}
