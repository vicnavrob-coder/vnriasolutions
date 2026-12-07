import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { sectors, getSectorBySlug } from '@/lib/sectors';
import { categories } from '@/lib/categories';
import { getProductsBySector } from '@/lib/products';
import ProductCard from '@/components/tienda/ProductCard';
import Breadcrumb from '@/components/tienda/Breadcrumb';

interface Props {
  params: Promise<{ sector: string }>;
}

export async function generateStaticParams() {
  return Object.values(sectors).map((sector) => ({
    sector: sector.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const sector = getSectorBySlug(resolvedParams.sector);
  if (!sector) return {};

  return {
    title: sector.seo.title,
    description: sector.seo.description,
    openGraph: {
      title: sector.seo.title,
      description: sector.seo.description,
      type: 'website',
    },
  };
}

export default async function SectorPage({ params }: Props) {
  const resolvedParams = await params;
  const sector = getSectorBySlug(resolvedParams.sector);
  if (!sector) notFound();

  const sectorProducts = getProductsBySector(sector.id);
  const productsByCategory = Object.values(categories)
    .map((cat) => ({
      category: cat,
      products: sectorProducts.filter((p) => p.category === cat.id),
    }))
    .filter((group) => group.products.length > 0);

  return (
    <div className="bg-gray-950 min-h-screen pt-6 pb-16">
      <Breadcrumb
        items={[
          { label: 'Tienda', href: '/tienda' },
          { label: sector.name, href: `/tienda/${sector.slug}` },
        ]}
      />

      {/* Hero del Sector */}
      <section
        className="py-20 px-4 text-center relative"
        style={{
          background: `linear-gradient(135deg, ${sector.color}20 0%, transparent 100%)`,
        }}
      >
        <span className="text-6xl mb-4 block">{sector.icon}</span>
        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">{sector.name}</h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto">{sector.description}</p>
        <div className="mt-6">
          <span className="inline-block bg-gray-800 text-gray-300 text-sm font-medium px-4 py-2 rounded-full">
            {sectorProducts.length} productos disponibles
          </span>
        </div>
      </section>

      {/* Categorias dentro del sector */}
      <section className="px-4 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Tabs de categorias */}
          {productsByCategory.length > 1 && (
            <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
              {productsByCategory.map(({ category, products }) => (
                <a
                  key={category.id}
                  href={`#${category.slug}`}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 hover:text-white hover:border-purple-500 transition whitespace-nowrap"
                >
                  <span>{category.icon}</span>
                  <span>{category.name}</span>
                  <span className="text-xs bg-gray-800 px-2 py-0.5 rounded-full">
                    {products.length}
                  </span>
                </a>
              ))}
            </div>
          )}

          {/* Productos por categoria */}
          {productsByCategory.map(({ category, products }) => (
            <div key={category.id} id={category.slug} className="mb-12">
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                <span>{category.icon}</span>
                {category.name}
              </h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ))}

          {/* CTA si no hay productos */}
          {sectorProducts.length === 0 && (
            <div className="text-center py-16">
              <span className="text-6xl mb-4 block">&#128679;</span>
              <h3 className="text-2xl font-bold text-white mb-2">Proximamente</h3>
              <p className="text-gray-400 mb-6">
                Estamos preparando productos increibles para este sector.
              </p>
              <Link href="/tienda" className="text-purple-400 hover:text-purple-300 font-medium">
                &#8592; Volver a la tienda
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Otros sectores */}
      <section className="px-4 py-12 bg-gray-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-bold text-white mb-6">Explora otros sectores</h2>
          <div className="flex gap-4 overflow-x-auto pb-2">
            {Object.values(sectors)
              .filter((s) => s.id !== sector.id)
              .map((s) => (
                <Link
                  key={s.id}
                  href={`/tienda/${s.slug}`}
                  className="flex items-center gap-2 px-4 py-3 bg-gray-900 border border-gray-800 rounded-lg text-gray-400 hover:text-white hover:border-purple-500 transition whitespace-nowrap"
                >
                  <span>{s.icon}</span>
                  <span>{s.name}</span>
                </Link>
              ))}
          </div>
        </div>
      </section>
    </div>
  );
}
