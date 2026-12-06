'use client';

import Link from 'next/link';
import BuyButton from '@/components/BuyButton';

const products = [
  {
    slug: 'mega-bundle-todo-incluido',
    name: 'Pack Completo IA',
    description: 'Curso completo + 150 prompts profesionales + recursos adicionales. Todo lo que necesitas para dominar ChatGPT y Claude.',
    price: 147,
    originalPrice: 244,
    tag: 'Mejor valor',
    features: ['Curso 7 días', '150 prompts', 'Recursos extra', 'Soporte'],
  },
  {
    slug: 'mini-curso-chatgpt-7-dias',
    name: 'Curso ChatGPT 7 Días',
    description: 'Formación intensiva para dominar ChatGPT desde cero hasta nivel avanzado en una semana.',
    price: 97,
    originalPrice: 197,
    tag: 'Popular',
    features: ['7 lecciones', 'Ejercicios', 'Certificado', 'Acceso ilimitado'],
  },
  {
    slug: '150-prompts-premium',
    name: '150 Prompts Premium',
    description: 'Colección profesional de prompts en 10 categorías: productividad, marketing, ventas, código y más.',
    price: 47,
    originalPrice: 97,
    tag: null,
    features: ['10 categorías', 'Uso comercial', 'Actualizaciones', 'Ejemplos'],
  },
  {
    slug: '50-prompts-chatgpt-basicos',
    name: '50 Prompts Esenciales',
    description: 'Pack inicial perfecto para comenzar a usar ChatGPT de forma efectiva en tu día a día.',
    price: 19,
    originalPrice: 39,
    tag: 'Starter',
    features: ['5 categorías', 'Guía de uso', 'PDF descargable'],
  },
];

const benefits = [
  {
    title: 'Resultados inmediatos',
    description: 'Prompts probados y optimizados listos para usar desde el primer día.',
  },
  {
    title: 'Ahorra tiempo',
    description: 'Automatiza tareas repetitivas y multiplica tu productividad con IA.',
  },
  {
    title: 'Soporte incluido',
    description: 'Respuesta en 24h para resolver cualquier duda sobre los productos.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero - Clean and direct */}
      <section className="bg-gradient-to-b from-slate-50 to-white pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-blue-600 mb-4">
            Productos digitales de IA
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4 sm:mb-6">
            Herramientas profesionales para
            <br />
            <span className="text-blue-600">ChatGPT y Claude</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Prompts optimizados, cursos estructurados y recursos prácticos para profesionales y empresas.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="#productos"
              className="bg-blue-600 text-white px-8 py-3.5 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              Ver productos
            </a>
            <Link
              href="/tienda"
              className="bg-white border border-slate-300 text-slate-700 px-8 py-3.5 rounded-lg font-medium hover:bg-slate-50 transition-colors"
            >
              Explorar tienda
            </Link>
          </div>
        </div>
      </section>

      {/* Benefits bar */}
      <section className="border-y border-slate-200 bg-slate-50 py-8 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid sm:grid-cols-3 gap-6 sm:gap-8">
            {benefits.map((benefit) => (
              <div key={benefit.title} className="text-center sm:text-left">
                <h3 className="font-semibold text-slate-900 mb-1">{benefit.title}</h3>
                <p className="text-sm text-slate-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products - Main focus */}
      <section id="productos" className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Nuestros productos
            </h2>
            <p className="text-slate-600">
              Elige el que mejor se adapte a tus necesidades
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.slug}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-slate-300 transition-all flex flex-col"
              >
                {/* Tag */}
                <div className="mb-4 h-6">
                  {product.tag && (
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded ${
                      product.tag === 'Mejor valor'
                        ? 'bg-blue-100 text-blue-700'
                        : product.tag === 'Popular'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {product.tag}
                    </span>
                  )}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-slate-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 mb-4 flex-grow">
                  {product.description}
                </p>

                {/* Features */}
                <ul className="mb-5 space-y-1.5">
                  {product.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-slate-600">
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Price */}
                <div className="flex items-baseline gap-2 mb-4">
                  <span className="text-2xl font-bold text-slate-900">€{product.price}</span>
                  <span className="text-sm text-slate-400 line-through">€{product.originalPrice}</span>
                </div>

                {/* CTA */}
                <BuyButton
                  productSlug={product.slug}
                  className="w-full py-3 rounded-lg font-medium text-sm bg-slate-900 text-white hover:bg-slate-800 transition-colors"
                >
                  Comprar ahora
                </BuyButton>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Accessories banner */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <Link
            href="/tienda/accesorios"
            className="block bg-white border border-slate-200 rounded-xl p-6 sm:p-8 hover:shadow-md transition-shadow"
          >
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded mb-3 inline-block">
                  Productos físicos
                </span>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Accesorios Tech
                </h3>
                <p className="text-slate-600 mb-3">
                  Teclados, webcams, auriculares y más. Envío directo a Europa.
                </p>
                <span className="text-blue-600 font-medium inline-flex items-center gap-1">
                  Ver catálogo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8">
            ¿Por qué elegirnos?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">500+</div>
              <div className="text-slate-600">Clientes satisfechos</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">4.9/5</div>
              <div className="text-slate-600">Valoración media</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-600 mb-2">24h</div>
              <div className="text-slate-600">Soporte garantizado</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            ¿Tienes preguntas?
          </h2>
          <p className="text-slate-300 mb-6">
            Contacta con nuestro equipo y te ayudaremos a elegir el producto adecuado.
          </p>
          <a
            href="mailto:VNR.IAsolutions@gmail.com"
            className="inline-flex items-center gap-2 bg-white text-slate-900 font-medium px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors"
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
