import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProductBySlug } from '@/lib/products';
import { getProductInsights } from '@/lib/product-insights';
import { toCatalogItem } from '@/lib/catalog';
import { SITE_URL, articles } from '@/lib/blog';
import CommerceEvent from '@/components/CommerceEvent';
import BuyButton from '@/components/BuyButton';
import ProductCover from '@/components/ProductCover';
import DigitalProductCard from '@/components/DigitalProductCard';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords.join(', '),
    alternates: { canonical: `/tienda/producto/${product.slug}` },
    openGraph: { title: product.seo.title, description: product.seo.description, type: 'website' },
  };
}

const FAQ = (name: string, unit: string) => [
  {
    q: '¿Cómo lo recibo?',
    a: 'Al terminar el pago llegas a la página de tu producto con el contenido completo. Puedes leerlo online, descargarlo o guardarlo en PDF, y el enlace es permanente. Si entras con Google usando el email de la compra, también lo tendrás en «Mi cuenta».',
  },
  {
    q: '¿Funciona con ChatGPT, Claude y Gemini?',
    a: `Sí. Los ${unit} de «${name}» están escritos en lenguaje natural y funcionan en cualquier asistente conversacional, también en las versiones gratuitas.`,
  },
  {
    q: '¿Necesito saber de IA?',
    a: 'No. Cada elemento explica para qué sirve y deja entre [CORCHETES] lo que tienes que rellenar con tus datos. Copias, completas y pegas.',
  },
  {
    q: '¿Puedo devolverlo?',
    a: 'Al ser contenido digital de entrega inmediata, antes de pagar aceptas renunciar al desistimiento de 14 días. Si el producto no se corresponde con lo que ves en esta página o tiene algún defecto, escríbenos y lo solucionamos o te devolvemos el dinero.',
  },
];

