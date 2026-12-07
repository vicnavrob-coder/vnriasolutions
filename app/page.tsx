'use client';

import Link from 'next/link';

// Accesorios destacados (productos físicos - PRINCIPAL)
const featuredAccessories = [
  {
    slug: 'teclado-mecanico-gaming-rgb',
    name: 'Teclado Mecánico Gaming RGB',
    description: 'Switches mecánicos, retroiluminación RGB personalizable, cable USB-C.',
    price: 49.99,
    image: '⌨️',
  },
  {
    slug: 'webcam-4k-ultra-hd-streaming',
    name: 'Webcam 4K Ultra HD',
    description: 'Resolución 4K, micrófono integrado, ideal para streaming y videollamadas.',
    price: 89.99,
    image: '📷',
  },
  {
    slug: 'auriculares-bluetooth-anc',
    name: 'Auriculares Bluetooth ANC',
    description: 'Cancelación de ruido activa, 30h batería, plegables y portátiles.',
    price: 79.99,
    image: '🎧',
  },
  {
    slug: 'hub-usb-c-7-en-1',
    name: 'Hub USB-C 7 en 1',
    description: 'HDMI 4K, USB 3.0, lector SD, carga PD 100W. Compatible Mac/PC.',
    price: 39.99,
    image: '🔌',
  },
];

const benefits = [
  {
    title: 'Envío a Europa',
    description: 'Entrega directa a tu puerta en 7-15 días laborables.',
  },
  {
    title: 'Calidad garantizada',
    description: 'Productos seleccionados y probados antes de enviar.',
  },
  {
    title: 'Soporte en español',
    description: 'Atención personalizada para resolver cualquier duda.',
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero - Accesorios Tech como principal */}
      <section className="bg-gradient-to-b from-emerald-50 to-white pt-8 pb-16 sm:pt-12 sm:pb-24 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-emerald-600 mb-4">
            Tienda de tecnología
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight mb-4 sm:mb-6">
            Accesorios Tech
            <br />
            <span className="text-emerald-600">para tu setup</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-8">
            Teclados, webcams, auriculares y más. Productos de calidad con envío directo a Europa.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/tienda/accesorios"
              className="bg-emerald-600 text-white px-8 py-3.5 rounded-lg font-medium hover:bg-emerald-700 transition-colors"
            >
              Ver accesorios
            </Link>
            <Link
              href="/tienda"
              className="bg-white border border-slate-300 text-slate-700 px-8 py-3.5 rounded-lg font-medium hover:bg-slate-50 transition-colors"
            >
              Todos los productos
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

      {/* Accesorios destacados - SECCIÓN PRINCIPAL */}
      <section id="accesorios" className="py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10 sm:mb-14">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
              Accesorios destacados
            </h2>
            <p className="text-slate-600">
              Los productos más populares de nuestra tienda
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredAccessories.map((product) => (
              <Link
                key={product.slug}
                href={`/tienda/accesorios/${product.slug}`}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-emerald-300 transition-all flex flex-col group"
              >
                {/* Image placeholder */}
                <div className="text-5xl mb-4 text-center group-hover:scale-110 transition-transform">
                  {product.image}
                </div>

                {/* Content */}
                <h3 className="text-lg font-semibold text-slate-900 mb-2 group-hover:text-emerald-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-sm text-slate-600 mb-4 flex-grow">
                  {product.description}
                </p>

                {/* Price */}
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-slate-900">€{product.price}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/tienda/accesorios"
              className="inline-flex items-center gap-2 bg-emerald-600 text-white font-medium px-8 py-3.5 rounded-lg hover:bg-emerald-700 transition-colors"
            >
              Ver todos los accesorios
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Categorías de accesorios */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8 text-center">
            Categorías
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link href="/tienda/accesorios" className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-2">⌨️</div>
              <div className="font-medium text-slate-900">Teclados</div>
            </Link>
            <Link href="/tienda/accesorios" className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-2">📷</div>
              <div className="font-medium text-slate-900">Webcams</div>
            </Link>
            <Link href="/tienda/accesorios" className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-2">🎧</div>
              <div className="font-medium text-slate-900">Audio</div>
            </Link>
            <Link href="/tienda/accesorios" className="bg-white border border-slate-200 rounded-xl p-6 text-center hover:shadow-md hover:border-emerald-300 transition-all">
              <div className="text-3xl mb-2">🔌</div>
              <div className="font-medium text-slate-900">Hubs y cables</div>
            </Link>
          </div>
        </div>
      </section>

      {/* Productos digitales - Sección secundaria */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-100 rounded-xl p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <span className="text-xs font-semibold text-blue-600 bg-blue-100 px-2.5 py-1 rounded mb-3 inline-block">
                  Productos digitales
                </span>
                <h3 className="text-xl font-semibold text-slate-900 mb-2">
                  Prompts y cursos de IA
                </h3>
                <p className="text-slate-600 mb-3">
                  Aprende a usar ChatGPT y Claude como un profesional. Prompts optimizados y cursos estructurados.
                </p>
                <Link
                  href="/tienda"
                  className="text-blue-600 font-medium inline-flex items-center gap-1 hover:text-blue-700"
                >
                  Ver productos digitales
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8">
            ¿Por qué comprar aquí?
          </h2>
          <div className="grid sm:grid-cols-3 gap-8">
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">🚚</div>
              <div className="font-semibold text-slate-900 mb-1">Envío Europa</div>
              <div className="text-sm text-slate-600">7-15 días laborables</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">✅</div>
              <div className="font-semibold text-slate-900 mb-1">Calidad verificada</div>
              <div className="text-sm text-slate-600">Productos seleccionados</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-emerald-600 mb-2">💬</div>
              <div className="font-semibold text-slate-900 mb-1">Soporte 24h</div>
              <div className="text-sm text-slate-600">En español</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-emerald-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            ¿Tienes preguntas?
          </h2>
          <p className="text-emerald-100 mb-6">
            Contacta con nosotros por WhatsApp o email y te ayudamos.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a
              href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta%20sobre%20un%20producto"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-green-600 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              WhatsApp
            </a>
            <a
              href="mailto:VNR.IAsolutions@gmail.com"
              className="inline-flex items-center justify-center gap-2 bg-white text-slate-900 font-medium px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors"
            >
              Enviar email
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
