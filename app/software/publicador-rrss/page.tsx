import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL } from '@/lib/legal';
import ClipExample from './ClipExample';

const title = 'Publicador RRSS · De directos de Kick a clips';
const description = 'Descubre cómo Publicador RRSS prepara clips de tus directos de Kick para Shorts, TikTok y Reels. Prueba el ejemplo y solicita un aviso de lanzamiento.';
const url = '/software/publicador-rrss';
export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: { title, description, url, type: 'website', locale: 'es_ES' },
  twitter: { card: 'summary_large_image', title, description },
};

const steps = [
  ['Importa tu directo', 'Sube la grabación desde el panel o déjala en la carpeta de entrada. El programa transcribe el audio, localiza silencios y propone momentos para recortar.'],
  ['Dale el estilo de tu canal', 'Revisa dónde empieza y termina cada clip. Corrige los subtítulos, añade tu logo y elige cómo combinar la cámara con la partida.'],
  ['Prepara cada publicación', 'Revisa el vídeo vertical para Shorts, TikTok o Reels y la versión horizontal para YouTube. Ajusta el texto y elige una fecha en el calendario.'],
];
const subject = encodeURIComponent('Aviso de lanzamiento de Publicador RRSS');
const body = encodeURIComponent('Hola, me interesa Publicador RRSS. Quiero recibir un aviso por correo cuando esté disponible, con el precio y las condiciones de licencia. Gracias.');

export default function PublicadorPage() {
  return (
    <>
      <section className="bg-[#16112e] bg-[radial-gradient(ellipse_at_85%_30%,#4c288e,transparent_58%)] text-white">
        <div className="mx-auto grid max-w-6xl items-center gap-9 px-5 py-10 sm:py-16 lg:grid-cols-2 lg:gap-14">
          <div>
            <Link href="/software" className="text-sm text-violet-200 hover:underline">← Software de VnR</Link>
            <p className="mt-8 flex flex-wrap items-center gap-3 text-lg font-bold text-teal-200">Publicador RRSS <span className="rounded-full border border-white/30 px-3 py-1 text-xs text-white">En desarrollo</span></p>
            <h1 className="mt-5 text-balance text-4xl font-bold leading-[1.06] tracking-tight sm:text-6xl">De horas de directo a <span className="text-teal-200">clips para tus redes.</span></h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-violet-100">¿En qué minuto pasó aquella jugada? Publicador RRSS analiza tu grabación de Kick y propone cortes con subtítulos. Tú revisas los momentos y decides qué compartir.</p>
            <a href="#aviso" className="mt-7 inline-block rounded-xl bg-teal-200 px-5 py-3 font-bold text-slate-950 hover:bg-white">Quiero saber cuándo sale ↓</a>
            <p className="mt-3 text-sm text-violet-200">Todavía no está a la venta. Sin reservas ni pagos.</p>
          </div>
          <ClipExample />
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <h2 className="text-3xl font-bold tracking-tight text-slate-950">Así se prepara un clip</h2>
        <ol className="mt-8 grid gap-8 md:grid-cols-3">
          {steps.map(([label,text],i)=><li key={label} className="border-t border-violet-200 pt-5">
            <span className="font-mono text-sm font-semibold text-violet-700">0{i+1}</span>
            <h3 className="mt-3 text-xl font-bold text-slate-950">{label}</h3>
            <p className="mt-2 leading-relaxed text-slate-600">{text}</p>
          </li>)}
        </ol>
        <p className="mt-8 max-w-3xl text-sm leading-relaxed text-slate-600">El software está pensado para ejecutarse en tu equipo o servidor. La publicación automática en YouTube, TikTok, Instagram y Facebook sigue en pruebas y dependerá de los permisos de cada plataforma.</p>
        <div id="aviso" className="mt-12 scroll-mt-24 rounded-3xl bg-violet-50 p-6 sm:p-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950">¿Quieres usarlo en tu canal?</h2>
          <p className="mt-3 max-w-2xl leading-relaxed text-slate-700">Pide un aviso para conocer el precio, la licencia y los requisitos cuando esté disponible. Si quieres, cuéntanos qué tipo de directos haces.</p>
          <a href={`mailto:${LEGAL.email}?subject=${subject}&body=${body}`} className="mt-5 inline-block rounded-xl bg-violet-800 px-5 py-3 font-semibold text-white hover:bg-violet-950">Pedir aviso por correo ↗</a>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">Se abrirá tu correo con un borrador. Envíalo para solicitar el aviso o escribe a <strong className="break-all">{LEGAL.email}</strong>.</p>
        </div>
      </section>
    </>
  );
}
