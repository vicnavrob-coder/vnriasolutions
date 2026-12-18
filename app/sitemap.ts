import { MetadataRoute } from 'next';
import { articles, SITE_URL } from '@/lib/blog';
import { sectors } from '@/lib/sectors';
import { products } from '@/lib/products';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL + '/software/analizador-web-seo', changeFrequency: 'monthly', priority: 0.8 },
    { url: SITE_URL + '/software/publicador-rrss', changeFrequency: 'monthly', priority: 0.8 },
    { url: SITE_URL + '/generador', changeFrequency: 'monthly', priority: 0.9 },
    { url: SITE_URL + '/kit-gratis', changeFrequency: 'monthly', priority: 0.9 },
    { url: SITE_URL, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/blog`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/tienda`, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/software`, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/noticias`, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/faq`, changeFrequency: 'monthly', priority: 0.4 },
    ...['aviso-legal', 'condiciones', 'privacidad', 'cookies'].map((s) => ({
      url: `${SITE_URL}/legal/${s}`, changeFrequency: 'yearly' as const, priority: 0.2,
    })),
  ];

  const blog: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${SITE_URL}/blog/${a.slug}`,
    lastModified: new Date(a.updated ?? a.date),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const sectorPages: MetadataRoute.Sitemap = Object.values(sectors).map((s) => ({
    url: `${SITE_URL}/tienda/${s.slug}`,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const digital: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/tienda/producto/${p.slug}`,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [...pages, ...blog, ...sectorPages, ...digital];
}
