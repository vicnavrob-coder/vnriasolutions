import { articles, SITE_URL } from '@/lib/blog';
import { products } from '@/lib/products';

// /llms.txt: índice del sitio para buscadores y asistentes de IA (formato llmstxt.org).
// Se genera desde las mismas fuentes que el blog y la tienda, así que se actualiza solo.
export const dynamic = 'force-static';

export function GET() {
  const blog = [...articles]
    .sort((a, b) => (b.updated ?? b.date).localeCompare(a.updated ?? a.date))
    .map((a) => `- [${a.title}](${SITE_URL}/blog/${a.slug}): ${a.description}`)
    .join('\n');

  const shop = products
    .map((p) => `- [${p.name}](${SITE_URL}/tienda/producto/${p.slug}): ${p.shortDescription} (${p.price} €)`)
    .join('\n');

  const body = `# VNR IA Solutions

> Guías, comparativas y tutoriales en español sobre herramientas de inteligencia artificial (ChatGPT, Claude y otras), con prompts listos para copiar y productos digitales de prompts para negocios, educación y uso personal.

Todo el contenido está en español de España. Los artículos indican su fecha de actualización.

## Blog

${blog}

## Tienda (productos digitales)

${shop}

## Recursos

- [Kit de inicio gratis](${SITE_URL}/kit-gratis): guía rápida para escribir buenos prompts y 25 prompts, al suscribirse a la newsletter.
- [Buscador](${SITE_URL}/buscar): busca en artículos, prompts y productos.
- [Preguntas frecuentes](${SITE_URL}/faq)

## Opcional

- [Aviso legal](${SITE_URL}/legal/aviso-legal)
- [Condiciones de venta](${SITE_URL}/legal/condiciones)
- [Privacidad](${SITE_URL}/legal/privacidad)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
