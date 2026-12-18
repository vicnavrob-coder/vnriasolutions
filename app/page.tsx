import type { Metadata } from 'next';
import Link from 'next/link';
import WorkExample from '@/components/WorkExample';
import ProjectBrief from '@/components/ProjectBrief';
import SoftwareShowcase from '@/components/SoftwareShowcase';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: { absolute: 'Software a medida, automatización e IA | VNR.IAsolutions' },
  description: 'Creamos software a medida y automatizaciones con IA para autónomos y empresas. Cuéntanos cómo trabajas y qué tarea quieres simplificar.',
  alternates: { canonical: '/' },
};

const services = [
  ['Software a medida','¿Repartes el trabajo entre varias hojas de cálculo? Creamos una aplicación para consultar pedidos, asignar tareas y saber qué queda pendiente.'],
  ['Automatizaciones','Cuando llega una solicitud, podemos registrar los datos, avisar a la persona responsable y preparar el seguimiento en las herramientas que ya usas.'],
  ['Inteligencia artificial','Si recibes documentos, correos o vídeos, podemos ayudarte a extraer datos, resumir el contenido y preparar borradores que tú revisas.'],
];

export default function HomePage() {
  return <>
    <div className="bg-[#062327] text-white" style={{backgroundImage:'radial-gradient(ellipse at 90% 75%, #155956, transparent 56%)'}}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 py-12 sm:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16 lg:py-20">
        <div>
          <p className="text-sm font-semibold tracking-wide text-teal-200">Software a medida · Automatización · IA</p>
          <h1 className="mt-6 text-balance text-[2.75rem] font-bold leading-[1.04] tracking-[-0.045em] sm:text-6xl">¿Qué tarea te quita <span className="text-lime-200">demasiado tiempo?</span></h1>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-teal-50/90">En VNR.IAsolutions creamos herramientas para autónomos y equipos. Partimos de cómo trabajas hoy y diseñamos contigo una forma más sencilla de hacerlo.</p>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a href="#proyecto" className="rounded-xl bg-lime-200 px-5 py-3 font-bold text-teal-950 hover:bg-white">Cuéntanos tu idea ↗</a>
            <a href="#proyectos" className="font-semibold text-white underline decoration-teal-300 underline-offset-4">Ver proyectos</a>
          </div>
        </div>
        <WorkExample />
      </div>
    </div>
    <section id="servicios" className="mx-auto max-w-6xl scroll-mt-16 px-5 py-14 sm:py-20">
      <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Qué podemos crear para ti</h2>
      <div className="mt-9 grid gap-8 md:grid-cols-3">
        {services.map(([title,text],i)=><div key={title} className="border-t border-teal-800/30 pt-5">
          <span className="font-mono text-sm text-teal-700">0{i+1}</span><h3 className="mt-4 text-2xl font-bold tracking-tight text-slate-950">{title}</h3>
          <p className="mt-3 leading-relaxed text-slate-600">{text}</p>
        </div>)}
      </div>
    </section>
    <section id="proyectos" className="scroll-mt-16 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:py-20">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <h2 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">En qué estamos trabajando</h2>
          <Link href="/software" className="font-semibold text-teal-800 hover:underline">Ver todo el software →</Link>
        </div>
        <SoftwareShowcase />
      </div>
    </section>
    <section id="proyecto" className="mx-auto grid max-w-6xl scroll-mt-16 gap-8 px-5 py-14 sm:py-20 lg:grid-cols-2 lg:gap-16">
      <div>
        <h2 className="text-balance text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">Cuéntanos cómo lo haces hoy</h2>
        <p className="mt-5 max-w-md leading-relaxed text-slate-700">Basta con un ejemplo de tu día a día. Revisaremos qué pasos se pueden simplificar y qué decisiones prefieres conservar. Antes de empezar acordaremos el alcance, el precio y los plazos.</p>
        <p className="mt-5 max-w-md text-sm leading-relaxed text-slate-600">El formulario prepara un borrador en tu dispositivo. Solo lo recibiremos si lo envías desde tu correo. Evita incluir contraseñas o datos de clientes.</p>
        <a href={'mailto:'+LEGAL.email} className="mt-5 inline-block font-semibold text-teal-800 underline underline-offset-4">{LEGAL.email}</a>
      </div>
      <div className="min-w-0 rounded-3xl bg-teal-50 p-5 sm:p-8"><ProjectBrief email={LEGAL.email}/></div>
    </section>
    <div className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-3 border-t px-5 py-8 text-sm font-semibold text-teal-800">
      <span className="text-slate-700">Recursos para empezar</span>
      <Link href="/generador">Generador de prompts →</Link><Link href="/blog">Guías de IA →</Link><Link href="/tienda">Plantillas y packs →</Link>
    </div>
  </>;
}
