import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://oilgasre.com';
  
  const staticPages = [
    '',
    '/oil-gas',
    '/renewable-energy',
    '/markets',
    '/technology',
    '/policy',
    '/insights',
    '/pricing',
    '/about',
    '/contact',
    '/login',
    '/signup',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'daily' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  return staticPages;
}
