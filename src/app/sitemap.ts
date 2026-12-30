import type { MetadataRoute } from 'next';
import { concepts } from '@/data/concepts';
import { site } from '@/data/site';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/concept', '/dich-vu', '/dat-lich', ...concepts.map((c) => `/concept/${c.slug}`)].map((p) => ({ url: site.url + p }));
}
