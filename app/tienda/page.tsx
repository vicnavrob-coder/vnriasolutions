import type { Metadata } from 'next';
import Link from 'next/link';
import { getCatalog } from '@/lib/catalog';
import StoreCatalog from '@/components/store/StoreCatalog';
import SubscribeForm from '@/components/SubscribeForm';

export const metadata: Metadata = {
  title: 'Prompts, plantillas y guías de IA listos para usar',
  description:
    'Packs de prompts para ChatGPT, Claude, Gemini y Midjourney, plantillas y guías prácticas para profesores, estudiantes, negocios y vida diaria. Mira el índice completo y una muestra gratis de cada producto.',
  alternates: { canonical: '/tienda' },
  openGraph: { title: 'Tienda | VNR IA Solutions', description: 'Prompts, plantillas y guías de IA listos para usar.' },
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
            Prompts, plantillas y guías de IA para sacarle partido desde hoy
          </h1>
          <p className="mt-4 text-lg text-slate-600 max-w-3xl">
            {items.length} productos con más de {Math.floor(totalPrompts / 100) * 100} bloques listos para copiar. En cada ficha
            ves el índice completo y una muestra gratuita antes de comprar. Pago único, acceso inmediato y PDF incluido.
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
        <Link href="/tienda/accesorios" className="group rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 hover:border-slate-300 hover:shadow-md transition">
          <p className="text-sm font-semibold text-emerald-600">Accesorios tech</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">Gadgets para tu escritorio y tu día a día</h2>
          <p className="mt-2 text-slate-600 text-sm">
            Auriculares, cargadores, altavoces y más, con envío gratuito a la UE y precio final con IVA incluido.
          </p>
          <span className="mt-5 inline-block font-semibold text-blue-600 group-hover:underline">Ver accesorios →</span>
        </Link>
      </section>
    </div>
  );
}
