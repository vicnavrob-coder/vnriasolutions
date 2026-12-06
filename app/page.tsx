'use client';

import Link from 'next/link';

const products = [
  {
    name: '50 Prompts ChatGPT Profesionales',
    description: 'Prompts optimizados para marketing, ventas, productividad y estrategia.',
    price: 19,
    originalPrice: 39,
    discount: 52,
    features: [
      '10 prompts de Marketing y Copywriting',
      '10 prompts de Redes Sociales',
      '10 prompts de Emails y Ventas',
      '10 prompts de Productividad',
      '10 prompts de Análisis y Estrategia',
    ],
    stripeLink: 'https://buy.stripe.com/9B6bJ12ea2kWglUeTU5wI02',
    tag: 'Más vendido',
    color: 'blue',
  },
];

const testimonials = [
  {
    text: 'Los prompts de marketing me ahorraron 5 horas a la semana. El ROI fue inmediato.',
    author: 'María C.',
    role: 'Marketing Manager',
    initials: 'MC',
  },
  {
    text: 'Como freelancer, estos prompts son oro. Escribo propuestas y emails en minutos.',
    author: 'Jorge L.',
    role: 'Consultor',
    initials: 'JL',
  },
  {
    text: 'Pensé que sabía usar ChatGPT, pero estos prompts están a otro nivel.',
    author: 'Ana S.',
    role: 'CEO Startup',
    initials: 'AS',
  },
];

const articles = [
  {
    title: 'ChatGPT vs Claude 2026',
    description: 'Análisis detallado de las dos mejores IAs.',
    tag: 'Comparativa',
    emoji: '🤖',
    link: '/comparadores/chatgpt-vs-claude-2026.html',
  },
  {
    title: 'Claude para Programación',
    description: 'Aprende a usar Claude para escribir código.',
    tag: 'Tutorial',
    emoji: '💻',
    link: '/tutoriales/claude-programacion-2026.html',
  },
  {
    title: '50 Herramientas IA Gratis',
    description: 'Las mejores herramientas sin pagar.',
    tag: 'Guía',
    emoji: '🚀',
    link: '/herramientas/mejores-ia-gratis-2026.html',
  },
  {
    title: 'Guía Completa de Claude',
    description: 'Todo sobre Claude de Anthropic.',
    tag: 'Tutorial',
    emoji: '📚',
    link: '/blog/tutorial-claude-espanol.html',
  },
];

