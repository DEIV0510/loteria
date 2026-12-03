import type { MetadataRoute } from 'next';
import { urlSitio } from '@/lib/sitio';

export default function robots(): MetadataRoute.Robots {
  const base = urlSitio();
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] }],
    sitemap: `${base}/sitemap.xml`,
  };
}
