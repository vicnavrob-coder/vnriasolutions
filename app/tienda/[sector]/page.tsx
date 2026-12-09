import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { sectors, getSectorBySlug } from '@/lib/sectors';
import { getProductsBySector } from '@/lib/products';
import { toCatalogItem } from '@/lib/catalog';
import { articles } from '@/lib/blog';
import DigitalProductCard from '@/components/DigitalProductCard';
import SubscribeForm from '@/components/SubscribeForm';

interface Props {
  params: { sector: string };
}

export function generateStaticParams() {
  return Object.values(sectors).map((sector) => ({ sector: sector.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const sector = getSectorBySlug(params.sector);
  if (!sector) return {};
  return {
    title: sector.seo.title,
    description: sector.seo.description,
    alternates: { canonical: `/tienda/${sector.slug}` },
    openGraph: { title: sector.seo.title, description: sector.seo.description, type: 'website' },
  };
}

export default function SectorPage({ params }: Props) {
  const sector = getSectorBySlug(params.sector);
  if (!sector) notFound();

  const items = getProductsBySector(sector.id).map(toCatalogItem);
  const others = Object.values(sectors).filter((s) => s.id !== sector.id);

  return (
    <div className="bg-slate-50">
      <section className="text-white" style={{ background: `linear-gradient(135deg, ${sector.color} 0%, #0f172a 85%)` }}>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
          <nav aria-label="Migas de pan" className="text-sm text-white/70 mb-6">
            <Link href="/tienda" className="hover:text-white">Tienda</Link> <span aria-hidden="true">/</span> {sector.name}
          </nav>
          <span className="text-5xl" aria-hidden="true">{sector.icon}</span>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold">{sector.seo.title}</h1>
          <p className="mt-3 max-w-2xl text-lg text-white/80">{sector.description}</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
            <p className="text-slate-700 font-medium">Estamos preparando recursos para este perfil.</p>
            <p className="mt-1 text-sm text-slate-500">Mientras tanto, empieza con el kit gratuito o mira toda la tienda.</p>
            <div className="mt-5 flex flex-wrap justify-center gap-3">
              <Link href="/kit-gratis" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-700">Kit gratis</Link>
              <Link href="/tienda" className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Ver la tienda</Link>
            </div>
          </div>
        ) : (
          <>
            <p className="mb-5 text-sm text-slate-500">{items.length} producto{items.length === 1 ? '' : 's'} para {sector.name.toLowerCase()}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {items.map((i) => (
                <DigitalProductCard key={i.slug} item={i} />
              ))}
            </div>
          </>
        )}
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-10 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-white border border-slate-200 p-6">
          <h2 className="font-semibold text-slate-900 mb-3">Guías gratuitas</h2>
          <ul className="space-y-2 text-sm">
            {articles.slice(0, 4).map((a) => (
              <li key={a.slug}><Link href={`/blog/${a.slug}`} className="text-blue-600 hover:underline">{a.title}</Link></li>
            ))}
          </ul>
        </div>
        <div className="rounded-2xl bg-slate-900 p-6 text-white">
          <h2 className="font-semibold">25 prompts gratis para empezar</h2>
          <p className="mt-1 mb-4 text-sm text-slate-300">Guía rápida + prompts para trabajo, estudio y vida diaria.</p>
          <SubscribeForm source={`sector-${sector.id}`} tone="dark" />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
        <h2 className="text-lg font-semibold text-slate-900 mb-4">Otros perfiles</h2>
        <div className="flex flex-wrap gap-2">
          {others.map((s) => (
            <Link key={s.id} href={`/tienda/${s.slug}`} className="rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-sm text-slate-700 hover:border-slate-300">
              <span aria-hidden="true">{s.icon}</span> {s.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
