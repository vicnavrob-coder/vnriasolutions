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
    title: 'Claude para Programar: Tutorial Paso a Paso (2026)',
    description:
      'Aprende a usar Claude para programar: plan y modelo, chat vs Claude Code vs API, depurar, tests, refactorizar y revisar código, con prompts y ejemplos.',
    date: '2026-11-23',
    updated: '2026-12-11',
    readTime: '15 min',
    category: 'Tutoriales',
    keywords: ['claude para programar', 'claude programación', 'claude code tutorial', 'claude vs chatgpt para programar', 'prompts para programar con claude'],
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
    title: 'Tutorial Claude en Español: Cómo Usar Claude (2026)',
    description:
      'Tutorial de Claude en español: crea tu cuenta, elige plan y aprende a usar proyectos, artefactos, archivos, búsqueda web y memoria, con prompts listos.',
    date: '2026-11-08',
    updated: '2026-12-11',
    readTime: '16 min',
    category: 'Tutoriales',
    keywords: ['tutorial claude español', 'cómo usar claude', 'claude en español', 'claude ai gratis', 'planes de claude'],
  },
  {
    slug: 'mejores-prompts-chatgpt-2026',
    title: 'Los 60 Mejores Prompts para ChatGPT en 2026 (Copiables)',
    description:
      '60 prompts para ChatGPT en español listos para copiar: escritura, emails, marketing, estudio, programación y más. Funcionan también en Claude.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '20 min',
    category: 'Recursos',
    keywords: ['mejores prompts chatgpt', 'prompts para chatgpt en español', 'prompts copiables', 'prompts chatgpt 2026', 'ejemplos de prompts'],
  },
  {
    slug: 'mejores-prompts-negocios-2026',
    title: '50 Prompts de ChatGPT para Negocios en 2026 (Copiables)',
    description:
      '50 prompts de ChatGPT para negocios listos para copiar: estrategia, ventas, finanzas, atención al cliente y equipo. Para pymes y autónomos.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '20 min',
    category: 'Recursos',
    keywords: ['prompts chatgpt para negocios', 'prompts chatgpt empresas', 'chatgpt para pymes', 'prompts de ventas y marketing', 'ia para negocios'],
  },
  {
    slug: 'automatizar-emails-chatgpt-2026',
    title: 'Cómo Automatizar Emails con ChatGPT: Guía Práctica 2026',
    description:
      'Aprende a automatizar emails con ChatGPT paso a paso: método en 5 pasos, más de 10 prompts listos para copiar, herramientas de envío, errores comunes y RGPD.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '14 min',
    category: 'Tutoriales',
    keywords: ['automatizar emails con chatgpt', 'prompts para emails', 'email marketing con ia', 'plantillas de email chatgpt', 'responder emails con ia'],
  },
  {
    slug: 'automatizar-negocio-chatgpt-2026',
    title: 'Cómo Automatizar tu Negocio con ChatGPT: Guía 2026',
    description:
      'Guía para automatizar tu negocio con ChatGPT: qué procesos automatizar por área, método en 5 pasos, más de 15 prompts listos para copiar y un plan de 30 días.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '13 min',
    category: 'Tutoriales',
    keywords: ['automatizar negocio con chatgpt', 'automatizar empresa con ia', 'chatgpt para empresas', 'procesos automatizables con ia', 'prompts para negocios'],
  },
  {
    slug: 'chatgpt-para-marketing-2026',
    title: 'ChatGPT para Marketing: Guía Práctica con Prompts 2026',
    description:
      'Cómo usar ChatGPT para marketing en 2026: qué plan elegir, método para pedirle textos y más de 20 prompts para copywriting, email, redes, SEO y anuncios.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '14 min',
    category: 'Tutoriales',
    keywords: ['chatgpt para marketing', 'prompts de marketing', 'ia para marketing digital', 'chatgpt marketing digital', 'prompts chatgpt marketing'],
  },
  {
    slug: 'chatgpt-para-programadores-2026',
    title: 'ChatGPT para Programadores: Guía y Prompts 2026',
    description:
      'Cómo usar ChatGPT para programar en 2026: prompts para depurar, revisar código, tests y documentación, Codex y cuándo te conviene más Claude Code.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '13 min',
    category: 'Tutoriales',
    keywords: ['chatgpt para programadores', 'chatgpt para programar', 'prompts para programadores', 'codex openai', 'chatgpt vs claude programación'],
  },
  {
    slug: 'crear-contenido-ia-2026',
    title: 'Cómo Crear Contenido con IA: Guía Práctica 2026',
    description:
      'Aprende a crear contenido con IA paso a paso: método, prompts listos para copiar para blog, redes, vídeo y email, e imágenes con ChatGPT Images 2.6.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '13 min',
    category: 'Tutoriales',
    keywords: ['crear contenido con ia', 'ia para crear contenido', 'prompts para contenido', 'imágenes con ia', 'chatgpt images'],
  },
  {
    slug: 'ganar-dinero-con-ia-2026',
    title: 'Cómo Ganar Dinero con IA en 2026: Formas Realistas',
    description:
      'Formas realistas de ganar dinero con IA en 2026: servicios freelance, automatización, formación y productos digitales, con riesgos y obligaciones fiscales.',
    date: '2026-11-30',
    updated: '2026-12-11',
    readTime: '13 min',
    category: 'Recursos',
    keywords: ['ganar dinero con ia', 'generar ingresos con ia', 'servicios freelance con ia', 'productos digitales con ia', 'autónomo ia'],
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
