import Link from 'next/link';
import SubscribeForm from './SubscribeForm';

export default function Footer() {
  return (
    <footer className="no-print bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_2fr] mb-10">
          <div>
            <Link href="/" className="text-xl font-bold text-slate-900 block">
              VNR<span className="text-teal-700">.IA</span>solutions
            </Link>
            <p className="mt-2 text-slate-500 text-sm leading-relaxed max-w-sm">
              Creamos software a medida, automatizaciones y soluciones de IA para el trabajo diario.
            </p>
            <div className="mt-5 max-w-md">
              <p className="text-sm font-semibold text-slate-900 mb-2">Newsletter + kit de 25 prompts gratis</p>
              <SubscribeForm source="footer" buttonLabel="Suscribirme" compact />
            </div>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div>
              <h4 className="font-medium text-slate-900 mb-3 text-sm">Aprende</h4>
              <div className="space-y-2.5 text-sm">
                <Link href="/blog" className="block text-slate-500 hover:text-slate-900">Guías</Link>
                <Link href="/noticias" className="block text-slate-500 hover:text-slate-900">Actualidad IA</Link>
                <Link href="/blog/chatgpt-vs-claude-comparativa-2026" className="block text-slate-500 hover:text-slate-900">ChatGPT vs Claude</Link>
                <Link href="/blog/mejores-herramientas-ia-gratis-2026" className="block text-slate-500 hover:text-slate-900">Herramientas IA gratis</Link>
                <Link href="/buscar" className="block text-slate-500 hover:text-slate-900">Buscar</Link>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 mb-3 text-sm">Tienda</h4>
              <div className="space-y-2.5 text-sm">
                <Link href="/tienda" className="block text-slate-500 hover:text-slate-900">Prompts y plantillas</Link>
                <Link href="/software" className="block text-slate-500 hover:text-slate-900">Software</Link>
                <Link href="/kit-gratis" className="block text-slate-500 hover:text-slate-900">Kit gratis</Link>
                <Link href="/cuenta" className="block text-slate-500 hover:text-slate-900">Mi cuenta y compras</Link>
              </div>
            </div>
            <div>
              <h4 className="font-medium text-slate-900 mb-3 text-sm">Ayuda</h4>
              <div className="space-y-2.5 text-sm">
                <Link href="/faq" className="block text-slate-500 hover:text-slate-900">Preguntas frecuentes</Link>
                <Link href="/legal/condiciones" className="block text-slate-500 hover:text-slate-900">Condiciones de compra</Link>
                <a href="mailto:VNR.IAsolutions@gmail.com" className="block text-slate-500 hover:text-slate-900">Email</a>
                <a href="https://wa.me/41799456000" target="_blank" rel="noopener noreferrer" className="block text-slate-500 hover:text-slate-900">WhatsApp</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-slate-200 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-xs sm:text-sm text-center sm:text-left">
            © {new Date().getFullYear()} VNR.IAsolutions. Todos los derechos reservados.
          </p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs sm:text-sm">
            <Link href="/legal/aviso-legal" className="text-slate-500 hover:text-slate-800 transition">Aviso legal</Link>
            <Link href="/legal/condiciones" className="text-slate-500 hover:text-slate-800 transition">Condiciones y devoluciones</Link>
            <Link href="/legal/privacidad" className="text-slate-500 hover:text-slate-800 transition">Privacidad</Link>
            <Link href="/legal/cookies" className="text-slate-500 hover:text-slate-800 transition">Cookies</Link>
            <a href="/affiliate-disclosure.html" className="text-slate-500 hover:text-slate-800 transition">Afiliados</a>
                      </nav>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-green-600 rounded-full hidden xl:flex items-center justify-center shadow-lg hover:bg-green-700 active:scale-95 transition-all z-50"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
