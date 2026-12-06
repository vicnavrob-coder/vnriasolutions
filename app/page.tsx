'use client';

import Link from 'next/link';
import BuyButton from '@/components/BuyButton';

const categories = [
  {
    name: 'Prompts Profesionales',
    description: 'Plantillas optimizadas para ChatGPT y Claude',
    href: '/tienda?categoria=prompts',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
      </svg>
    ),
  },
  {
    name: 'Cursos y Formación',
    description: 'Aprende a dominar la IA paso a paso',
    href: '/tienda?categoria=cursos',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
  {
    name: 'Accesorios Tech',
    description: 'Hardware profesional con envío a Europa',
    href: '/tienda/accesorios',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    name: 'Ebooks y Guías',
    description: 'Recursos descargables en PDF',
    href: '/tienda?categoria=ebooks',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
      </svg>
    ),
  },
];

const featuredProducts = [
  {
    slug: 'mega-bundle-todo-incluido',
    name: 'Pack Completo IA',
    subtitle: 'Curso + 150 Prompts + Recursos adicionales',
    price: 147,
    originalPrice: 244,
    tag: 'Mejor valor',
  },
  {
    slug: 'mini-curso-chatgpt-7-dias',
    name: 'Curso ChatGPT 7 Días',
    subtitle: 'Formación intensiva de cero a avanzado',
    price: 97,
    originalPrice: 197,
    tag: 'Popular',
  },
  {
    slug: '150-prompts-premium',
    name: '150 Prompts Premium',
    subtitle: 'Colección profesional en 10 categorías',
    price: 47,
    originalPrice: 97,
    tag: null,
  },
  {
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts Esenciales',
    subtitle: 'Pack inicial para comenzar',
    price: 19,
    originalPrice: 39,
    tag: 'Starter',
  },
];

const stats = [
  { value: '500+', label: 'Clientes satisfechos' },
  { value: '150+', label: 'Prompts profesionales' },
  { value: '4.9/5', label: 'Valoración media' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative py-24 lg:py-32 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium text-blue-400 tracking-wide uppercase mb-4">
            Productos digitales de Inteligencia Artificial
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-white leading-tight mb-6 tracking-tight">
            Herramientas para dominar
            <br />
            <span className="text-zinc-400">ChatGPT y Claude</span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Prompts optimizados, cursos estructurados y recursos prácticos para
            profesionales que quieren multiplicar su productividad con IA.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/tienda"
              className="bg-white text-zinc-900 px-8 py-3.5 rounded-lg font-medium hover:bg-zinc-100 transition-colors"
            >
              Explorar productos
            </Link>
            <Link
              href="/blog"
              className="border border-zinc-700 text-white px-8 py-3.5 rounded-lg font-medium hover:bg-zinc-900 transition-colors"
            >
              Leer artículos
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-800/50 py-12 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-3 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-2xl md:text-3xl font-semibold text-white mb-1">{stat.value}</div>
                <div className="text-sm text-zinc-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-white mb-3">Explora por categoría</h2>
            <p className="text-zinc-400">Encuentra exactamente lo que necesitas</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                href={cat.href}
                className="group p-6 bg-zinc-900/50 border border-zinc-800/50 rounded-xl hover:border-zinc-700 hover:bg-zinc-900 transition-all"
              >
                <div className="text-zinc-400 group-hover:text-blue-400 transition-colors mb-4">
                  {cat.icon}
                </div>
                <h3 className="font-medium text-white mb-1">{cat.name}</h3>
                <p className="text-sm text-zinc-500">{cat.description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-6 bg-zinc-900/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-white mb-3">Productos destacados</h2>
            <p className="text-zinc-400">Los recursos más valorados por nuestros clientes</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.slug}
                className="bg-zinc-900 border border-zinc-800/50 rounded-xl overflow-hidden hover:border-zinc-700 transition-colors"
              >
                <div className="p-6">
                  {product.tag && (
                    <span className="inline-block text-xs font-medium text-blue-400 bg-blue-400/10 px-2.5 py-1 rounded mb-4">
                      {product.tag}
                    </span>
                  )}
                  {!product.tag && <div className="h-7 mb-4" />}

                  <h3 className="font-medium text-white mb-2">{product.name}</h3>
                  <p className="text-sm text-zinc-500 mb-6 min-h-[40px]">{product.subtitle}</p>

                  <div className="flex items-baseline gap-2 mb-5">
                    <span className="text-2xl font-semibold text-white">€{product.price}</span>
                    <span className="text-sm text-zinc-500 line-through">€{product.originalPrice}</span>
                  </div>

                  <BuyButton
                    productSlug={product.slug}
                    className="w-full py-3 rounded-lg font-medium text-sm bg-zinc-800 text-white hover:bg-zinc-700 transition-colors"
                  >
                    Comprar ahora
                  </BuyButton>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/tienda"
              className="inline-flex items-center gap-2 text-zinc-400 hover:text-white font-medium transition-colors"
            >
              Ver todos los productos
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Tech Accessories Banner */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="group block bg-zinc-900 border border-zinc-800/50 rounded-2xl p-8 md:p-12 hover:border-zinc-700 transition-colors"
          >
            <div className="flex flex-col md:flex-row md:items-center gap-6">
              <div className="flex-1">
                <span className="inline-block text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2.5 py-1 rounded mb-4">
                  Productos físicos
                </span>
                <h2 className="text-2xl font-semibold text-white mb-3">Accesorios Tech</h2>
                <p className="text-zinc-400 mb-4 max-w-lg">
                  Teclados, webcams, auriculares y más. Hardware profesional seleccionado
                  con envío directo a toda Europa.
                </p>
                <span className="inline-flex items-center gap-2 text-white font-medium group-hover:gap-3 transition-all">
                  Ver catálogo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </span>
              </div>
              <div className="flex-shrink-0 text-zinc-700 group-hover:text-zinc-600 transition-colors">
                <svg className="w-24 h-24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={0.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 border-t border-zinc-800/50">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-semibold text-white mb-4">
            ¿Tienes preguntas?
          </h2>
          <p className="text-zinc-400 mb-8">
            Contacta con nosotros y te ayudaremos a encontrar el recurso adecuado.
          </p>
          <a
            href="mailto:VNR.IAsolutions@gmail.com"
            className="inline-flex items-center gap-2 text-white font-medium hover:text-blue-400 transition-colors"
          >
            VNR.IAsolutions@gmail.com
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </section>
    </div>
  );
}
