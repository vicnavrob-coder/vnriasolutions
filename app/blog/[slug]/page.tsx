import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  articles,
  getArticle,
  getRelatedArticles,
  categoryColors,
  formatDate,
  SITE_URL,
} from '@/lib/blog';
import { readArticleMarkdown, renderArticle } from '@/lib/markdown';
import { getProductBySlug } from '@/lib/products';

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return { title: 'Artículo no encontrado' };

  const url = `/blog/${article.slug}`;
  return {
    title: article.title,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      url,
      publishedTime: article.date,
      modifiedTime: article.updated ?? article.date,
      authors: ['VNR IA Solutions'],
      locale: 'es_ES',
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
    },
  };
}

// Productos digitales que se recomiendan al final de cada artículo
const RECOMMENDED_PRODUCTS = ['50-prompts-chatgpt-basicos', '150-prompts-premium'];

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const markdown = readArticleMarkdown(slug);
  if (!markdown) notFound();

  const { html, toc } = renderArticle(markdown);
  const related = getRelatedArticles(slug, 3);
  const recommended = RECOMMENDED_PRODUCTS.map(getProductBySlug).filter(
    (p): p is NonNullable<typeof p> => Boolean(p)
  );
  const url = `${SITE_URL}/blog/${article.slug}`;

  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      datePublished: article.date,
      dateModified: article.updated ?? article.date,
      inLanguage: 'es-ES',
      mainEntityOfPage: url,
      url,
      keywords: article.keywords.join(', '),
      author: { '@type': 'Organization', name: 'VNR IA Solutions', url: SITE_URL },
      publisher: { '@type': 'Organization', name: 'VNR IA Solutions', url: SITE_URL },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Inicio', item: SITE_URL },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_URL}/blog` },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <div className="bg-white">
        {/* Cabecera */}
        <header className="bg-gradient-to-b from-slate-50 to-white border-b border-slate-100">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-10">
            <nav aria-label="Ruta de navegación" className="text-sm text-slate-500 mb-6">
              <Link href="/" className="hover:text-slate-900">Inicio</Link>
              <span className="mx-2">/</span>
              <Link href="/blog" className="hover:text-slate-900">Blog</Link>
              <span className="mx-2">/</span>
              <span className="text-slate-700">{article.category}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 mb-4 text-sm">
              <span className={`font-semibold px-3 py-1 rounded ${categoryColors[article.category]}`}>
                {article.category}
              </span>
              <span className="text-slate-500">{article.readTime} de lectura</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-tight mb-4">
              {article.title}
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-6">{article.description}</p>
            <p className="text-sm text-slate-500">
              Por <span className="font-medium text-slate-700">VNR IA Solutions</span> ·{' '}
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              {article.updated && (
                <>
                  {' '}· Actualizado el <time dateTime={article.updated}>{formatDate(article.updated)}</time>
                </>
              )}
            </p>
          </div>
        </header>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 lg:grid lg:grid-cols-[1fr_240px] lg:gap-12">
          <div className="min-w-0 max-w-3xl">
            {/* Índice (móvil y tablet) */}
            {toc.length > 2 && (
              <details className="lg:hidden mb-8 border border-slate-200 rounded-xl p-4 bg-slate-50">
                <summary className="font-semibold text-slate-900 cursor-pointer">Índice del artículo</summary>
                <ol className="mt-3 space-y-2 text-sm">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="text-slate-600 hover:text-blue-600">{item.text}</a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            <article className="article-content" dangerouslySetInnerHTML={{ __html: html }} />

            {/* Productos recomendados */}
            {recommended.length > 0 && (
              <section className="mt-12 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-6 sm:p-8 text-white">
                <h2 className="text-2xl font-bold mb-2">Lleva tu uso de la IA al siguiente nivel</h2>
                <p className="text-indigo-100 mb-6">
                  Prompts probados y listos para copiar. Ahorra horas desde el primer día.
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {recommended.map((p) => (
                    <Link
                      key={p.slug}
                      href={`/tienda/producto/${p.slug}`}
                      className="block bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl p-4 transition"
                    >
                      <div className="font-semibold mb-1">{p.name}</div>
                      <div className="text-sm text-indigo-100 line-clamp-2 mb-3">{p.shortDescription}</div>
                      <div className="font-bold">
                        {p.price}€
                        {p.originalPrice && (
                          <span className="ml-2 text-sm font-normal line-through text-indigo-200">{p.originalPrice}€</span>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Relacionados */}
            {related.length > 0 && (
              <section className="mt-12">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Artículos relacionados</h2>
                <div className="grid sm:grid-cols-3 gap-4">
                  {related.map((a) => (
                    <Link
                      key={a.slug}
                      href={`/blog/${a.slug}`}
                      className="group border border-slate-200 rounded-xl p-5 hover:shadow-lg hover:border-slate-300 transition"
                    >
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded ${categoryColors[a.category]}`}>
                        {a.category}
                      </span>
                      <h3 className="font-semibold text-slate-900 mt-3 group-hover:text-blue-600 transition">
                        {a.title}
                      </h3>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            <div className="mt-12 text-center">
              <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium">
                ← Ver todos los artículos
              </Link>
            </div>
          </div>

          {/* Índice lateral (escritorio) */}
          {toc.length > 2 && (
            <aside className="hidden lg:block">
              <div className="sticky top-24">
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">En este artículo</p>
                <ol className="space-y-2 text-sm border-l border-slate-200">
                  {toc.map((item) => (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        className="block pl-4 -ml-px border-l border-transparent text-slate-600 hover:text-blue-600 hover:border-blue-600"
                      >
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ol>
                <Link
                  href="/tienda"
                  className="mt-8 block text-center bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-3 rounded-lg transition"
                >
                  Ver prompts y cursos
                </Link>
              </div>
            </aside>
          )}
        </div>
      </div>
    </>
  );
}
