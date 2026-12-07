import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="text-8xl font-bold text-slate-200 mb-4">404</div>
        <h1 className="text-2xl font-bold text-slate-900 mb-4">
          Página no encontrada
        </h1>
        <p className="text-slate-600 mb-8">
          Lo sentimos, la página que buscas no existe o ha sido movida.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="bg-gradient-to-r from-purple-600 to-violet-600 text-white font-medium px-6 py-3 rounded-lg hover:opacity-90 transition"
          >
            Ir al Inicio
          </Link>
          <Link
            href="/tienda"
            className="bg-slate-100 text-slate-700 font-medium px-6 py-3 rounded-lg hover:bg-slate-200 transition"
          >
            Ver Tienda
          </Link>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-200">
          <p className="text-sm text-slate-500 mb-4">Productos populares:</p>
          <div className="flex flex-wrap gap-2 justify-center">
            <Link href="/tienda/profesionales-ia" className="text-sm text-purple-600 hover:underline">
              Prompts Profesionales
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/tienda/accesorios" className="text-sm text-purple-600 hover:underline">
              Accesorios Tech
            </Link>
            <span className="text-slate-300">|</span>
            <Link href="/blog" className="text-sm text-purple-600 hover:underline">
              Blog IA
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
