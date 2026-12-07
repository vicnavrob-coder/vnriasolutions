import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Página no encontrada',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-12">
      <div className="text-center max-w-2xl">
        {/* 404 Badge */}
        <div className="inline-block mb-6">
          <span className="text-8xl sm:text-9xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            404
          </span>
        </div>

        {/* Message */}
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
          Ups, esta página no existe
        </h1>
        <p className="text-slate-600 mb-8 max-w-md mx-auto">
          Parece que el enlace esta roto o la pagina se ha movido.
          No te preocupes, aqui tienes nuestro mejor contenido.
        </p>

        {/* Primary CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Link
            href="/"
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:opacity-90 transition shadow-lg shadow-blue-500/25"
          >
            Ir al inicio
          </Link>
          <Link
            href="/tienda/accesorios"
            className="px-8 py-3 bg-slate-100 text-slate-800 font-semibold rounded-xl hover:bg-slate-200 transition"
          >
            Ver tienda tech
          </Link>
        </div>

        {/* Popular Content */}
        <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl p-6 sm:p-8 text-left">
          <h2 className="font-bold text-slate-900 mb-5 text-lg">
            Contenido mas visitado
          </h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <Link
              href="/comparadores/chatgpt-vs-claude-2026.html"
              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white transition"
            >
              <span className="text-2xl">🤖</span>
              <div>
                <span className="font-medium text-slate-900 group-hover:text-blue-600 transition">
                  ChatGPT vs Claude 2026
                </span>
                <p className="text-sm text-slate-500">Comparativa completa</p>
              </div>
            </Link>
            <Link
              href="/herramientas/mejores-ia-gratis-2026.html"
              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white transition"
            >
              <span className="text-2xl">🛠️</span>
              <div>
                <span className="font-medium text-slate-900 group-hover:text-blue-600 transition">
                  Herramientas IA gratis
                </span>
                <p className="text-sm text-slate-500">Top 50 actualizado</p>
              </div>
            </Link>
            <Link
              href="/tutoriales/claude-programacion-2026.html"
              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white transition"
            >
              <span className="text-2xl">💻</span>
              <div>
                <span className="font-medium text-slate-900 group-hover:text-blue-600 transition">
                  Claude para programar
                </span>
                <p className="text-sm text-slate-500">Tutorial paso a paso</p>
              </div>
            </Link>
            <Link
              href="/tienda/accesorios"
              className="group flex items-start gap-3 p-3 rounded-xl hover:bg-white transition"
            >
              <span className="text-2xl">🎧</span>
              <div>
                <span className="font-medium text-slate-900 group-hover:text-blue-600 transition">
                  Top 20 accesorios
                </span>
                <p className="text-sm text-slate-500">Productos de la semana</p>
              </div>
            </Link>
          </div>
        </div>

        {/* Help link */}
        <p className="text-sm text-slate-500 mt-8">
          ¿Necesitas ayuda?{' '}
          <a href="mailto:vnr.iasolutions@gmail.com" className="text-blue-600 hover:underline font-medium">
            Contactanos
          </a>
        </p>
      </div>
    </div>
  );
}
