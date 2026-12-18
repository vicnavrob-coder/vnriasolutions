import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL } from '@/lib/legal';

const title = 'Analizador web y SEO de VnR';
const description = 'Descubre qué páginas necesitan cambios y por dónde empezar. Conoce el informe de VnR con recomendaciones de SEO técnico ordenadas por impacto y esfuerzo.';
export const metadata: Metadata = {
  title, description, alternates: { canonical: '/software/analizador-web-seo' },
  openGraph: {title, description, url: '/software/analizador-web-seo', type: 'website'},
  twitter: {card:'summary', title, description},
};
const findings = [
  ['03','Páginas sin enlaces internos','Enlaza cada página desde una guía o sección relacionada para que alguien que ya está en la web pueda encontrarla.'],
  ['02','Páginas fuera del sitemap','Revisa si deben aparecer en buscadores. Si son públicas y quieres que se indexen, añade su dirección al mapa del sitio.'],
];
const message = encodeURIComponent('Hola, quiero recibir un aviso cuando esté disponible el Analizador web y SEO de VnR, con información del precio y la licencia.');
export default function Analyzer() {
  return (
    <>
      <section className="bg-[#092e30] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:py-20 lg:grid-cols-2">
          <div>
            <Link href="/software" className="text-sm text-teal-100 hover:underline">← Software de VnR</Link>
            <p className="mt-8 font-semibold text-teal-200">Analizador web y SEO · En desarrollo</p>
            <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-6xl">¿Qué cambiarías primero en tu web?</h1>
            <p className="mt-5 text-lg leading-relaxed text-teal-50">El analizador revisa tu sitio página por página y prepara un informe en PDF. Te explica qué ha encontrado, qué puedes corregir y qué merece atención primero.</p>
            <a href="#aviso" className="mt-7 inline-block rounded-xl bg-lime-200 px-5 py-3 font-semibold text-teal-950 hover:bg-white">Avísame cuando esté disponible ↓</a>
          </div>
          <section className="rounded-3xl bg-white p-6 text-slate-900 shadow-xl sm:p-9">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-800">Informe de ejemplo · 17 dic 2026</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">vnriasolutions.com</h2>
            <div className="my-6 grid grid-cols-2 gap-4">
              {[['72','páginas revisadas'],['14','mejoras recomendadas']].map(([count,label])=><p key={label} className="text-sm text-slate-600"><strong className="block text-4xl text-teal-900">{count}</strong>{label}</p>)}
            </div>
            {findings.map(([count,label,text])=><div key={label} className="border-t py-4">
              <h3 className="font-bold"><span className="mr-2 font-mono text-teal-700">{count}</span>{label}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{text}</p>
            </div>)}
            <p className="text-xs text-slate-500">Extracto adaptado de una revisión anterior de nuestra web.</p>
          </section>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14">
        <h2 className="text-3xl font-bold tracking-tight">Del informe a la primera corrección</h2>
        <div className="mt-7 grid gap-7 md:grid-cols-3">
          {[
            ['Encuentra obstáculos','Localiza enlaces que pasan por redirecciones, páginas aisladas y secciones que ya no existen.'],
            ['Elige por dónde empezar','Compara el impacto y el esfuerzo estimados. Puedes resolver primero un enlace roto y dejar una revisión más amplia para después.'],
            ['Comparte las tareas','Usa el PDF para explicar a quien mantiene la web qué revisar, en qué página y por qué.'],
          ].map(([label,text])=><div key={label} className="border-t border-teal-200 pt-5"><h3 className="text-lg font-bold">{label}</h3><p className="mt-2 leading-relaxed text-slate-600">{text}</p></div>)}
        </div>
        <div id="aviso" className="mt-12 scroll-mt-24 rounded-3xl bg-teal-50 p-6 sm:p-10">
          <h2 className="text-2xl font-bold">¿Te interesa para tu web?</h2>
          <p className="mt-3">Todavía no está a la venta. Puedes pedir un aviso con el precio y la licencia cuando esté listo.</p>
          <a className="mt-5 inline-block rounded-xl bg-teal-900 px-5 py-3 font-bold text-white hover:bg-teal-800" href={`mailto:${LEGAL.email}?subject=Analizador%20web%20y%20SEO&body=${message}`}>Pedir aviso por correo ↗</a>
          <p className="mt-3 break-words text-sm text-slate-600">Se abrirá un borrador. Envíalo o escribe a {LEGAL.email}.</p>
        </div>
      </section>
    </>
  );
}
