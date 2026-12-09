import type { Metadata } from 'next';
import Link from 'next/link';
import { getSortedArticles, categoryColors, formatDate } from '@/lib/blog';
import { getCatalog } from '@/lib/catalog';
import { physicalProducts } from '@/lib/cj-products';
import { sectors } from '@/lib/sectors';
import { readProductContent } from '@/lib/product-content';
import { marked } from 'marked';
import DigitalProductCard from '@/components/DigitalProductCard';
import SubscribeForm from '@/components/SubscribeForm';
import HomeSearch from '@/components/HomeSearch';

export const metadata: Metadata = {
  title: { absolute: 'VNR IA Solutions: guías, comparativas y prompts de IA en español' },
  description:
    'Aprende a usar ChatGPT, Claude, Gemini y las mejores herramientas de IA con guías y comparativas en español. Prompts y plantillas listos para usar, y un kit gratuito de 25 prompts.',
  alternates: { canonical: '/' },
};

const PATHS = [
  { icon: '⚖️', title: '¿ChatGPT o Claude?', text: 'Modelos, precios, privacidad y para qué sirve mejor cada uno.', href: '/blog/chatgpt-vs-claude-comparativa-2026' },
  { icon: '🆓', title: 'Herramientas de IA gratis', text: 'Las mejores opciones sin pagar, por categoría.', href: '/blog/mejores-herramientas-ia-gratis-2026' },
  { icon: '💻', title: 'Programar con IA', text: 'Cómo usar Claude para escribir, revisar y depurar código.', href: '/blog/claude-programacion-tutorial-2026' },
  { icon: '🧰', title: 'Prompts para tu trabajo', text: 'Packs para profesores, estudiantes, negocios y más.', href: '/tienda' },
];

