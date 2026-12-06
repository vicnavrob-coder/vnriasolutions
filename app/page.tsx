'use client';

import Link from 'next/link';
import BuyButton from '@/components/BuyButton';

const categories = [
  {
    name: 'Prompts',
    description: 'ChatGPT y Claude',
    href: '/tienda?categoria=prompts',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    name: 'Cursos',
    description: 'Aprende IA',
    href: '/tienda?categoria=cursos',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    name: 'Accesorios',
    description: 'Hardware tech',
    href: '/tienda/accesorios',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: 'Ebooks',
    description: 'Guías PDF',
    href: '/tienda?categoria=ebooks',
    icon: (
      <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

const featuredProducts = [
  {
    slug: 'mega-bundle-todo-incluido',
    name: 'Pack Completo IA',
    subtitle: 'Curso + 150 Prompts + Recursos',
    price: 147,
    originalPrice: 244,
    tag: 'Mejor valor',
    highlight: true,
  },
  {
    slug: 'mini-curso-chatgpt-7-dias',
    name: 'Curso 7 Días',
    subtitle: 'De cero a avanzado',
    price: 97,
    originalPrice: 197,
    tag: 'Popular',
    highlight: false,
  },
  {
    slug: '150-prompts-premium',
    name: '150 Prompts',
    subtitle: '10 categorías pro',
    price: 47,
    originalPrice: 97,
    tag: null,
    highlight: false,
  },
  {
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts',
    subtitle: 'Pack inicial',
    price: 19,
    originalPrice: 39,
    tag: 'Starter',
    highlight: false,
  },
];

const stats = [
  { value: '500+', label: 'Clientes' },
  { value: '150+', label: 'Prompts' },
  { value: '4.9', label: 'Rating' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero - Mobile optimized */}
      <section className="pt-8 pb-12 sm:py-20 lg:py-28 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs sm:text-sm font-medium text-blue-400 tracking-wide uppercase mb-3 sm:mb-4">
            Productos de Inteligencia Artificial
          </p>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-4 sm:mb-6 tracking-tight">
            Domina ChatGPT
            <br />
            <span className="text-zinc-400">y Claude</span>
          </h1>
          <p className="text-base sm:text-lg text-zinc-400 max-w-xl mx-auto mb-8 sm:mb-10 leading-relaxed px-2">
            Prompts, cursos y recursos para multiplicar tu productividad con IA.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <Link
              href="/tienda"
              className="bg-white text-zinc-900 px-6 py-3.5 sm:px-8 rounded-xl font-medium text-base hover:bg-zinc-100 transition-colors"
            >
              Ver productos
            </Link>
            <Link
              href="/blog"
              className="border border-zinc-700 text-white px-6 py-3.5 sm:px-8 rounded-xl font-medium text-base hover:bg-zinc-900 transition-colors"
            >
              Leer artículos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats - Compact for mobile */}
      <section className="border-y border-zinc-800/50 py-6 sm:py-10 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-4 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mb-0.5 sm:mb-1">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories - Grid 2x2 on mobile */}
      <section className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">Categorías</h2>
            <p className="text-sm sm:text-base text-zinc-400">Encuentra lo que necesitas</p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group p-4 sm:p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all active:scale-[0.98]"
              >
                <div className="text-zinc-400 group-hover:text-blue-400 transition-colors mb-2 sm:mb-4">
                  {cat.icon}
                </div>
                <h3 className="font-medium text-white text-sm sm:text-base mb-0.5 sm:mb-1">{cat.name}</h3>
                <p className="text-xs sm:text-sm text-zinc-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products - Scroll horizontal on mobile */}
      <section className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-6 sm:mb-10">
            <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2">Productos destacados</h2>
            <p className="text-sm sm:text-base text-zinc-400">Los más valorados</p>
          </div>

          {/* Mobile: horizontal scroll, Desktop: grid */}
          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-6 sm:overflow-visible scrollbar-hide">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className={`flex-shrink-0 w-[280px] sm:w-auto snap-start bg-zinc-900 border rounded-xl overflow-hidden transition-colors ${
                  product.highlight
                    ? 'border-blue-500/50'
                    : 'border-zinc-800/50 hover:border-zinc-700'
                }`}
              >
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    {product.tag ? (
                      <span className={`text-xs font-medium px-2.5 py-1 rounded ${
                        product.highlight
                          ? 'text-blue-400 bg-blue-400/10'
                          : 'text-zinc-400 bg-zinc-800'
                      }`}>
                        {product.tag}
                      </span>
                    ) : (
                      <span />
                    )}
                    {product.highlight && (
                      <span className="w-2 h-2 rounded-full bg-blue-400" />
                    )}
                  </div>

                  <h3 className="font-medium text-white mb-1 text-base">{product.name}</h3>
                  <p className="text-sm text-zinc-500 mb-4 sm:mb-5">{product.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-4 sm:mb-5">
                    <span className="text-2xl font-semibold text-white">€{product.price}</span>
                    <span className="text-sm text-zinc-500 line-through">€{product.originalPrice}</span>
                  </div>

                  <BuyButton
                    productSlug={product.slug}
                    className={`w-full py-3.5 rounded-xl font-medium text-sm transition-colors ${
                      product.highlight
                        ? 'bg-white text-zinc-900 hover:bg-zinc-100'
                        : 'bg-zinc-800 text-white hover:bg-zinc-700'
                    }`}
                  >
                    Comprar
                  </BuyButton>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-6 sm:mt-10">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-medium transition-colors py-2"
            >
              Ver todo
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Accessories - Compact on mobile */}
      <section className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="group block bg-zinc-900 border border-zinc-800/50 rounded-2xl p-6 sm:p-8 md:p-12 hover:border-zinc-700 transition-colors active:scale-[0.99]"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <div className="flex-1">
                <span className="inline-block text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded mb-3">
                  Productos físicos
                </span>
                <h2 className="text-xl sm:text-2xl font-semibold text-white mb-2 sm:mb-3">
                  Accesorios Tech
                </h2>
                <p className="text-sm sm:text-base text-zinc-400 mb-3 sm:mb-4">
                  Teclados, webcams, auriculares. Envío a Europa.
                </p>
                <span className="inline-flex items-center gap-2 text-white font-medium text-sm sm:text-base">
                  Ver catálogo
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
              <div className="hidden sm:block flex-shrink-0 text-zinc-700 group-hover:text-zinc-600 transition-colors">
                <svg className="w-20 h-20 sm:w-24 sm:h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA - Simple on mobile */}
      <section className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 border-t border-zinc-800/50">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3 sm:mb-4">
            ¿Preguntas?
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 mb-6 sm:mb-8">
            Contacta con nosotros
          </p>
          <a
            href="mailto:VNR.IAsolutions@gmail.com"
            className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 text-white font-medium px-6 py-3.5 rounded-xl hover:bg-zinc-800 transition-colors"
          >
            Enviar email
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
