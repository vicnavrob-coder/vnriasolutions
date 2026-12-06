import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-white mb-4 block">
              VNR<span className="text-blue-500">.</span>IA
            </Link>
            <p className="text-zinc-500 text-sm">
              Tutoriales, prompts y herramientas de IA para multiplicar tu productividad.
            </p>
          </div>

          {/* Productos */}
          <div>
            <h4 className="font-bold text-white mb-4">Productos</h4>
            <div className="space-y-2">
              <Link href="/mega-bundle.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Mega Bundle €147
              </Link>
              <Link href="/cursos/mini-curso-chatgpt.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Mini-Curso €97
              </Link>
              <Link href="/bundle-premium.html" className="block text-zinc-400 hover:text-white text-sm transition">
                150 Prompts €47
              </Link>
              <Link href="/tienda" className="block text-zinc-400 hover:text-white text-sm transition">
                Tienda Completa
              </Link>
              <Link href="/tienda/accesorios" className="block text-zinc-400 hover:text-white text-sm transition">
                Accesorios Tech
              </Link>
            </div>
          </div>

          {/* Contenido */}
          <div>
            <h4 className="font-bold text-white mb-4">Contenido</h4>
            <div className="space-y-2">
              <Link href="/blog" className="block text-zinc-400 hover:text-white text-sm transition">
                Blog
              </Link>
              <Link href="/noticias" className="block text-zinc-400 hover:text-white text-sm transition">
                Noticias IA
              </Link>
              <Link href="/recursos.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Recursos Gratis
              </Link>
              <Link href="/comparadores/chatgpt-vs-claude-2026.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Comparadores
              </Link>
              <Link href="/faq.html" className="block text-zinc-400 hover:text-white text-sm transition">
                FAQ
              </Link>
            </div>
          </div>

          {/* Empresa */}
          <div>
            <h4 className="font-bold text-white mb-4">Empresa</h4>
            <div className="space-y-2">
              <Link href="/servicios.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Servicios B2B
              </Link>
              <Link href="/sobre-nosotros.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Sobre Nosotros
              </Link>
              <Link href="/referidos.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Programa Referidos
              </Link>
              <Link href="/privacy-policy.html" className="block text-zinc-400 hover:text-white text-sm transition">
                Privacidad
              </Link>
              <a href="https://wa.me/41799456000" target="_blank" rel="noopener noreferrer" className="block text-zinc-400 hover:text-white text-sm transition">
                WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-sm">
            © 2026 VNR IA Solutions. Todos los derechos reservados.
          </p>
          <div className="flex gap-4">
            <a href="https://wa.me/41799456000" target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-green-500 transition">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/41799456000?text=Hola!%20Tengo%20una%20pregunta%20sobre%20VNR%20IA%20Solutions"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-green-500 rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
      >
        <svg className="w-7 h-7 text-white" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
      </a>
    </footer>
  );
}
