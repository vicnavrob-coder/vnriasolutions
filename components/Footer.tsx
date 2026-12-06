import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        {/* Grid - 2 cols mobile, 4 cols desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          {/* Brand - Full width on mobile */}
          <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
            <Link href="/" className="text-xl font-semibold text-white mb-3 block">
              VNR<span className="text-blue-400">.</span>IA
            </Link>
            <p className="text-zinc-500 text-sm leading-relaxed">
              Productos de IA para multiplicar tu productividad.
            </p>
          </div>

          {/* Productos */}
          <div>
            <h4 className="font-medium text-white mb-3 sm:mb-4 text-sm">Productos</h4>
            <div className="space-y-2.5">
              <Link href="/tienda" className="block text-zinc-400 hover:text-white text-sm py-0.5 transition">
                Tienda
              </Link>
              <Link href="/tienda/accesorios" className="block text-zinc-400 hover:text-white text-sm py-0.5 transition">
                Accesorios Tech
              </Link>
            </div>
          </div>

          {/* Contenido */}
          <div>
            <h4 className="font-medium text-white mb-3 sm:mb-4 text-sm">Contenido</h4>
            <div className="space-y-2.5">
              <Link href="/blog" className="block text-zinc-400 hover:text-white text-sm py-0.5 transition">
                Blog
              </Link>
              <Link href="/noticias" className="block text-zinc-400 hover:text-white text-sm py-0.5 transition">
                Noticias
              </Link>
            </div>
          </div>

          {/* Contacto */}
          <div>
            <h4 className="font-medium text-white mb-3 sm:mb-4 text-sm">Contacto</h4>
            <div className="space-y-2.5">
              <a
                href="mailto:VNR.IAsolutions@gmail.com"
                className="block text-zinc-400 hover:text-white text-sm py-0.5 transition"
              >
                Email
              </a>
              <a
                href="https://wa.me/41799456000"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-zinc-400 hover:text-white text-sm py-0.5 transition"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800/50 pt-6 sm:pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs sm:text-sm text-center sm:text-left">
            © 2026 VNR IA Solutions
          </p>
          <div className="flex gap-4 items-center">
            <a
              href="https://wa.me/41799456000"
              target="_blank"
              rel="noopener noreferrer"
              className="text-zinc-500 hover:text-green-500 transition p-1"
              aria-label="WhatsApp"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button - Smaller on mobile */}
      <a
        href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 w-12 h-12 sm:w-14 sm:h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform z-50"
        aria-label="Contactar por WhatsApp"
      >
        <svg className="w-6 h-6 sm:w-7 sm:h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