const tools = [
  { name: 'ChatGPT Plus', description: 'El chatbot más versátil.', emoji: '🤖', link: 'https://chat.openai.com' },
  { name: 'Claude Pro', description: 'El mejor para textos largos.', emoji: '💬', link: 'https://claude.ai' },
  { name: 'Notion AI', description: 'IA integrada en tu workspace.', emoji: '📝', link: 'https://notion.so' },
  { name: 'Copy.ai', description: 'Genera copy en segundos.', emoji: '✍️', link: 'https://copy.ai' },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      {/* Black Friday Banner */}
      <div className="fixed top-0 left-0 right-0 z-[200] bg-gradient-to-r from-red-600 to-amber-500 text-center py-3">
        <Link href="/ofertas/black-friday-2026.html" className="text-white font-bold text-sm hover:underline">
          🔥 BLACK FRIDAY: Hasta 70% OFF en TODO - Solo hasta el 1 Dic →
        </Link>
      </div>

      {/* Navigation */}
      <nav className="fixed top-10 left-0 right-0 z-[100] bg-zinc-950/80 backdrop-blur-xl border-b border-zinc-800">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold">
            VNR<span className="text-blue-500">.</span>IA
          </Link>
          <ul className="hidden md:flex gap-8">
            <li><Link href="#articulos" className="text-zinc-400 hover:text-white text-sm font-medium transition">Artículos</Link></li>
            <li><Link href="/cursos/mini-curso-chatgpt.html" className="text-zinc-400 hover:text-white text-sm font-medium transition">Curso</Link></li>
            <li><Link href="/mega-bundle.html" className="text-zinc-400 hover:text-white text-sm font-medium transition">Mega Bundle</Link></li>
            <li><Link href="/servicios.html" className="text-zinc-400 hover:text-white text-sm font-medium transition">Servicios</Link></li>
            <li><Link href="/tienda" className="text-zinc-400 hover:text-white text-sm font-medium transition">Tienda</Link></li>
            <li><Link href="/noticias" className="text-zinc-400 hover:text-white text-sm font-medium transition">Noticias</Link></li>
          </ul>
          <Link
            href="/mega-bundle.html"
            className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition"
          >
            MEGA BUNDLE -40%
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-48 pb-24 px-6 relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[600px] bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="inline-flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-full text-sm text-zinc-400 mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            BLACK FRIDAY: Mega Bundle Todo Incluido €147
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold leading-tight mb-6 tracking-tight">
            Domina la{' '}
            <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Inteligencia Artificial
            </span>
          </h1>
          <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-10">
            Aprende a usar ChatGPT y Claude como un profesional. Tutoriales, prompts y herramientas para multiplicar tu productividad.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              href="/mega-bundle.html"
              className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-transform"
            >
              Ver Mega Bundle - €147 →
            </Link>
            <Link
              href="/cursos/mini-curso-chatgpt.html"
              className="bg-zinc-900 border border-zinc-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-zinc-800 transition"
            >
              Mini-Curso €97
            </Link>
            <Link
              href="#articulos"
              className="bg-zinc-900 border border-zinc-700 text-white px-8 py-4 rounded-lg font-semibold hover:bg-zinc-800 transition"
            >
              Ver Tutoriales Gratis
            </Link>
          </div>
        </div>
      </section>

      {/* Product: 50 Prompts */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/50 border border-zinc-800 rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
            <div className="relative">
              <span className="inline-block bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded uppercase tracking-wide mb-4">
                Más vendido
              </span>
              <h2 className="text-3xl font-bold mb-4">50 Prompts ChatGPT Profesionales</h2>
              <p className="text-zinc-400 mb-6">
                Prompts optimizados para marketing, ventas, productividad y estrategia. Usados por profesionales que facturan más de 6 cifras.
              </p>
              <ul className="space-y-3 mb-8">
                {products[0].features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300">
                    <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-5xl font-extrabold">19€</span>
                <span className="text-xl text-zinc-500 line-through">39€</span>
                <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">-52%</span>
              </div>
              <a
                href="https://buy.stripe.com/9B6bJ12ea2kWglUeTU5wI02"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-lg font-bold transition"
              >
                Comprar Ahora →
              </a>
            </div>
            <div className="flex justify-center">
              <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-6 w-full max-w-sm">
                <div className="flex gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                  <div className="w-3 h-3 rounded-full bg-zinc-700" />
                </div>
                <div className="space-y-3">
                  <div className="h-3 bg-zinc-800 rounded w-full" />
                  <div className="h-3 bg-zinc-800 rounded w-4/5" />
                  <div className="h-3 bg-zinc-800 rounded w-3/5" />
                  <div className="h-3 bg-zinc-800 rounded w-5/6" />
                  <div className="h-3 bg-zinc-800 rounded w-2/3" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mega Bundle */}
      <section className="py-16 px-6 bg-gradient-to-b from-amber-950/30 to-zinc-950 border-y-2 border-amber-500/30">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-amber-950/50 to-zinc-900 border-2 border-amber-500 rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wide mb-4 animate-pulse">
                BLACK FRIDAY -40%
              </span>
              <h2 className="text-3xl font-bold mb-4">MEGA BUNDLE: Todo Incluido</h2>
              <p className="text-zinc-400 mb-6">
                El pack definitivo para dominar ChatGPT. Mini-curso + 150 prompts + bonuses exclusivos. Todo por menos del precio del curso solo.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Mini-Curso 7 Días (valor €97)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  150 Prompts Premium (valor €47)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Checklist IA Negocios (valor €50)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  + 50 Prompts Exclusivos + Templates Notion
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Acceso VIP + Soporte Prioritario
                </li>
              </ul>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-5xl font-extrabold text-amber-500">€147</span>
                <span className="text-xl text-zinc-500 line-through">€244</span>
                <span className="bg-amber-500 text-black text-xs font-bold px-2 py-1 rounded">AHORRAS €97</span>
              </div>
              <a
                href="https://buy.stripe.com/9B6cN5g503p0glU1345wI05"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-10 py-5 rounded-lg font-bold text-lg hover:scale-105 transition-transform"
              >
                Obtener Mega Bundle Ahora →
              </a>
              <p className="text-zinc-500 text-sm mt-3">Garantía 30 días - Sin riesgo</p>
            </div>
            <div className="flex justify-center">
              <div className="bg-zinc-950 border border-amber-500/50 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">🎁</div>
                <div className="text-3xl font-extrabold text-amber-500 mb-2">TODO</div>
                <div className="text-zinc-400 mb-6">incluido por €147</div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="bg-amber-500 text-black px-3 py-1 rounded text-xs font-bold">Curso</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded text-xs font-bold">150 Prompts</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded text-xs font-bold">Bonuses</span>
                  <span className="bg-amber-500 text-black px-3 py-1 rounded text-xs font-bold">VIP</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mini-Curso */}
      <section className="py-16 px-6 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-green-950/50 to-zinc-900 border-2 border-green-500 rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-green-500 text-black text-xs font-bold px-3 py-1 rounded uppercase tracking-wide mb-4">
                Formación completa
              </span>
              <h2 className="text-3xl font-bold mb-4">Mini-Curso: Domina ChatGPT en 7 Días</h2>
              <p className="text-zinc-400 mb-6">
                De cero a experto en una semana. 7 lecciones en video, ejercicios prácticos y certificado de finalización.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  7 lecciones en video (4+ horas)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Ejercicios prácticos diarios
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Proyecto final real
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Certificado de finalización
                </li>
              </ul>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-5xl font-extrabold text-green-500">€97</span>
                <span className="text-xl text-zinc-500 line-through">€197</span>
                <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">-51%</span>
              </div>
              <a
                href="https://buy.stripe.com/14A4gz7yu0cO8Ts8vw5wI04"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black px-8 py-4 rounded-lg font-bold transition"
              >
                Empezar Mini-Curso →
              </a>
            </div>
            <div className="flex justify-center">
              <div className="bg-zinc-950 border border-green-500/50 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">🎓</div>
                <div className="text-3xl font-extrabold text-green-500 mb-2">7 Días</div>
                <div className="text-zinc-400">De cero a experto</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bundle Premium */}
      <section className="py-16 px-6 bg-gradient-to-b from-indigo-950/30 to-zinc-950 border-y border-indigo-500/30">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-indigo-950/50 to-zinc-900 border-2 border-indigo-500 rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-red-600 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wide mb-4">
                Oferta especial
              </span>
              <h2 className="text-3xl font-bold mb-4">Bundle Premium: 150 Prompts</h2>
              <p className="text-zinc-400 mb-6">
                La colección completa. 10 categorías, 150 prompts profesionales para dominar cualquier tarea con IA.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Productividad y Organización (15 prompts)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Escritura y Contenido (15 prompts)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Negocios y Estrategia (15 prompts)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Programación y Desarrollo (15 prompts)
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  + 6 categorías más (Marketing, Aprendizaje, Creatividad...)
                </li>
              </ul>
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-5xl font-extrabold">47€</span>
                <span className="text-xl text-zinc-500 line-through">97€</span>
                <span className="bg-green-500 text-black text-xs font-bold px-2 py-1 rounded">-52%</span>
              </div>
              <a
                href="https://buy.stripe.com/aFaaEXdWS3p07Po3bc5wI03"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-8 py-4 rounded-lg font-bold transition hover:opacity-90"
              >
                Comprar Bundle Premium →
              </a>
              <p className="text-zinc-500 text-sm mt-3">3x más contenido por menos de 2.5x el precio</p>
            </div>
            <div className="flex justify-center">
              <div className="bg-zinc-950 border border-indigo-500/50 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">📚</div>
                <div className="text-4xl font-extrabold text-indigo-500 mb-2">150</div>
                <div className="text-zinc-400 mb-6">Prompts Profesionales</div>
                <div className="flex flex-wrap gap-2 justify-center">
                  <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-xs">Productividad</span>
                  <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-xs">Negocios</span>
                  <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-xs">Código</span>
                  <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-xs">Marketing</span>
                  <span className="bg-zinc-800 text-zinc-300 px-3 py-1 rounded text-xs">+6 más</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section id="articulos" className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Tutoriales y Guías</h2>
            <p className="text-zinc-400">Contenido práctico para dominar las mejores herramientas de IA</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {articles.map((article, i) => (
              <Link
                key={i}
                href={article.link}
                className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-blue-500 hover:-translate-y-1 transition-all group"
              >
                <div className="h-40 bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-5xl">
                  {article.emoji}
                </div>
                <div className="p-6">
                  <span className="inline-block bg-zinc-800 text-blue-400 text-xs font-semibold px-2 py-1 rounded uppercase mb-3">
                    {article.tag}
                  </span>
                  <h3 className="font-semibold mb-2 group-hover:text-blue-400 transition">{article.title}</h3>
                  <p className="text-zinc-400 text-sm mb-4">{article.description}</p>
                  <span className="text-blue-400 text-sm font-semibold">Leer artículo →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-6 bg-zinc-900/50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Lo que dicen los profesionales</h2>
            <p className="text-zinc-400">Resultados reales de personas que usan nuestros prompts</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-8">
                <div className="text-amber-400 mb-4 tracking-wider">★★★★★</div>
                <blockquote className="text-zinc-300 mb-6 leading-relaxed">"{t.text}"</blockquote>
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center font-semibold text-sm">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-semibold">{t.author}</div>
                    <div className="text-zinc-500 text-sm">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tools */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Herramientas Recomendadas</h2>
            <p className="text-zinc-400">Las IAs que usamos y recomendamos</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {tools.map((tool, i) => (
              <div key={i} className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition">
                <div className="text-4xl mb-4">{tool.emoji}</div>
                <h3 className="font-semibold mb-2">{tool.name}</h3>
                <p className="text-zinc-400 text-sm mb-4">{tool.description}</p>
                <a href={tool.link} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm font-medium hover:underline">
                  Probar gratis →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparadores */}
      <section className="py-20 px-6 bg-zinc-900/50 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Comparadores Útiles</h2>
            <p className="text-zinc-400">Encuentra las mejores herramientas para tu negocio</p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            <Link href="/comparadores/mejor-hosting-2026.html" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition group">
              <div className="text-4xl mb-4">🌐</div>
              <h3 className="font-semibold mb-2 group-hover:text-blue-400 transition">Mejor Hosting 2026</h3>
              <p className="text-zinc-400 text-sm mb-4">Comparativa de los 8 mejores hostings. Desde 2.99€/mes.</p>
              <span className="text-blue-400 text-sm font-medium">Ver comparativa →</span>
            </Link>
            <Link href="/comparadores/mejor-vpn-2026.html" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition group">
              <div className="text-4xl mb-4">🔒</div>
              <h3 className="font-semibold mb-2 group-hover:text-blue-400 transition">Mejor VPN 2026</h3>
              <p className="text-zinc-400 text-sm mb-4">Protege tu privacidad. Las 5 mejores VPNs analizadas.</p>
              <span className="text-blue-400 text-sm font-medium">Ver comparativa →</span>
            </Link>
            <Link href="/herramientas-ia.html" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition group">
              <div className="text-4xl mb-4">🤖</div>
              <h3 className="font-semibold mb-2 group-hover:text-blue-400 transition">Herramientas IA</h3>
              <p className="text-zinc-400 text-sm mb-4">Las mejores IAs para escritura, imágenes y productividad.</p>
              <span className="text-blue-400 text-sm font-medium">Ver herramientas →</span>
            </Link>
            <Link href="/servicios.html" className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-zinc-600 transition group">
              <div className="text-4xl mb-4">💼</div>
              <h3 className="font-semibold mb-2 group-hover:text-blue-400 transition">Consultoría IA</h3>
              <p className="text-zinc-400 text-sm mb-4">Implementamos IA en tu empresa. Chatbots, automatización.</p>
              <span className="text-blue-400 text-sm font-medium">Ver servicios →</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Services B2B */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-purple-950/50 to-zinc-900 border-2 border-purple-500 rounded-2xl p-8 md:p-12 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block bg-purple-500 text-white text-xs font-bold px-3 py-1 rounded uppercase tracking-wide mb-4">
                Para empresas
              </span>
              <h2 className="text-3xl font-bold mb-4">Implementa IA en tu Negocio</h2>
              <p className="text-zinc-400 mb-6">
                Chatbots, automatización, análisis de datos. Soluciones personalizadas para maximizar tu productividad.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Chatbot IA personalizado desde €497
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Automatización de procesos desde €297
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Formación para equipos desde €150/h
                </li>
                <li className="flex items-center gap-3 text-zinc-300">
                  <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  Consulta gratuita de 15 minutos
                </li>
              </ul>
              <Link
                href="/servicios.html"
                className="inline-flex items-center gap-2 bg-purple-500 hover:bg-purple-400 text-white px-8 py-4 rounded-lg font-bold transition"
              >
                Solicitar Consulta Gratis →
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="bg-zinc-950 border border-purple-500/50 rounded-xl p-8 text-center">
                <div className="text-6xl mb-4">🚀</div>
                <div className="text-2xl font-extrabold mb-2">+200%</div>
                <div className="text-zinc-400">Productividad promedio</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-6 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Recibe recursos gratis cada semana</h2>
          <p className="text-zinc-400 mb-8">Tutoriales, prompts y herramientas directamente en tu email</p>
          <form action="https://formspree.io/f/xwpevpvr" method="POST" className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              name="email"
              placeholder="tu@email.com"
              required
              className="flex-1 bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
            />
            <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white px-6 py-3 rounded-lg font-bold transition">
              Suscribirme
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-zinc-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center gap-6">
            <Link href="/mega-bundle.html" className="text-zinc-400 hover:text-white text-sm transition">Mega Bundle</Link>
            <Link href="/cursos/mini-curso-chatgpt.html" className="text-zinc-400 hover:text-white text-sm transition">Curso</Link>
            <Link href="/recursos.html" className="text-zinc-400 hover:text-white text-sm transition">Recursos Gratis</Link>
            <Link href="/faq.html" className="text-zinc-400 hover:text-white text-sm transition">FAQ</Link>
            <Link href="/calculadora-roi.html" className="text-zinc-400 hover:text-white text-sm transition">Calculadora ROI</Link>
            <Link href="/servicios.html" className="text-zinc-400 hover:text-white text-sm transition">Servicios B2B</Link>
            <Link href="/tienda" className="text-zinc-400 hover:text-white text-sm transition">Tienda</Link>
            <Link href="/referidos.html" className="text-zinc-400 hover:text-white text-sm transition">Programa Referidos</Link>
          </div>
          <p className="text-zinc-500 text-sm">© 2026 VNR IA Solutions</p>
        </div>
      </footer>

      {/* WhatsApp Button */}
      <a
        href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta%20sobre%20los%20productos%20de%20VNR%20IA%20Solutions"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </div>
  );
}
