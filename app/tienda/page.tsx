import type { Metadata } from 'next';
import SoftwareShowcase from '@/components/SoftwareShowcase';
import Link from 'next/link';
import { getCatalog } from '@/lib/catalog';
import StoreCatalog from '@/components/store/StoreCatalog';
import SubscribeForm from '@/components/SubscribeForm';

export const metadata: Metadata = {
  title: 'Packs de prompts y plantillas de IA',
  description:
    'Compara packs de prompts en español para docentes, estudiantes y negocios. Consulta precios y elige plantillas para tus tareas con ChatGPT, Claude o Gemini.',
  alternates: { canonical: '/tienda' },
  openGraph: { title: 'Tienda | VNR.IAsolutions', description: 'Prompts, plantillas y guías de IA listos para usar.' },
};

export default function TiendaPage() {
  const items = getCatalog();
  const totalPrompts = items.reduce((n, i) => n + i.stats.prompts, 0);

  return (
    <div className="bg-slate-50">
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
          <p className="text-sm font-semibold text-blue-600 mb-2">Tienda</p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 max-w-3xl">
            Prompts, plantillas y guías de IA en español
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl">
            {items.length} productos desde {Math.min(...items.map(i => i.price))} €.
            {items.every(i => i.stats.prompts > 0) && <> En total, {totalPrompts} bloques para copiar. Consulta las muestras antes de elegir.</>}
          </p>
          <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
            <span>⚡ Acceso inmediato</span>
            <span>📄 Online + PDF</span>
            <span>🤖 ChatGPT, Claude y Gemini</span>
            <span>🔒 Pago seguro con Stripe</span>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
        <StoreCatalog items={items} />
        <div className="mt-10"><SoftwareShowcase /></div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14 grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl bg-slate-900 p-6 sm:p-8 text-white">
          <p className="text-sm font-semibold text-blue-300">¿Aún no lo tienes claro?</p>
          <h2 className="mt-1 text-2xl font-bold">Empieza con 25 prompts gratis</h2>
          <p className="mt-2 text-slate-300 text-sm">Una guía rápida y 25 prompts para trabajo, estudios y vida diaria. Gratis al suscribirte.</p>
          <div className="mt-5">
            <SubscribeForm source="tienda" tone="dark" />
          </div>
        </div>
        <Link href="/software" className="rounded-2xl bg-teal-50 border border-teal-200 p-6 sm:p-8 hover:border-teal-500">
          <p className="text-sm font-semibold text-teal-800">Software de VnR</p>
          <h2 className="mt-1 text-2xl font-bold">Prueba el generador de prompts</h2>
          <p className="mt-2 text-slate-700">Personaliza un ejemplo y copia el resultado sin instalar nada.</p>
          <span className="mt-5 inline-block font-semibold text-teal-800">Ver software →</span>
        </Link>
      </section>
    </div>
  );
}