export default function ProductPage({ params }: Props) {
  const product = getProductBySlug(params.slug);
  if (!product) notFound();

  const item = toCatalogItem(product);
  const insights = getProductInsights(product.slug);
  const related = products
    .filter((p) => p.id !== product.id && (p.sector === product.sector || p.category === product.category))
    .slice(0, 3)
    .map(toCatalogItem);
  const faq = FAQ(product.name, item.unit);
  // Guías del blog que recomiendan este producto (enlazado interno en los dos sentidos)
  const guides = articles.filter((a) => a.products?.includes(product.slug)).slice(0, 3);

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: product.name,
      description: product.description,
      category: item.category.name,
      brand: { '@type': 'Brand', name: 'VNR.IAsolutions' },
      url: `${SITE_URL}/tienda/producto/${product.slug}`,
      offers: {
        '@type': 'Offer',
        price: product.price,
        priceCurrency: product.currency,
        availability: 'https://schema.org/InStock',
        url: `${SITE_URL}/tienda/producto/${product.slug}`,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Tienda', item: `${SITE_URL}/tienda` },
        { '@type': 'ListItem', position: 2, name: item.sector.name, item: `${SITE_URL}/tienda/${item.sector.slug}` },
        { '@type': 'ListItem', position: 3, name: product.name },
      ],
    },
  ];

  const stats = [
    insights && insights.prompts > 0 ? { value: insights.prompts, label: 'bloques listos para copiar' } : null,
    insights ? { value: `≈ ${insights.pages}`, label: 'páginas en PDF' } : null,
    insights && insights.sections.length > 0 ? { value: insights.sections.length, label: 'secciones' } : null,
    insights ? { value: insights.words.toLocaleString('es-ES'), label: 'palabras' } : null,
  ].filter(Boolean) as { value: string | number; label: string }[];

  return (
    <div className="bg-white">
      <CommerceEvent slug={product.slug} value={product.price} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav aria-label="Migas de pan" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/tienda" className="hover:text-slate-900">Tienda</Link></li>
          <li aria-hidden="true">/</li>
          <li><Link href={`/tienda/${item.sector.slug}`} className="hover:text-slate-900">{item.sector.name}</Link></li>
          <li aria-hidden="true">/</li>
          <li className="text-slate-900 truncate max-w-[50vw]">{product.name}</li>
        </ol>
      </nav>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 grid lg:grid-cols-[1fr_380px] gap-10 items-start">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-700">{item.category.name}</span>
            {item.badge && <span className="rounded-md bg-blue-50 px-2 py-0.5 text-xs font-semibold text-blue-700">{item.badge}</span>}
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900">{product.name}</h1>
          <p className="mt-4 text-lg text-slate-600 leading-relaxed">{insights?.intro || product.description}</p>

          {stats.length > 0 && (
            <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-xl font-bold text-slate-900">{s.value}</span>
                    <span className="block text-xs text-slate-500">{s.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-8 grid sm:grid-cols-2 gap-6">
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">Qué consigues</h2>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-2 text-slate-700"><span className="text-emerald-600 font-bold">✓</span>{f}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">Formato</h2>
              <ul className="space-y-2">
                {product.includes.map((f) => (
                  <li key={f} className="flex gap-2 text-slate-700"><span className="text-emerald-600 font-bold">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <aside className="lg:sticky lg:top-24">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <ProductCover item={item} />
            <div className="p-6">
              <p className="text-4xl font-bold text-slate-900">{product.price} €</p>
              <p className="mt-1 text-sm text-slate-500">Pago único · IVA incluido · Acceso inmediato</p>
              <div className="mt-5">
                <BuyButton
                  productSlug={product.slug}
                  className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white hover:bg-blue-700 transition-colors"
                >
                  Comprar ahora
                </BuyButton>
              </div>
              <ul className="mt-5 space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><span aria-hidden="true">⚡</span>Lo ves al instante tras el pago</li>
                <li className="flex gap-2"><span aria-hidden="true">📄</span>Online, descarga y PDF para imprimir</li>
                <li className="flex gap-2"><span aria-hidden="true">🔒</span>Pago seguro con Stripe</li>
                <li className="flex gap-2"><span aria-hidden="true">✉️</span>Soporte por email si tienes dudas</li>
              </ul>
              <p className="mt-4 text-xs text-slate-500">
                <Link href="/legal/condiciones" className="underline">Condiciones de venta</Link>
              </p>
            </div>
          </div>
        </aside>
      </section>

      {insights?.sample && (
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <p className="text-sm font-semibold text-blue-600 mb-2">Muestra gratuita</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Pruébalo antes de comprar: «{insights.sample.title}»</h2>
            <p className="mt-2 text-slate-600">
              Es uno de los {insights.prompts > 1 ? `${insights.prompts} bloques` : 'elementos'} del producto, tal cual lo recibirás. Cópialo y pruébalo ahora en tu IA.
            </p>
            <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
              <div className="article-content" dangerouslySetInnerHTML={{ __html: insights.sample.html }} />
            </div>
          </div>
        </section>
      )}

      {insights && insights.sections.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Todo lo que incluye</h2>
          <p className="mt-2 text-slate-600">
            El índice completo: {insights.sections.length} secciones
            {insights.itemCount > 0 ? ` y ${insights.itemCount} apartados` : ''}. Pulsa en cada sección para ver su contenido.
          </p>
          <div className="mt-6 divide-y divide-slate-200 rounded-2xl border border-slate-200">
            {insights.sections.map((s, i) => (
              <details key={`${s.title}-${i}`} className="group" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-slate-50">
                  <span className="font-medium text-slate-900">{s.title}</span>
                  <span className="flex items-center gap-3 shrink-0 text-sm text-slate-500">
                    {s.items.length > 0 && `${s.items.length}`}
                    <span className="transition-transform group-open:rotate-180" aria-hidden="true">⌄</span>
                  </span>
                </summary>
                {s.items.length > 0 && (
                  <ol className="grid sm:grid-cols-2 gap-x-6 gap-y-1.5 px-5 pb-5 text-sm text-slate-600 list-decimal list-inside">
                    {s.items.map((it, j) => (
                      <li key={`${it}-${j}`}>{it}</li>
                    ))}
                  </ol>
                )}
              </details>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <div className="rounded-2xl bg-slate-900 p-6 sm:p-8 text-white grid sm:grid-cols-[auto_1fr] gap-5 items-center">
          <span className="text-5xl" aria-hidden="true">{item.sector.icon}</span>
          <div>
            <h2 className="text-xl font-semibold">Pensado para {item.sector.name.toLowerCase()}</h2>
            <p className="mt-1 text-slate-300">{product.description}</p>
            <Link href={`/tienda/${item.sector.slug}`} className="mt-3 inline-block text-sm font-medium text-blue-300 hover:text-blue-200">
              Ver más recursos para {item.sector.name.toLowerCase()} →
            </Link>
          </div>
        </div>
      </section>

      {guides.length > 0 && (
        <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Guías gratuitas relacionadas</h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/blog/${g.slug}`}
                className="block rounded-xl border border-slate-200 p-4 hover:border-blue-400 hover:bg-slate-50 transition-colors"
              >
                <span className="block font-semibold text-slate-900 leading-snug">{g.title}</span>
                <span className="mt-2 block text-sm text-slate-500">{g.readTime} de lectura →</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      <section className="max-w-4xl mx-auto px-4 sm:px-6 pb-12">
        <h2 className="text-2xl font-bold text-slate-900 mb-4">Preguntas frecuentes</h2>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {faq.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="flex cursor-pointer list-none justify-between gap-4 font-medium text-slate-900">
                {f.q}
                <span className="text-slate-400 transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-2 text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">También te puede interesar</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map((r) => (
                <DigitalProductCard key={r.slug} item={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
