import Link from 'next/link';
import s from './studio/projects.module.css';

const projects = [
  {slug:'publicador-rrss',name:'Publicador RRSS',title:'De un directo a varios clips',text:'Encuentra momentos en una grabación de Kick y prepara cortes con subtítulos para Shorts, TikTok y Reels.',action:'Probar el ejemplo',color:'from-[#1c153d] to-[#5f3497]'},
  {slug:'analizador-web-seo',name:'Analizador web y SEO',title:'Qué corregir primero en tu web',text:'Convierte una revisión página por página en un informe con tareas ordenadas por impacto y esfuerzo.',action:'Ver el ejemplo de informe',color:'from-[#0b3036] to-[#136656]'},
];
export default function SoftwareShowcase(){
  return <div className="grid gap-5 md:grid-cols-2">
    {projects.map((p,i)=><Link key={p.slug} href={'/software/'+p.slug} className={s.card+' group flex min-w-0 flex-col rounded-3xl bg-gradient-to-br p-6 text-white sm:p-8 '+p.color}>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">{p.name}<span className="rounded-full border border-white/40 px-3 py-1 text-xs">En desarrollo</span></div>
      <div aria-hidden="true" className={s.preview}>
        {i===0 ? (
          <div className={s.clips}>
            <div className={s.ruler}><b>00:12</b><b>00:24</b><b>00:36</b><b>00:48</b></div>
            <div className={s.audio}>
              {Array.from({length:57},(_,n)=><i key={n} style={{height:(15+(n*43)%78)+'%'}}/>)}
              <div className={s.selection}/>
            </div>
            <div className={s.tracks}><span>9:16</span><span>Subtítulos</span><span>16:9</span></div>
          </div>
        ) : (
          <div className={s.report}>
            <svg width="104" height="104" viewBox="0 0 104 104" fill="none">
              <circle cx="52" cy="52" r="45" stroke="#ffffff18" strokeWidth="7"/>
              <circle cx="52" cy="52" r="45" stroke="#8debd8" strokeWidth="7" strokeLinecap="round" strokeDasharray="231 283" transform="rotate(-90 52 52)"/>
              <path d="m36 51 11 11 22-23" stroke="#8debd8" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <div>{['Enlaces internos','Sitemap','Redirecciones'].map((label,j)=><div key={label}>{label}<div className={s.bar}><i style={{width:(84-j*18)+'%'}}/></div></div>)}</div>
          </div>
        )}
      </div>
      <h2 className="text-balance text-2xl font-bold tracking-tight">{p.title}</h2>
      <p className="mb-6 mt-3 flex-1 leading-relaxed text-white/85">{p.text}</p>
      <span className="text-sm font-semibold text-teal-100 group-hover:underline">{p.action} →</span>
    </Link>)}
  </div>
}
