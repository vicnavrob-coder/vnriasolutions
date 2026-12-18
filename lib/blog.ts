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
  products?: string[]; // slugs de productos a recomendar (lib/products.ts)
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
    products: ['50-prompts-chatgpt-basicos', '150-prompts-premium'],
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
    products: ['150-prompts-premium', '50-prompts-chatgpt-basicos'],
  },
  {
    slug: 'automatizar-emails-chatgpt-2026',
    products: ['50-prompts-chatgpt-basicos'],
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
    products: ['150-prompts-premium', '50-prompts-chatgpt-basicos'],
  },
  {
    slug: 'chatgpt-para-marketing-2026',
    products: ['150-prompts-premium'],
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
    products: ['100-prompts-midjourney', '150-prompts-premium'],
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
    products: ['150-prompts-premium'],
  },
  {
    slug: 'como-usar-chatgpt-guia-2026',
    title: 'Cómo Usar ChatGPT: Guía para Principiantes 2026',
    description:
      'Aprende a usar ChatGPT paso a paso: crear la cuenta, escribir buenos prompts, funciones de cada plan, privacidad y más de 25 prompts listos para copiar.',
    date: '2026-12-11',
    readTime: '16 min',
    category: 'Tutoriales',
    keywords: ['cómo usar chatgpt', 'chatgpt en español', 'chatgpt gratis cómo usar', 'tutorial chatgpt', 'prompts chatgpt principiantes'],
    products: ['50-prompts-chatgpt-basicos', '150-prompts-premium'],
  },
  {
    slug: 'precios-chatgpt-planes-2026',
    title: 'ChatGPT Plus Precio 2026: Todos los Planes y Cuál Elegir',
    description:
      'ChatGPT Plus cuesta 20 $/mes (unos 23 €). Comparamos Free, Go, Plus, Pro y Business: modelos, límites y qué plan te conviene según tu perfil.',
    date: '2026-12-11',
    readTime: '11 min',
    category: 'Comparativas',
    keywords: ['chatgpt plus precio', 'precio chatgpt', 'chatgpt go', 'chatgpt gratis vs plus', 'planes chatgpt'],
    products: ['150-prompts-premium', '50-prompts-chatgpt-basicos'],
  },
  {
    slug: 'precios-claude-planes-2026',
    title: 'Claude Pro Precio 2026: Planes, Límites y Cuál Elegir',
    description:
      'Claude Pro cuesta 20 $/mes (17 $ con pago anual). Comparamos Free, Pro, Max, Ultra y Team: modelos, límites del plan gratis y qué plan te conviene.',
    date: '2026-12-11',
    readTime: '11 min',
    category: 'Comparativas',
    keywords: ['claude pro precio', 'claude gratis límites', 'precio claude', 'claude max', 'planes claude'],
    products: ['150-prompts-premium'],
  },
  {
    slug: 'chatgpt-para-profesores-2026',
    title: 'ChatGPT para Profesores: Guía y Prompts para el Aula',
    description:
      'Cómo usar ChatGPT para profesores: programaciones, situaciones de aprendizaje, rúbricas y adaptaciones, con más de 25 prompts y claves de privacidad (RGPD).',
    date: '2026-12-11',
    readTime: '16 min',
    category: 'Tutoriales',
    keywords: ['chatgpt para profesores', 'ia para docentes', 'prompts para profesores', 'ia en el aula', 'chatgpt en educación'],
    products: ['50-prompts-profesores', 'guia-ia-aula', 'actividades-educativas-ia'],
  },
  {
    slug: 'prompts-para-estudiantes-2026',
    title: 'Prompts para Estudiantes: Cómo Estudiar con ChatGPT',
    description:
      'Más de 30 prompts para estudiantes: estudia con ChatGPT o Claude de forma honesta con resúmenes, tests, técnica Feynman, planes de examen e idiomas.',
    date: '2026-12-11',
    readTime: '14 min',
    category: 'Recursos',
    keywords: ['prompts para estudiantes', 'chatgpt para estudiar', 'ia para estudiar', 'cómo estudiar con chatgpt', 'técnica feynman con ia'],
    products: ['50-prompts-estudiantes', 'guia-tfg-tfm-con-ia'],
  },
  {
    slug: 'como-hacer-tfg-con-ia-2026',
    title: 'Cómo Hacer el TFG con IA en 2026: Guía Ética y Prompts',
    description:
      'Aprende a hacer el TFG con IA sin que escriba por ti: tema, bibliografía, estructura, defensa y más de 25 prompts. Con normativa, detectores y citas APA.',
    date: '2026-12-11',
    readTime: '17 min',
    category: 'Tutoriales',
    keywords: ['hacer tfg con ia', 'chatgpt para tfg', 'ia para tfm', 'prompts para tfg', 'citar ia apa'],
    products: ['guia-tfg-tfm-con-ia', '50-prompts-estudiantes'],
  },
  {
    slug: 'prompts-midjourney-espanol-2026',
    title: 'Prompts para Midjourney en Español: Guía y 35 Ejemplos',
    description:
      'Cómo escribir prompts para Midjourney desde el español: estructura, parámetros y 35 ejemplos por categorías (retrato, producto, logo, comida y más).',
    date: '2026-12-11',
    readTime: '18 min',
    category: 'Recursos',
    keywords: ['prompts midjourney', 'prompts midjourney en español', 'cómo escribir prompts para midjourney', 'ejemplos prompts midjourney', 'chatgpt images 2.6'],
    products: ['100-prompts-midjourney'],
  },
  {
    slug: 'ia-finanzas-personales-2026',
    title: 'IA para Finanzas Personales: Guía Práctica 2026',
    description:
      'Usa la IA para tus finanzas personales: presupuesto con ChatGPT, clasificar gastos del banco, plan de ahorro y más de 20 prompts, con privacidad y límites.',
    date: '2026-12-11',
    readTime: '14 min',
    category: 'Recursos',
    keywords: ['ia para finanzas personales', 'chatgpt para ahorrar', 'presupuesto con chatgpt', 'controlar gastos con ia', 'plan de ahorro con ia'],
    products: ['guia-finanzas-personales-ia'],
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
