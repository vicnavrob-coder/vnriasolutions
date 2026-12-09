import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { physicalProducts, getPhysicalProductBySlug, getPhysicalProductsByCategory } from '@/lib/cj-products';
import { physicalProductCategories } from '@/types/physical-product';
import { SITE_URL } from '@/lib/blog';
import ProductImageGallery from '@/components/tienda/ProductImageGallery';
import BuyButton from '@/components/BuyButton';

interface Props {
  params: { slug: string };
}

export function generateStaticParams() {
  return physicalProducts.map((product) => ({ slug: product.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const product = getPhysicalProductBySlug(params.slug);
  if (!product) return { title: 'Producto no encontrado' };
  return {
    title: product.name,
    description: `${product.shortDescription}. Envío gratuito a la UE en ${product.shippingDays}, precio final con IVA.`,
    alternates: { canonical: `/tienda/accesorios/${product.slug}` },
    openGraph: { title: product.name, description: product.shortDescription, images: product.images[0] ? [product.images[0]] : [] },
  };
}

export default function PhysicalProductPage({ params }: Props) {
  const product = getPhysicalProductBySlug(params.slug);
  if (!product) notFound();

  const categoryInfo = physicalProductCategories[product.category];
  const related = getPhysicalProductsByCategory(product.category).filter((p) => p.id !== product.id).slice(0, 4);
  const fill = related.length < 4 ? physicalProducts.filter((p) => p.id !== product.id && !related.includes(p)).slice(0, 4 - related.length) : [];
  const others = [...related, ...fill];

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.cjSku,
    category: categoryInfo?.name,
    offers: {
      '@type': 'Offer',
      price: product.price.toFixed(2),
      priceCurrency: 'EUR',
      availability: product.stock === 'out_of_stock' ? 'https://schema.org/OutOfStock' : 'https://schema.org/InStock',
      url: `${SITE_URL}/tienda/accesorios/${product.slug}`,
      shippingDetails: {
        '@type': 'OfferShippingDetails',
        shippingRate: { '@type': 'MonetaryAmount', value: 0, currency: 'EUR' },
        shippingDestination: { '@type': 'DefinedRegion', addressCountry: 'ES' },
      },
      hasMerchantReturnPolicy: {
        '@type': 'MerchantReturnPolicy',
        applicableCountry: 'ES',
        returnPolicyCategory: 'https://schema.org/MerchantReturnFiniteReturnWindow',
        merchantReturnDays: 14,
      },
    },
  };

  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <nav aria-label="Migas de pan" className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 text-sm text-slate-500">
        <Link href="/tienda" className="hover:text-slate-900">Tienda</Link> <span aria-hidden="true">/</span>{' '}
        <Link href="/tienda/accesorios" className="hover:text-slate-900">Accesorios</Link> <span aria-hidden="true">/</span>{' '}
        <span className="text-slate-900">{categoryInfo?.name}</span>
      </nav>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-12 grid lg:grid-cols-2 gap-10 items-start">
        <ProductImageGallery images={product.images} productName={product.name} badge={product.badge === 'nuevo' ? 'nuevo' : undefined} />

        <div>
          <span className="rounded-md bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700">
            {categoryInfo?.icon} {categoryInfo?.name}
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">{product.name}</h1>
          <p className="mt-3 text-slate-600 leading-relaxed">{product.description}</p>

          <div className="mt-6 rounded-2xl border border-slate-200 p-5">
            <p className="text-4xl font-bold text-slate-900">{product.price.toFixed(2)} €</p>
            <p className="mt-1 text-sm text-slate-500">IVA incluido · Envío gratis a la UE</p>
            <div className="mt-5">
              <BuyButton
                productSlug={product.slug}
                productType="physical"
                className="w-full rounded-xl bg-blue-600 px-6 py-3.5 text-base font-semibold text-white hover:bg-blue-700 transition-colors"
              >
                Comprar ahora
              </BuyButton>
            </div>
            <ul className="mt-5 grid sm:grid-cols-2 gap-2 text-sm text-slate-600">
              <li>📦 Entrega en {product.shippingDays} hábiles</li>
              <li>🚚 Envío prioritario disponible (9,99 €)</li>
              <li>📍 Seguimiento del pedido online</li>
              <li>↩️ 14 días para devolverlo</li>
            </ul>
          </div>

          {product.features.length > 0 && (
            <div className="mt-6">
              <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-500 mb-3">Características</h2>
              <ul className="space-y-2">
                {product.features.map((f) => (
                  <li key={f} className="flex gap-2 text-slate-700"><span className="text-emerald-600 font-bold">✓</span>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {product.specs.length > 0 && (
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Especificaciones</h2>
          <dl className="overflow-hidden rounded-2xl border border-slate-200 divide-y divide-slate-200">
            {product.specs.map((s) => (
              <div key={s.label} className="grid grid-cols-[minmax(120px,1fr)_2fr] gap-4 px-5 py-3 text-sm">
                <dt className="font-medium text-slate-900">{s.label}</dt>
                <dd className="text-slate-600">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 grid sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Envío y plazos</p>
          <p className="mt-1 text-sm text-slate-600">Sale del almacén de nuestro proveedor y llega en {product.shippingDays} hábiles. Verás el número de seguimiento en la página de tu pedido.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Sin sorpresas en la entrega</p>
          <p className="mt-1 text-sm text-slate-600">El IVA de importación ya está incluido en el precio y se declara en origen: no deberías pagar nada al recibirlo.</p>
        </div>
        <div className="rounded-2xl bg-slate-50 p-5">
          <p className="font-semibold text-slate-900">Garantía y devoluciones</p>
          <p className="mt-1 text-sm text-slate-600">
            14 días para desistir y garantía legal. <Link href="/legal/condiciones" className="text-blue-600 underline">Ver condiciones</Link>
          </p>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-slate-50 border-t border-slate-200">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">También te puede interesar</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {others.map((g) => (
                <Link key={g.slug} href={`/tienda/accesorios/${g.slug}`} className="group overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-md transition">
                  <div className="aspect-square">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={g.images[0]} alt={g.name} loading="lazy" className="h-full w-full object-contain p-3" />
                  </div>
                  <div className="p-4 border-t border-slate-100">
                    <p className="text-sm font-medium text-slate-900 line-clamp-2 group-hover:text-blue-700">{g.name}</p>
                    <p className="mt-1 font-bold text-slate-900">{g.price.toFixed(2)} €</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
