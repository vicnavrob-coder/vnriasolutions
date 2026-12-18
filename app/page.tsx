import type { Metadata } from 'next';
import Link from 'next/link';
import Sculpture from '@/components/studio/Sculpture';
import Studio from '@/components/studio/Studio';
import s from '@/components/studio/studio.module.css';
import SoftwareShowcase from '@/components/SoftwareShowcase';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: { absolute: 'Software a medida, automatización e IA | VNR.IAsolutions' },
  description: 'Creamos software a medida y automatizaciones con IA para autónomos y empresas. Prueba ejemplos de gestión de citas, informes y presupuestos.',
  alternates: { canonical: '/' },
};

const services = [
  ['Software a medida','Una aplicación para organizar pedidos, asignar tareas o consultar el estado de cada proyecto desde un mismo lugar.', 'M4 5h24v22H4z M4 11h24 M12 11v16 M7 8h1'],
  ['Automatización','Conectamos las herramientas que ya usas para que una solicitud, una cita o un informe avance sin copiar datos a mano.', 'M9 6h14a6 6 0 0 1 0 12h-5 M23 26H9a6 6 0 0 1 0-12h5 M19 14l-4 4 4 4 M13 10l4 4-4 4'],
  ['Inteligencia artificial','Clasifica mensajes, encuentra momentos en un vídeo o extrae datos de documentos. Revisa el resultado antes de usarlo.', 'M15 3Q15 15 3 16Q15 17 15 29Q16 17 28 16Q16 15 15 3Z M26 2v8 M22 6h8'],
];

export default function HomePage(){
  return <div className={s.studio}>
    <section className={s.hero}>
      <div className={s.heroGrid}>
        <div className={s.intro}>
          <p className={s.label}>Estudio de software e IA</p>
          <h1>Software que<br/>trabaja <em>contigo.</em></h1>
          <p className={s.summary}>Creamos aplicaciones a medida y automatizamos tareas con IA para que tu equipo dedique más tiempo a sus clientes.</p>
          <div className={s.actions}>
            <a className={s.primary} href="#proyecto">Cuéntanos tu idea <span>↗</span></a>
            <a className={s.secondary} href="#demo"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/></svg>Probar la demo</a>
          </div>
        </div>
        <Sculpture/>
      </div>
    </section>
    <Studio email={LEGAL.email}>
      <section id="servicios" className={s.section}>
        <div className={s.label}>Servicios</div>
        <h2 className={s.subtitle}>Diseñamos a partir de tu trabajo.</h2>
        <div className={s.services}>
          {services.map(([title,detail,path])=><article key={title}>
            <svg width="38" height="38" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={path}/></svg>
            <h3>{title}</h3><p>{detail}</p>
          </article>)}
        </div>
      </section>
      <section id="proyectos" className={s.section}>
        <div className={s.label}>Proyectos propios</div>
        <div className={s.row}><h2 className={s.subtitle}>Del estudio a tu pantalla.</h2><Link href="/software">Todo el software ↗</Link></div>
        <SoftwareShowcase/>
      </section>
    </Studio>
    <div className={s.resources}>
      <span>Recursos</span><Link href="/generador">Generador de prompts ↗</Link><Link href="/blog">Guías de IA ↗</Link><Link href="/tienda">Plantillas y packs ↗</Link>
    </div>
  </div>
}
