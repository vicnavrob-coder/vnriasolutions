// Índice del buscador global (se genera en el servidor y se busca en el navegador).
// Incluye guías, productos digitales (con los títulos de cada prompt de su
// contenido), software y páginas de ayuda.
import { articles } from './blog';
import { products } from './products';
import { categories } from './categories';
import { sectors } from './sectors';
import { getProductInsights } from './product-insights';

export type SearchKind = 'guia' | 'producto' | 'software' | 'ayuda';

export interface SearchDoc {
  kind: SearchKind;
  url: string;
  title: string;
  description: string;
  meta: string; // texto corto bajo el título (categoría, precio…)
  keywords: string; // texto con más peso que el cuerpo
  body: string; // texto con menos peso (títulos de los prompts, características)
}

export function buildSearchIndex(): SearchDoc[] {
  const docs: SearchDoc[] = [];

  for (const a of articles) {
    docs.push({
      kind: 'guia',
      url: `/blog/${a.slug}`,
      title: a.title,
      description: a.description,
      meta: `${a.category} · ${a.readTime}`,
      keywords: a.keywords.join(' '),
      body: '',
    });
  }

  for (const p of products) {
    const insights = getProductInsights(p.slug);
    const cat = Object.values(categories).find((c) => c.id === p.category);
    const sec = Object.values(sectors).find((s) => s.id === p.sector);
    docs.push({
      kind: 'producto',
      url: `/tienda/producto/${p.slug}`,
      title: p.name,
      description: p.shortDescription + '. ' + p.description,
      meta: `${cat?.name || 'Producto digital'} · ${p.price} €`,
      keywords: [p.seo.keywords.join(' '), sec?.name, cat?.name].filter(Boolean).join(' '),
      body: [
        p.features.join(' '),
        insights?.sections.map((s) => `${s.title} ${s.items.join(' ')}`).join(' ') || '',
      ].join(' '),
    });
  }

  docs.push(
    {
      kind: 'software',
      url: '/software/analizador-web-seo',
      title: 'Analizador web y SEO',
      description: 'Informe de mejoras para tu sitio, ordenadas por impacto y esfuerzo.',
      meta: 'Software en desarrollo',
      keywords: 'auditoría web posicionamiento sitemap enlaces SEO técnico',
      body: 'informes recomendaciones optimizar página',
    },
    {
      kind: 'software',
      url: '/#proyecto',
      title: 'Desarrollo de software a medida',
      description: 'Cuéntanos qué tarea quieres simplificar en tu trabajo.',
      meta: 'Servicios de VNR.IAsolutions',
      keywords: 'automatización automatizaciones inteligencia artificial empresas autónomos',
      body: 'crear aplicaciones presupuesto encargar proyecto',
    },
    {
      kind: 'software',
      url: '/software/publicador-rrss',
      title: 'Publicador RRSS para creadores de directos',
      description: 'De grabaciones de Kick a clips con subtítulos para Shorts, TikTok y Reels.',
      meta: 'Software en desarrollo',
      keywords: 'vídeo redes sociales streaming YouTube Instagram Facebook edición calendario publicar software',
      body: 'recortar momentos subtitular programar publicaciones',
    },
    {
      kind: 'software',
      url: '/software',
      title: 'Software de VnR',
      description: 'Programas en desarrollo y herramientas gratuitas de VNR.IAsolutions.',
      meta: 'Software',
      keywords: 'programas aplicaciones software herramientas',
      body: 'generador de prompts en español',
    },
    {
      kind: 'ayuda',
      url: '/kit-gratis',
      title: 'Kit de inicio con IA: 25 prompts gratis',
      description: 'Guía rápida para escribir buenos prompts y 25 prompts listos para usar, gratis al suscribirte.',
      meta: 'Recurso gratuito',
      keywords: 'gratis kit prompts gratis guia rapida newsletter',
      body: 'productividad emails marketing redes estudio vida diaria',
    },
    {
      kind: 'ayuda',
      url: '/faq',
      title: 'Preguntas frecuentes',
      description: 'Entrega de productos digitales, pagos, devoluciones y soporte.',
      meta: 'Ayuda',
      keywords: 'ayuda faq envio entrega devolucion pago factura',
      body: '',
    },
    {
      kind: 'ayuda',
      url: '/legal/condiciones',
      title: 'Condiciones de compra digital',
      description: 'Entrega digital, desistimiento, garantía y atención al cliente.',
      meta: 'Ayuda',
      keywords: 'devoluciones desistimiento garantia envio plazos reembolso',
      body: '',
    },
  );

  return docs;
}
