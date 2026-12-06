import { Metadata } from 'next';
import Navbar from '@/components/tienda/Navbar';

export const metadata: Metadata = {
  title: {
    template: '%s | VNR IA Solutions',
    default: 'Tienda | VNR IA Solutions',
  },
  description: 'Tienda de productos digitales de IA. Prompts, cursos, ebooks y herramientas para todos los sectores.',
};

export default function TiendaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-950">
      <Navbar />
      <main>{children}</main>
      <footer className="bg-gray-900 border-t border-gray-800 py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-black text-white mb-4">
                VNR<span className="text-purple-500">IA</span>
              </h3>
              <p className="text-gray-400 text-sm">
                La mejor tienda de productos digitales de IA en espanol.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Sectores</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/tienda/profesores-educadores" className="hover:text-white transition">Profesores</a></li>
                <li><a href="/tienda/negocios-emprendedores" className="hover:text-white transition">Negocios</a></li>
                <li><a href="/tienda/creativos-disenadores" className="hover:text-white transition">Creativos</a></li>
                <li><a href="/tienda/estudiantes-universitarios" className="hover:text-white transition">Estudiantes</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Productos</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/tienda?categoria=prompts" className="hover:text-white transition">Prompts</a></li>
                <li><a href="/tienda?categoria=cursos" className="hover:text-white transition">Cursos</a></li>
                <li><a href="/tienda?categoria=ebooks" className="hover:text-white transition">Ebooks</a></li>
                <li><a href="/tienda?categoria=plantillas" className="hover:text-white transition">Plantillas</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="/privacy-policy.html" className="hover:text-white transition">Privacidad</a></li>
                <li><a href="/affiliate-disclosure.html" className="hover:text-white transition">Afiliados</a></li>
                <li><a href="/faq.html" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-sm text-gray-500">
            <p>&copy; {new Date().getFullYear()} VNR IA Solutions. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