// Primer prompt del kit gratuito para probarlo directamente en la portada
function promptOfTheDay(): { title: string; html: string } | null {
  const md = readProductContent('kit-gratis');
  if (!md) return null;
  const m = md.match(/###\s+\d+\.\s+(.+)\n([\s\S]*?)(?=\n###\s|\n##\s)/);
  if (!m) return null;
  return { title: m[1].trim(), html: marked.parse(m[2], { async: false }) as string };
}

export default function HomePage() {
  const articles = getSortedArticles();
  const catalog = getCatalog();
  const featured = [...catalog].sort((a, b) => Number(Boolean(b.badge)) - Number(Boolean(a.badge))).slice(0, 6);
  const gadgets = physicalProducts.filter((p) => p.images?.length).slice(0, 4);
  const sample = promptOfTheDay();
  const totalPrompts = catalog.reduce((n, i) => n + i.stats.prompts, 0);

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 text-white">
        <div className="absolute inset-0 opacity-[0.07]" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} aria-hidden="true" />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-24">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-blue-100">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" /> Actualizado a diciembre de 2026
          </p>
          <h1 className="mt-5 max-w-3xl text-4xl sm:text-6xl font-bold leading-[1.05] tracking-tight">
            Usa la IA de verdad,{' '}
            <span className="bg-gradient-to-r from-blue-300 to-emerald-300 bg-clip-text text-transparent">sin perder horas aprendiendo</span>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-300">
            Guías y comparativas en español sobre ChatGPT, Claude, Gemini y más, y prompts listos para copiar que
            resuelven tareas reales de trabajo, estudio y día a día.
          </p>
          <div className="mt-8 max-w-2xl">
            <HomeSearch />
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/kit-gratis" className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-900 hover:bg-slate-100">
              Kit gratis: 25 prompts →
            </Link>
            <Link href="/blog" className="rounded-xl border border-white/20 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10">
              Ver las guías
            </Link>
          </div>
          <dl className="mt-12 grid max-w-2xl grid-cols-3 gap-6 border-t border-white/10 pt-6">
            <div><dt className="text-xs text-slate-400">Guías en español</dt><dd className="text-2xl font-bold">{articles.length}</dd></div>
            <div><dt className="text-xs text-slate-400">Productos digitales</dt><dd className="text-2xl font-bold">{catalog.length}</dd></div>
            <div><dt className="text-xs text-slate-400">Bloques para copiar</dt><dd className="text-2xl font-bold">+{Math.floor(totalPrompts / 100) * 100}</dd></div>
          </dl>
        </div>
      </section>

      {/* ¿Qué quieres hacer? */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">¿Qué quieres hacer hoy?</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PATHS.map((p) => (
            <Link key={p.href} href={p.href} className="group rounded-2xl border border-slate-200 p-6 hover:border-blue-300 hover:shadow-md transition">
              <span className="text-3xl" aria-hidden="true">{p.icon}</span>
              <h3 className="mt-3 font-semibold text-slate-900 group-hover:text-blue-700">{p.title}</h3>
              <p className="mt-1 text-sm text-slate-600">{p.text}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Prueba un prompt */}
      {sample && (
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-[1fr_1.2fr] gap-10 items-start">
            <div>
              <p className="text-sm font-semibold text-blue-600">Pruébalo ahora</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Un prompt bien hecho cambia la respuesta</h2>
              <p className="mt-3 text-slate-600">
                Copia este prompt, rellena los [CORCHETES] y pégalo en ChatGPT, Claude o Gemini. Es uno de los 25 del kit
                gratuito.
              </p>
              <div className="mt-6 rounded-2xl bg-white border border-slate-200 p-5">
                <p className="font-semibold text-slate-900">Llévate los 25 gratis</p>
                <p className="mb-4 text-sm text-slate-600">Más una guía rápida para escribir los tuyos.</p>
                <SubscribeForm source="home-prompt" />
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-7 shadow-sm">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Prompt: {sample.title}</p>
              <div className="article-content mt-2" dangerouslySetInnerHTML={{ __html: sample.html }} />
            </div>
          </div>
        </section>
      )}

      {/* Guías */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-blue-600">Guías gratuitas</p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Aprende a usar la IA</h2>
          </div>
          <Link href="/blog" className="hidden sm:inline text-sm font-semibold text-blue-600 hover:underline">Todas las guías →</Link>
        </div>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {articles.slice(0, 4).map((a) => (
            <Link key={a.slug} href={`/blog/${a.slug}`} className="group flex flex-col rounded-2xl border border-slate-200 p-5 hover:border-slate-300 hover:shadow-md transition">
              <span className={`self-start rounded-md px-2 py-0.5 text-xs font-medium ${categoryColors[a.category]}`}>{a.category}</span>
              <h3 className="mt-3 font-semibold text-slate-900 leading-snug group-hover:text-blue-700">{a.title}</h3>
              <p className="mt-2 text-sm text-slate-600 line-clamp-3">{a.description}</p>
              <p className="mt-auto pt-4 text-xs text-slate-500">{formatDate(a.updated || a.date)} · {a.readTime}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Productos digitales */}
      <section className="bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold text-blue-600">Prompts y plantillas</p>
              <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Ahórrate escribir los prompts desde cero</h2>
              <p className="mt-2 text-slate-600 max-w-2xl">En cada producto ves el índice completo y una muestra gratuita antes de comprar.</p>
            </div>
            <Link href="/tienda" className="hidden sm:inline text-sm font-semibold text-blue-600 hover:underline">Toda la tienda →</Link>
          </div>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map((i) => (
              <DigitalProductCard key={i.slug} item={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Perfiles */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">Recursos según lo que haces</h2>
        <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {Object.values(sectors).map((s) => (
            <Link key={s.id} href={`/tienda/${s.slug}`} className="group rounded-2xl border border-slate-200 p-5 hover:shadow-md transition" style={{ borderTopColor: s.color, borderTopWidth: 3 }}>
              <span className="text-2xl" aria-hidden="true">{s.icon}</span>
              <p className="mt-2 font-semibold text-slate-900 group-hover:text-blue-700">{s.name}</p>
              <p className="mt-1 text-xs text-slate-500 line-clamp-2">{s.description}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Accesorios */}
      {gadgets.length > 0 && (
        <section className="bg-slate-50 border-y border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold text-emerald-600">Accesorios tech</p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-slate-900">Gadgets para tu escritorio</h2>
                <p className="mt-2 text-slate-600">Envío gratuito a la UE. Precio final con IVA incluido.</p>
              </div>
              <Link href="/tienda/accesorios" className="hidden sm:inline text-sm font-semibold text-blue-600 hover:underline">Ver todos →</Link>
            </div>
            <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {gadgets.map((g) => (
                <Link key={g.slug} href={`/tienda/accesorios/${g.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-md transition">
                  <div className="aspect-square bg-white">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.images[0]} alt={g.name} loading="lazy" className="h-full w-full object-contain p-3 group-hover:scale-[1.03] transition-transform" />
                  </div>
                  <div className="p-4 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-900 line-clamp-2">{g.name}</p>
                    <p className="mt-1 font-bold text-slate-900">{g.price.toFixed(2)} €</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Newsletter final */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20">
        <div className="rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-8 sm:p-12 text-white grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold">Lo nuevo en IA, explicado y con prompts para probarlo</h2>
            <p className="mt-3 text-blue-100">
              Suscríbete y recibe al momento el kit de 25 prompts. Después, guías nuevas y novedades de herramientas cuando
              merezcan la pena. Te puedes dar de baja con un clic.
            </p>
          </div>
          <SubscribeForm source="home-final" tone="dark" buttonLabel="Suscribirme gratis" />
        </div>
      </section>
    </div>
  );
}
