import type { MetadataRoute } from 'next';
import { profile } from '@/data/profile';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const pages = [
    { path: '/', priority: 1 },
    { path: '/portfolio', priority: 0.8 },
    { path: '/results', priority: 0.8 },
    { path: '/contact', priority: 0.6 },
  ];

  return pages.map((page) => ({
    url: `${profile.siteUrl}${page.path === '/' ? '' : page.path}`,
    lastModified,
    changeFrequency: 'monthly',
    priority: page.priority,
  }));
}
