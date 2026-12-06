import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Noticias de IA | VNR IA Solutions',
  description: 'Las últimas noticias y tendencias en inteligencia artificial. Mantente al día con ChatGPT, Claude, Midjourney y más.',
  openGraph: {
    title: 'Noticias de IA | VNR IA Solutions',
    description: 'Las últimas noticias en inteligencia artificial',
    type: 'website',
  },
};

const trendingNews = [
  {
    id: 1,
    title: 'GPT-5 se filtra: OpenAI prepara el modelo más potente de la historia',
    category: 'OpenAI',
    hot: true,
    time: 'Hace 2 horas',
    link: '/blog/chatgpt-vs-claude-comparativa-2026',
  },
  {
    id: 2,
    title: 'Claude 4 supera a GPT-4 en razonamiento matemático',
    category: 'Anthropic',
    hot: true,
    time: 'Hace 4 horas',
    link: '/blog/tutorial-claude-espanol-guia-completa-2026',
  },
  {
    id: 3,
    title: 'Midjourney V7: imágenes fotorrealistas indistinguibles de fotos reales',
    category: 'Imágenes IA',
    hot: false,
    time: 'Hace 6 horas',
    link: '/blog/mejores-herramientas-ia-gratis-2026',
  },
  {
    id: 4,
    title: 'Google Gemini 2.0 ya disponible gratis para todos',
    category: 'Google',
    hot: true,
    time: 'Hace 8 horas',
    link: '/blog/mejores-herramientas-ia-gratis-2026',
  },
  {
    id: 5,
    title: 'Sora de OpenAI genera videos de 1 minuto en calidad 4K',
    category: 'Video IA',
    hot: false,
    time: 'Hace 10 horas',
    link: '/blog/mejores-herramientas-ia-gratis-2026',
  },
  {
    id: 6,
    title: 'Europa aprueba regulación IA: lo que cambia para usuarios',
    category: 'Regulación',
    hot: false,
    time: 'Hace 12 horas',
    link: '/blog/mejores-herramientas-ia-gratis-2026',
  },
];

const articles = [
  {
    slug: 'chatgpt-vs-claude-comparativa-2026',
    title: 'ChatGPT vs Claude 2026: ¿Cuál elegir?',
    excerpt: 'Comparativa completa actualizada de los dos gigantes de la IA',
    category: 'Comparativas',
    readTime: '8 min',
  },
  {
    slug: 'mejores-herramientas-ia-gratis-2026',
    title: 'Top 50 Herramientas IA Gratis',
    excerpt: 'Las mejores herramientas de IA sin pagar un euro',
    category: 'Recursos',
    readTime: '12 min',
  },
  {
    slug: 'claude-programacion-tutorial-2026',
    title: 'Programar con Claude: Guía Completa',
    excerpt: 'Aprende a usar Claude para código como un pro',
    category: 'Tutoriales',
    readTime: '10 min',
  },
];

const categoryColors: Record<string, string> = {
  OpenAI: 'bg-emerald-50 text-emerald-700',
  Anthropic: 'bg-blue-50 text-blue-700',
  'Imágenes IA': 'bg-purple-50 text-purple-700',
  Google: 'bg-red-50 text-red-700',
  'Video IA': 'bg-orange-50 text-orange-700',
  Regulación: 'bg-slate-100 text-slate-700',
  Comparativas: 'bg-blue-50 text-blue-700',
  Tutoriales: 'bg-emerald-50 text-emerald-700',
  Recursos: 'bg-purple-50 text-purple-700',
};

export default function NoticiasPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-5 gap-8 items-center">
            {/* Main Story */}
            <div className="lg:col-span-3 text-center lg:text-left">
              <span className="inline-block text-xs font-semibold text-red-600 bg-red-50 px-3 py-1 rounded mb-4">
                Actualidad IA
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 mb-4 leading-tight">
                La IA revoluciona 2026
              </h1>
              <p className="text-lg text-slate-600 mb-6">
                Las últimas novedades en inteligencia artificial, herramientas gratis y tutoriales para aprovechar la tecnología que está cambiando el mundo.
              </p>
              <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                <Link
                  href="/blog"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition"
                >
                  Ver Artículos
                </Link>
                <Link
                  href="/tienda"
                  className="bg-white border border-slate-300 text-slate-700 px-6 py-3 rounded-lg font-medium hover:bg-slate-50 transition"
                >
                  Ver Productos
                </Link>
              </div>
            </div>

            {/* Stats Card */}
            <div className="lg:col-span-2">
              <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-4">Tendencias IA 2026</h3>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">ChatGPT</span>
                    <span className="text-sm font-medium text-emerald-600">+45% uso</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Claude</span>
                    <span className="text-sm font-medium text-blue-600">+236% crecimiento</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '65%' }}></div>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Gemini</span>
                    <span className="text-sm font-medium text-orange-600">+120% adopción</span>
                  </div>
                  <div className="w-full bg-slate-100 rounded-full h-2">
                    <div className="bg-orange-500 h-2 rounded-full" style={{ width: '50%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending News */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Trending en IA
            </h2>
            <span className="text-sm text-slate-500">Actualizado cada hora</span>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingNews.map((news) => (
              <Link
                key={news.id}
                href={news.link}
                className="bg-white border border-slate-200 rounded-xl p-5 hover:shadow-lg hover:border-slate-300 transition-all group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded ${categoryColors[news.category] || 'bg-slate-100 text-slate-600'}`}>
                    {news.category}
                  </span>
                  {news.hot && (
                    <span className="text-xs font-semibold text-red-600 bg-red-50 px-2.5 py-1 rounded">
                      HOT
                    </span>
                  )}
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition mb-3 line-clamp-2">
                  {news.title}
                </h3>
                <span className="text-sm text-slate-500">{news.time}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Articles */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-50">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-900">
              Guías y Tutoriales
            </h2>
            <Link href="/blog" className="text-blue-600 hover:text-blue-700 font-medium transition">
              Ver todos →
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-slate-300 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-semibold px-2.5 py-1 rounded ${categoryColors[article.category] || 'bg-slate-100 text-slate-600'}`}>
                    {article.category}
                  </span>
                  <span className="text-xs text-slate-500">{article.readTime}</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-900 group-hover:text-blue-600 transition mb-2">
                  {article.title}
                </h3>
                <p className="text-slate-600 mb-4">{article.excerpt}</p>
                <span className="text-blue-600 font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all text-sm">
                  Leer artículo
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            ¿Quieres dominar la IA?
          </h2>
          <p className="text-slate-300 mb-6">
            Explora nuestros productos digitales: prompts profesionales, cursos y herramientas.
          </p>
          <Link
            href="/tienda"
            className="inline-flex items-center gap-2 bg-white text-slate-900 font-medium px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Ver Tienda
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Contact */}
      <section className="py-12 px-4 sm:px-6 border-t border-slate-200">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-slate-600 mb-4">
            ¿Tienes una noticia o quieres colaborar?
          </p>
          <a
            href="mailto:VNR.IAsolutions@gmail.com"
            className="text-blue-600 hover:text-blue-700 font-medium"
          >
            VNR.IAsolutions@gmail.com
          </a>
        </div>
      </section>
    </div>
  );
}
