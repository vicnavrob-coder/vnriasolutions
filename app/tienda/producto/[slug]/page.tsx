import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products, getProductBySlug } from '@/lib/products';
import { sectors } from '@/lib/sectors';
import { categories } from '@/lib/categories';
import CTAButton from '@/components/tienda/CTAButton';
import Breadcrumb from '@/components/tienda/Breadcrumb';
import ProductCard from '@/components/tienda/ProductCard';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);
  if (!product) return {};

  return {
    title: product.seo.title,
    description: product.seo.description,
    keywords: product.seo.keywords.join(', '),
    openGraph: {
      title: product.seo.title,
      description: product.seo.description,
      type: 'website',
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const resolvedParams = await params;
  const product = getProductBySlug(resolvedParams.slug);
  if (!product) notFound();

  const sector = sectors[product.sector];
  const category = categories[product.category];
  const relatedProducts = products
    .filter(
      (p) => p.id !== product.id && (p.sector === product.sector || p.category === product.category)
    )
    .slice(0, 3);

  const badgeColors: Record<string, string> = {
    nuevo: 'bg-blue-500',
    popular: 'bg-purple-500',
    oferta: 'bg-red-500',
    bestseller: 'bg-amber-500',
  };

  const badgeLabels: Record<string, string> = {
    nuevo: 'NUEVO',
    popular: 'POPULAR',
    oferta: 'OFERTA',
    bestseller: 'MAS VENDIDO',
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="pt-20">
      {/* Schema.org Product */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Product',
            name: product.name,
            description: product.description,
            offers: {
              '@type': 'Offer',
              price: product.price,
              priceCurrency: product.currency,
              availability: 'https://schema.org/InStock',
            },
            aggregateRating: product.rating
              ? {
                  '@type': 'AggregateRating',
                  ratingValue: product.rating,
                  reviewCount: product.reviewCount,
                }
              : undefined,
          }),
        }}
      />

      <Breadcrumb
        items={[
          { label: 'Tienda', href: '/tienda' },
          { label: sector?.name || '', href: `/tienda/${sector?.slug}` },
          { label: product.name, href: `/tienda/producto/${product.slug}` },
        ]}
      />

      {/* Product Detail */}
      <section className="px-4 py-12">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Columna izquierda: Info */}
            <div>
              {product.badge && (
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white mb-4 ${badgeColors[product.badge]}`}
                >
                  {badgeLabels[product.badge]}
                </span>
              )}

              <h1 className="text-3xl md:text-4xl font-black text-white mb-4">{product.name}</h1>

              {product.rating && (
                <div className="flex items-center gap-2 mb-6">
                  <div className="flex text-amber-400">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span key={i}>{i < Math.floor(product.rating!) ? '\u2605' : '\u2606'}</span>
                    ))}
                  </div>
                  <span className="text-white font-medium">{product.rating}</span>
                  <span className="text-gray-500">({product.reviewCount} resenas)</span>
                </div>
              )}

              <p className="text-lg text-gray-400 mb-8">{product.description}</p>

              {/* Features */}
              <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-4">Que incluye</h3>
                <ul className="space-y-3">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-3 text-gray-300">
                      <svg
                        className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Includes */}
              <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 mb-8">
                <h3 className="font-bold text-white mb-3">Contenido del paquete</h3>
                <ul className="space-y-2">
                  {product.includes.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-gray-400">
                      <span className="text-purple-400">&#128230;</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Columna derecha: Compra */}
            <div>
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 sticky top-24">
                {/* Precio */}
                <div className="mb-6">
                  {product.originalPrice && (
                    <div className="flex items-center gap-3 mb-2">
                      <span className="text-2xl text-gray-500 line-through">
                        &#8364;{product.originalPrice}
                      </span>
                      <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
                        -{discount}%
                      </span>
                    </div>
                  )}
                  <div className="text-5xl font-black text-white">&#8364;{product.price}</div>
                  <p className="text-gray-500 text-sm mt-2">Pago unico &bull; Acceso inmediato</p>
                </div>

                {/* CTA Principal */}
                {product.stripePaymentLink ? (
                  <CTAButton
                    href={product.stripePaymentLink}
                    text="Comprar Ahora"
                    size="lg"
                    fullWidth
                  />
                ) : (
                  <a
                    href={`mailto:VNR.IAsolutions@gmail.com?subject=Consulta%20sobre%20${encodeURIComponent(product.name)}&body=Hola,%0A%0AMe%20interesa%20el%20producto:%20${encodeURIComponent(product.name)}%20(${product.price}€)%0A%0A¿Pueden%20darme%20más%20información%20sobre%20cómo%20comprarlo?%0A%0AGracias`}
                    className="block w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-8 py-4 text-lg rounded-lg font-bold text-center transition-all duration-200 hover:scale-105"
                  >
                    Contactar para Comprar
                  </a>
                )}

                {/* Trust badges */}
                <div className="mt-6 pt-6 border-t border-gray-800">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div className="text-gray-400">
                      <span className="text-2xl mb-1 block">&#128274;</span>
                      <span className="text-xs">Pago Seguro</span>
                    </div>
                    <div className="text-gray-400">
                      <span className="text-2xl mb-1 block">&#9889;</span>
                      <span className="text-xs">Acceso Inmediato</span>
                    </div>
                    <div className="text-gray-400">
                      <span className="text-2xl mb-1 block">&#9851;&#65039;</span>
                      <span className="text-xs">Actualizaciones</span>
                    </div>
                    <div className="text-gray-400">
                      <span className="text-2xl mb-1 block">&#128172;</span>
                      <span className="text-xs">Soporte</span>
                    </div>
                  </div>
                </div>

                {/* Sector/Categoria */}
                <div className="mt-6 pt-6 border-t border-gray-800 flex flex-wrap gap-2">
                  {sector && (
                    <Link
                      href={`/tienda/${sector.slug}`}
                      className="bg-gray-800 hover:bg-gray-700 px-3 py-1 rounded-full text-xs text-gray-400 hover:text-white transition"
                    >
                      {sector.icon} {sector.name}
                    </Link>
                  )}
                  {category && (
                    <span className="bg-gray-800 px-3 py-1 rounded-full text-xs text-gray-400">
                      {category.icon} {category.name}
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Productos Relacionados */}
      {relatedProducts.length > 0 && (
        <section className="px-4 py-12 bg-gray-900/50">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-6">Tambien te puede interesar</h2>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
