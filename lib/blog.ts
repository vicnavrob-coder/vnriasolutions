// Fuente única de los artículos del blog: la usan /blog, /blog/[slug],
// la home, /noticias y el sitemap. Para publicar un artículo nuevo:
// 1) crea content/<slug>.md   2) añade su entrada aquí.

export const SITE_URL = 'https://vnriasolutions.com';

export type BlogCategory = 'Comparativas' | 'Tutoriales' | 'Recursos';

export interface BlogArticle {
  slug: string;
  title: string;
  description: string;
  date: string; // publicación (YYYY-MM-DD)
  updated?: string; // última actualización
  readTime: string;
  category: BlogCategory;
  keywords: string[];
}

export const articles: BlogArticle[] = [
  {
    slug: 'chatgpt-vs-claude-comparativa-2026',
    title: 'ChatGPT vs Claude: Comparativa Completa 2026',
    description:
      'ChatGPT (GPT-6) vs Claude (Opus 5.5, Sonnet 5.5): modelos, precios, contexto, búsqueda web, imágenes, código y privacidad. Comparativa actualizada a diciembre de 2026.',
    date: '2026-11-08',
    updated: '2026-12-09',
    readTime: '15 min',
    category: 'Comparativas',
    keywords: ['chatgpt vs claude', 'comparativa chatgpt claude', 'mejor ia 2026', 'claude vs gpt'],
  },
  {
    slug: 'claude-programacion-tutorial-2026',
    title: 'Cómo Usar Claude para Programación: Tutorial Paso a Paso',
    description:
      'Guía completa para usar Claude en programación. Ejemplos prácticos, prompts optimizados y trucos para programar más rápido.',
    date: '2026-11-23',
    readTime: '10 min',
    category: 'Tutoriales',
    keywords: ['claude programación', 'claude código', 'tutorial claude', 'anthropic programación'],
  },
  {
    slug: 'mejores-herramientas-ia-gratis-2026',
    title: 'Mejores Herramientas IA Gratis 2026 (Top 50)',
    description:
      'Las 50 mejores herramientas de inteligencia artificial gratuitas, por categoría: texto, imagen, vídeo, productividad y más.',
    date: '2026-11-23',
    readTime: '15 min',
    category: 'Recursos',
    keywords: ['herramientas ia gratis', 'mejores ia 2026', 'alternativas chatgpt gratis', 'ia gratuita'],
  },
  {
    slug: 'tutorial-claude-espanol-guia-completa-2026',
    title: 'Tutorial Claude en Español: Guía Completa 2026',
    description:
      'Todo lo que necesitas saber sobre Claude de Anthropic, de principiante a avanzado, con ejemplos prácticos.',
    date: '2026-11-08',
    readTime: '14 min',
    category: 'Tutoriales',
    keywords: ['tutorial claude español', 'guía claude', 'claude anthropic tutorial', 'como usar claude'],
  },
];

export const categoryColors: Record<BlogCategory, string> = {
  Comparativas: 'bg-blue-50 text-blue-700',
  Tutoriales: 'bg-emerald-50 text-emerald-700',
  Recursos: 'bg-purple-50 text-purple-700',
};

export function getArticle(slug: string): BlogArticle | undefined {
  return articles.find((a) => a.slug === slug);
}

// Más recientes primero
export function getSortedArticles(): BlogArticle[] {
  return [...articles].sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date));
}

// Relacionados: primero la misma categoría, luego el resto
export function getRelatedArticles(slug: string, limit = 3): BlogArticle[] {
  const current = getArticle(slug);
  const others = articles.filter((a) => a.slug !== slug);
  if (!current) return others.slice(0, limit);
  return [
    ...others.filter((a) => a.category === current.category),
    ...others.filter((a) => a.category !== current.category),
  ].slice(0, limit);
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString('es-ES', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}
