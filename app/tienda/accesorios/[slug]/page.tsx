import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { physicalProducts, getPhysicalProductBySlug, getPhysicalProductsByCategory } from '@/lib/cj-products';
import { physicalProductCategories } from '@/types/physical-product';
import Breadcrumb from '@/components/tienda/Breadcrumb';
import PhysicalProductCard from '@/components/tienda/PhysicalProductCard';
import ProductImageGallery from '@/components/tienda/ProductImageGallery';
import BuyButton from '@/components/tienda/BuyButton';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return physicalProducts.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getPhysicalProductBySlug(slug);

  if (!product) {
    return { title: 'Producto no encontrado' };
  }

  return {
    title: `${product.name} | VNR IA Solutions`,
    description: product.shortDescription,
    openGraph: {
      title: product.name,
      description: product.shortDescription,
      images: product.images[0] ? [product.images[0]] : [],
    },
  };
}

export default async function PhysicalProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getPhysicalProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const categoryInfo = physicalProductCategories[product.category];
  const relatedProducts = getPhysicalProductsByCategory(product.category)
    .filter(p => p.id !== product.id)
    .slice(0, 4);

  const discount = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  return (
    <div className="pt-20 pb-12">
      <Breadcrumb
        items={[
          { label: 'Tienda', href: '/tienda' },
          { label: 'Accesorios', href: '/tienda/accesorios' },
          { label: product.name, href: `/tienda/accesorios/${product.slug}` },
        ]}
      />

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery - Client Component */}
          <ProductImageGallery
            images={product.images}
            productName={product.name}
            badge={product.badge}
            discount={discount}
          />

          {/* Product Info */}
          <div>
            {/* Category */}
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">{categoryInfo?.icon}</span>
              <span className="text-gray-400">{categoryInfo?.name}</span>
              {product.rating && (
                <div className="ml-auto flex items-center gap-1">
                  <span className="text-amber-400">&#9733;</span>
                  <span className="text-white font-medium">{product.rating}</span>
                  <span className="text-gray-500">({product.reviewCount} resenas)</span>
                </div>
              )}
            </div>

            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-black text-white mb-4">
              {product.name}
            </h1>

            {/* Description */}
            <p className="text-gray-400 text-lg mb-6">
              {product.description}
            </p>

            {/* Price Box */}
            <div className="bg-gray-900 rounded-xl p-6 mb-6">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="text-4xl font-black text-white">{product.price.toFixed(2)}€</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 line-through">
                    {product.originalPrice.toFixed(2)}€
                  </span>
                )}
                {discount > 0 && (
                  <span className="bg-red-500/20 text-red-400 text-sm font-bold px-2 py-1 rounded">
                    Ahorras {(product.originalPrice! - product.price).toFixed(2)}€
                  </span>
                )}
              </div>
              <p className="text-gray-500 text-sm mb-4">IVA incluido</p>

              {/* Stock */}
              <div className="flex items-center gap-2 mb-4">
                {product.stock === 'in_stock' && (
                  <>
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    <span className="text-green-400 text-sm">En stock</span>
                  </>
                )}
                {product.stock === 'low_stock' && (
                  <>
                    <span className="w-2 h-2 bg-amber-500 rounded-full"></span>
                    <span className="text-amber-400 text-sm">Pocas unidades</span>
                  </>
                )}
              </div>

              {/* CTA Button - Client Component */}
              <BuyButton
                productName={product.name}
                productPrice={product.price}
                productSlug={product.slug}
              />

              <p className="text-center text-gray-500 text-sm mt-3">
                &#128666; Envio en {product.shippingDays}
              </p>
            </div>

            {/* Features */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Caracteristicas</h3>
              <ul className="space-y-2">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3 text-gray-300">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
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

            {/* Specs */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-white mb-3">Especificaciones</h3>
              <div className="bg-gray-900 rounded-xl overflow-hidden">
                {product.specs.map((spec, i) => (
                  <div
                    key={i}
                    className={`flex justify-between px-4 py-3 ${i % 2 === 0 ? 'bg-gray-900' : 'bg-gray-800/50'}`}
                  >
                    <span className="text-gray-400">{spec.label}</span>
                    <span className="text-white font-medium">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="p-3 bg-gray-900 rounded-lg">
                <div className="text-2xl mb-1">&#128274;</div>
                <div className="text-xs text-gray-400">Pago Seguro</div>
              </div>
              <div className="p-3 bg-gray-900 rounded-lg">
                <div className="text-2xl mb-1">&#128666;</div>
                <div className="text-xs text-gray-400">Envio Global</div>
              </div>
              <div className="p-3 bg-gray-900 rounded-lg">
                <div className="text-2xl mb-1">&#9989;</div>
                <div className="text-xs text-gray-400">Garantia</div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-2xl font-bold text-white mb-6">Productos Relacionados</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <PhysicalProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Back link */}
        <div className="mt-12 text-center">
          <Link href="/tienda/accesorios" className="text-purple-400 hover:text-purple-300 font-medium">
            &#8592; Volver a Accesorios Tech
          </Link>
        </div>
      </div>
    </div>
  );
}
