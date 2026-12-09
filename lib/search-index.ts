// Índice del buscador global (se genera en el servidor y se busca en el navegador).
// Incluye guías, productos digitales (con los títulos de cada prompt de su
// contenido), accesorios y páginas de ayuda.
import { articles } from './blog';
import { products } from './products';
import { physicalProducts } from './cj-products';
import { categories } from './categories';
import { sectors } from './sectors';
import { getProductInsights } from './product-insights';

export type SearchKind = 'guia' | 'producto' | 'accesorio' | 'ayuda';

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

  for (const p of physicalProducts) {
    docs.push({
      kind: 'accesorio',
      url: `/tienda/accesorios/${p.slug}`,
      title: p.name,
      description: p.shortDescription,
      meta: `Accesorio · ${p.price.toFixed(2)} €`,
      keywords: `${p.category} ${p.nameEn}`,
      body: `${p.description} ${p.features.join(' ')}`,
    });
  }

  docs.push(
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
      description: 'Entrega de productos digitales, envíos, pagos, devoluciones y soporte.',
      meta: 'Ayuda',
      keywords: 'ayuda faq envio entrega devolucion pago factura',
      body: '',
    },
    {
      kind: 'ayuda',
      url: '/legal/condiciones',
      title: 'Condiciones de venta, envíos y devoluciones',
      description: 'Plazos de envío, desistimiento, garantía y atención al cliente.',
      meta: 'Ayuda',
      keywords: 'devoluciones desistimiento garantia envio plazos reembolso',
      body: '',
    },
  );

  return docs;
}
