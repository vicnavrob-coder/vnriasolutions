import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Blog de IA | VNR IA Solutions',
  description: 'Artículos, tutoriales y guías sobre inteligencia artificial, ChatGPT, Claude y las mejores herramientas de IA en español.',
  keywords: 'blog ia, inteligencia artificial, chatgpt, claude, tutoriales ia, herramientas ia',
};

const articles = [
  {
    slug: 'chatgpt-vs-claude-comparativa-2026',
    title: 'ChatGPT vs Claude: Comparativa Completa 2026',
    description: 'Análisis detallado comparando ChatGPT y Claude. Descubre cuál es mejor para programación, escritura, análisis y más.',
    date: '2026-11-08',
    readTime: '12 min',
    category: 'Comparativas',
  },
  {
    slug: 'claude-programacion-tutorial-2026',
    title: 'Cómo Usar Claude para Programación: Tutorial Paso a Paso',
    description: 'Guía completa para usar Claude en programación. Ejemplos prácticos, prompts optimizados y trucos de expertos.',
    date: '2026-11-23',
    readTime: '10 min',
    category: 'Tutoriales',
  },
  {
    slug: 'mejores-herramientas-ia-gratis-2026',
    title: 'Mejores Herramientas IA Gratis 2026 (Top 50)',
    description: 'Las 50 mejores herramientas de inteligencia artificial gratuitas. Categorizado por uso: texto, imagen, video, productividad y más.',
    date: '2026-11-23',
    readTime: '15 min',
    category: 'Recursos',
  },
  {
    slug: 'tutorial-claude-espanol-guia-completa-2026',
    title: 'Tutorial Claude en Español: Guía Completa 2026',
    description: 'Todo lo que necesitas saber sobre Claude de Anthropic. Desde principiante hasta avanzado, con ejemplos prácticos.',
    date: '2026-11-08',
    readTime: '14 min',
    category: 'Tutoriales',
  },
];

const categoryColors: Record<string, string> = {
  Comparativas: 'bg-blue-50 text-blue-700',
  Tutoriales: 'bg-emerald-50 text-emerald-700',
  Recursos: 'bg-purple-50 text-purple-700',
};

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="bg-gradient-to-b from-slate-50 to-white py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-block text-sm font-medium text-blue-600 mb-4">
            Recursos gratuitos
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
            Blog de Inteligencia Artificial
          </h1>
          <p className="text-lg text-slate-600">
            Tutoriales, comparativas y guías sobre IA en español
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 sm:py-16 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid gap-6">
            {articles.map((article) => (
              <Link
                key={article.slug}
                href={`/blog/${article.slug}`}
                className="bg-white border border-slate-200 rounded-xl p-6 hover:shadow-lg hover:border-slate-300 transition-all group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className={`text-xs font-semibold px-3 py-1 rounded ${categoryColors[article.category] || 'bg-slate-100 text-slate-600'}`}>
                    {article.category}
                  </span>
                  <span className="text-sm text-slate-500">
                    {article.readTime} lectura
                  </span>
                </div>

                <h2 className="text-xl font-semibold text-slate-900 mb-2 group-hover:text-blue-600 transition">
                  {article.title}
                </h2>
                <p className="text-slate-600 mb-4">
                  {article.description}
                </p>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    {new Date(article.date).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  <span className="text-blue-600 font-medium inline-flex items-center gap-1 group-hover:gap-2 transition-all">
                    Leer artículo
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 sm:px-6 bg-slate-900">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-xl sm:text-2xl font-bold text-white mb-4">
            ¿Quieres dominar ChatGPT y Claude?
          </h2>
          <p className="text-slate-300 mb-6">
            Consigue nuestros prompts profesionales y empieza a usar la IA como un experto.
          </p>
          <Link
            href="/tienda"
            className="inline-flex items-center gap-2 bg-white text-slate-900 font-medium px-6 py-3 rounded-lg hover:bg-slate-100 transition-colors"
          >
            Ver Productos
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
