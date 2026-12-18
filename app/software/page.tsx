import type { Metadata } from 'next';
import SoftwareShowcase from '@/components/SoftwareShowcase';
import Link from 'next/link';
import PromptPreview from '@/components/PromptPreview';
import { tasks } from '@/lib/prompt-tasks';
import { getProductBySlug } from '@/lib/products';

export const metadata: Metadata = {
  title: 'Software y herramientas de VnR',
  description: 'Conoce Publicador RRSS y el Analizador web y SEO, en desarrollo, y prueba el generador de prompts de VNR.IAsolutions.',
  alternates: { canonical: '/software' },
};

export default function SoftwarePage() {
  const offers = tasks.map(({ slug }) => {
    const { name, price } = getProductBySlug(slug)!;
    return { name, price };
  });
  return (
    <div className="bg-slate-50 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl">Software de VNR.IAsolutions</h1>
        <p className="mt-4 max-w-2xl text-slate-600">Dos proyectos en desarrollo y una herramienta gratuita. ¿Necesitas algo distinto? <Link href="/#proyecto" className="font-semibold text-teal-800 underline">Cuéntanos tu idea</Link>.</p>
        <div className="mt-8"><SoftwareShowcase /></div>
        <section className="mt-8 grid items-center gap-8 overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-blue-950 to-teal-900 p-5 text-white sm:p-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="text-sm font-semibold text-teal-200">Aplicación web · Gratis · Sin registro</p>
            <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl">Generador de prompts</h2>
            <p className="mt-4 max-w-md leading-relaxed text-slate-200">¿Tienes que escribir un correo o preparar una clase? Elige un ejemplo y cambia el tema. La herramienta prepara las instrucciones para que las copies en ChatGPT, Claude o Gemini.</p>
            <Link href="/generador" className="mt-7 inline-block rounded-xl bg-teal-200 px-5 py-3 text-sm font-bold text-slate-950 hover:bg-white">Abrir el generador completo →</Link>
          </div>
          <PromptPreview offers={offers} />
        </section>
        <p className="mt-8 text-slate-700">¿Prefieres una colección de ejemplos? <Link className="font-semibold text-blue-700 underline underline-offset-4" href="/tienda">Explora los packs y plantillas</Link></p>
      </div>
    </div>
  );
}
