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
    emoji: '🤖',
  },
  {
    slug: 'claude-programacion-tutorial-2026',
    title: 'Cómo Usar Claude para Programación: Tutorial Paso a Paso',
    description: 'Guía completa para usar Claude en programación. Ejemplos prácticos, prompts optimizados y trucos de expertos.',
    date: '2026-11-23',
    readTime: '10 min',
    category: 'Tutoriales',
    emoji: '💻',
  },
  {
    slug: 'mejores-herramientas-ia-gratis-2026',
    title: 'Mejores Herramientas IA Gratis 2026 (Top 50)',
    description: 'Las 50 mejores herramientas de inteligencia artificial gratuitas. Categorizado por uso: texto, imagen, video, productividad y más.',
    date: '2026-11-23',
    readTime: '15 min',
    category: 'Recursos',
    emoji: '🚀',
  },
  {
    slug: 'tutorial-claude-espanol-guia-completa-2026',
    title: 'Tutorial Claude en Español: Guía Completa 2026',
    description: 'Todo lo que necesitas saber sobre Claude de Anthropic. Desde principiante hasta avanzado, con ejemplos prácticos.',
    date: '2026-11-08',
    readTime: '14 min',
    category: 'Tutoriales',
    emoji: '📚',
  },
];

export default function BlogPage() {
  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Blog de Inteligencia Artificial
          </h1>
          <p className="text-xl text-zinc-400">
            Tutoriales, comparativas y guías sobre IA en español
          </p>
        </header>

        {/* Articles Grid */}
        <div className="grid gap-6">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/blog/${article.slug}`}
              className="bg-zinc-900 border border-zinc-800 rounded-xl p-6 hover:border-blue-500 transition group"
            >
              <div className="flex justify-between items-start mb-3">
                <span className="text-sm font-medium text-purple-400 bg-purple-500/20 px-3 py-1 rounded-full">
                  {article.category}
                </span>
                <span className="text-sm text-zinc-500">
                  {article.readTime} lectura
                </span>
              </div>

              <div className="flex items-start gap-4">
                <span className="text-4xl">{article.emoji}</span>
                <div className="flex-1">
                  <h2 className="text-xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
                    {article.title}
                  </h2>
                  <p className="text-zinc-400 mb-4">
                    {article.description}
                  </p>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-zinc-500">
                      {new Date(article.date).toLocaleDateString('es-ES', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                    <span className="text-blue-400 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center">
                      Leer artículo →
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/50 rounded-2xl p-8">
            <h2 className="text-2xl font-bold text-white mb-4">
              ¿Quieres dominar ChatGPT y Claude?
            </h2>
            <p className="mb-6 text-zinc-300">
              Consigue nuestros prompts profesionales y empieza a usar la IA como un experto.
            </p>
            <Link
              href="/tienda"
              className="inline-block bg-gradient-to-r from-purple-500 to-blue-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Ver Productos →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
