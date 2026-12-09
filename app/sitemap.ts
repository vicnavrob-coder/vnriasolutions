import { MetadataRoute } from 'next';
import { articles, SITE_URL } from '@/lib/blog';
import { sectors } from '@/lib/sectors';
import { products } from '@/lib/products';
import { physicalProducts } from '@/lib/cj-products';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const pages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/blog`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/tienda`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${SITE_URL}/tienda/accesorios`, lastModified: now, changeFrequency: 'daily', priority: 0.7 },
    { url: `${SITE_URL}/noticias`, lastModified: now, changeFrequency: 'weekly', priority: 0.6 },
    { url: `${SITE_URL}/faq`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
    ...['aviso-legal', 'condiciones', 'privacidad', 'cookies'].map((s) => ({
      url: `${SITE_URL}/legal/${s}`, lastModified: now, changeFrequency: 'yearly' as const, priority: 0.2,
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
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.6,
  }));

  const digital: MetadataRoute.Sitemap = products.map((p) => ({
    url: `${SITE_URL}/tienda/producto/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const physical: MetadataRoute.Sitemap = physicalProducts.map((p) => ({
    url: `${SITE_URL}/tienda/accesorios/${p.slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.4,
  }));

  return [...pages, ...blog, ...sectorPages, ...digital, ...physical];
}
