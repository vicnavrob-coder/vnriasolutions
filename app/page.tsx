'use client';

import Link from 'next/link';
import BuyButton from '@/components/BuyButton';

const categories = [
  {
    name: 'Prompts IA',
    description: 'ChatGPT, Claude, Midjourney',
    icon: '🤖',
    href: '/tienda?categoria=prompts',
    color: 'from-blue-600 to-cyan-500',
  },
  {
    name: 'Cursos',
    description: 'Aprende desde cero',
    icon: '🎓',
    href: '/tienda?categoria=cursos',
    color: 'from-purple-600 to-pink-500',
  },
  {
    name: 'Accesorios Tech',
    description: 'Teclados, webcams, audio',
    icon: '🎧',
    href: '/tienda/accesorios',
    color: 'from-emerald-600 to-teal-500',
  },
  {
    name: 'Ebooks y Guías',
    description: 'Recursos descargables',
    icon: '📚',
    href: '/tienda?categoria=ebooks',
    color: 'from-orange-600 to-amber-500',
  },
];

const featuredProducts = [
  {
    slug: 'mega-bundle-todo-incluido',
    name: 'MEGA BUNDLE',
    subtitle: 'Curso + 150 Prompts + Bonuses',
    price: 147,
    originalPrice: 244,
    badge: 'MÁS VENDIDO',
    color: 'from-amber-500 to-orange-600',
  },
  {
    slug: 'mini-curso-chatgpt-7-dias',
    name: 'Mini-Curso 7 Días',
    subtitle: 'De cero a experto en ChatGPT',
    price: 97,
    originalPrice: 197,
    badge: 'POPULAR',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    slug: '150-prompts-premium',
    name: '150 Prompts Premium',
    subtitle: '10 categorías profesionales',
    price: 47,
    originalPrice: 97,
    badge: '-52%',
    color: 'from-violet-500 to-purple-600',
  },
  {
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts Básicos',
    subtitle: 'Pack inicial para empezar',
    price: 19,
    originalPrice: 39,
    badge: 'STARTER',
    color: 'from-blue-500 to-indigo-600',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero - Limpio y directo */}
      <section className="relative py-24 px-6 overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-violet-950/50 via-zinc-950 to-blue-950/50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-r from-violet-500/20 to-blue-500/20 rounded-full blur-3xl" />

        <div className="relative max-w-5xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            Domina la{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-blue-400 to-cyan-400">
              Inteligencia Artificial
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            Prompts profesionales, cursos y herramientas para multiplicar tu productividad
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/tienda"
              className="bg-gradient-to-r from-violet-600 to-blue-600 text-white px-10 py-4 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-violet-500/25"
            >
              Explorar Tienda →
            </Link>
            <Link
              href="/tienda/accesorios"
              className="bg-zinc-800/80 backdrop-blur text-white px-8 py-4 rounded-xl font-semibold hover:bg-zinc-700 transition border border-zinc-700"
            >
              Ver Accesorios Tech
            </Link>
          </div>
        </div>
      </section>

      {/* Categorías - Visual y directo */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10 text-zinc-300">
            ¿Qué estás buscando?
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group relative overflow-hidden rounded-2xl p-6 bg-zinc-900/80 border border-zinc-800 hover:border-zinc-600 transition-all hover:-translate-y-1"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${cat.color} opacity-0 group-hover:opacity-10 transition-opacity`} />
                <div className="relative">
                  <span className="text-4xl mb-4 block">{cat.icon}</span>
                  <h3 className="font-bold text-white mb-1">{cat.name}</h3>
                  <p className="text-sm text-zinc-500">{cat.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Productos Destacados */}
      <section className="py-16 px-6 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-3">Productos Destacados</h2>
            <p className="text-zinc-400">Los más vendidos de nuestra tienda</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className="group bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden hover:border-zinc-600 transition-all hover:-translate-y-1"
              >
                {/* Header con gradiente */}
                <div className={`h-32 bg-gradient-to-br ${product.color} flex items-center justify-center relative`}>
                  <span className="absolute top-3 right-3 bg-black/30 backdrop-blur text-white text-xs font-bold px-2 py-1 rounded">
                    {product.badge}
                  </span>
                  <span className="text-5xl opacity-80">
                    {product.slug.includes('curso') ? '🎓' : product.slug.includes('bundle') ? '🎁' : '📄'}
                  </span>
                </div>

                {/* Contenido */}
                <div className="p-5">
                  <h3 className="font-bold text-white mb-1">{product.name}</h3>
                  <p className="text-sm text-zinc-500 mb-4">{product.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-white">€{product.price}</span>
                    <span className="text-sm text-zinc-500 line-through">€{product.originalPrice}</span>
                  </div>

                  <BuyButton
                    productSlug={product.slug}
                    className={`w-full py-3 rounded-lg font-semibold text-white bg-gradient-to-r ${product.color} hover:opacity-90 transition`}
                  >
                    Comprar
                  </BuyButton>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-2 text-violet-400 hover:text-violet-300 font-semibold transition"
            >
              Ver todos los productos →
            </Link>
          </div>
        </div>
      </section>

      {/* Accesorios Tech - Banner */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="block relative overflow-hidden rounded-3xl bg-gradient-to-r from-cyan-900/30 to-emerald-900/30 border border-cyan-500/30 hover:border-cyan-400/50 transition-all group"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-emerald-500/5 group-hover:opacity-100 opacity-0 transition" />
            <div className="relative p-10 md:p-14 flex flex-col md:flex-row items-center gap-8">
              <div className="text-7xl">🎧</div>
              <div className="flex-1 text-center md:text-left">
                <span className="inline-block bg-cyan-500/20 text-cyan-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  PRODUCTOS FÍSICOS
                </span>
                <h2 className="text-3xl font-bold text-white mb-2">Accesorios Tech</h2>
                <p className="text-zinc-400 max-w-lg">
                  Teclados gaming, webcams 4K, auriculares, cargadores y más. Envío a toda Europa.
                </p>
              </div>
              <div className="bg-cyan-500 text-black font-bold px-6 py-3 rounded-xl group-hover:scale-105 transition-transform">
                Ver 20+ productos →
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ¿Listo para dominar la IA?
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Explora nuestra tienda y encuentra las herramientas que necesitas
          </p>
          <Link
            href="/tienda"
            className="inline-block bg-gradient-to-r from-violet-600 to-blue-600 text-white px-12 py-5 rounded-xl font-bold text-lg hover:scale-105 transition-transform shadow-lg shadow-violet-500/25"
          >
            Ir a la Tienda →
          </Link>
        </div>
      </section>
    </div>
  );
}
