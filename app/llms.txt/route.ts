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

  const body = `# VNR.IAsolutions

> Desarrollo de software a medida, automatizaciones e inteligencia artificial para autónomos y empresas. También ofrece recursos digitales y guías en español.

Todo el contenido está en español de España. Los artículos indican su fecha de actualización.

## Software y recursos

- [Demo de automatización](${SITE_URL}/#demo): ejemplos interactivos con datos ficticios de presupuestos, informes y citas.
- [Proyectos a medida](${SITE_URL}/#proyecto): consulta sobre una herramienta para el trabajo diario.
- [Analizador web y SEO](${SITE_URL}/software/analizador-web-seo): software en desarrollo para identificar y priorizar mejoras en una web.
- [Publicador RRSS](${SITE_URL}/software/publicador-rrss): software en desarrollo para preparar clips de directos de Kick.
- [Software de VnR](${SITE_URL}/software): programas en desarrollo y herramientas gratuitas.

- [Generador de prompts gratis](${SITE_URL}/generador): personaliza y copia prompts en español sin registro.
- [Kit de inicio gratis](${SITE_URL}/kit-gratis): guía rápida para escribir buenos prompts y 25 prompts, al suscribirse a la newsletter.
- [Buscador](${SITE_URL}/buscar): busca en artículos, prompts y productos.
- [Preguntas frecuentes](${SITE_URL}/faq)

## Blog

${blog}

## Tienda (productos digitales)

${shop}

## Opcional

- [Aviso legal](${SITE_URL}/legal/aviso-legal)
- [Condiciones de venta](${SITE_URL}/legal/condiciones)
- [Privacidad](${SITE_URL}/legal/privacidad)
`;

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}
