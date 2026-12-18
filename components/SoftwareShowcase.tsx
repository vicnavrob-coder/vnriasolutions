import Link from 'next/link';

const projects = [
  {slug:'publicador-rrss',name:'Publicador RRSS',title:'De un directo a varios clips',text:'Encuentra momentos en una grabación de Kick y prepara cortes con subtítulos para Shorts, TikTok y Reels.',action:'Probar el ejemplo',color:'from-[#1c153d] to-[#5f3497]'},
  {slug:'analizador-web-seo',name:'Analizador web y SEO',title:'Qué corregir primero en tu web',text:'Convierte una revisión página por página en un informe con tareas ordenadas por impacto y esfuerzo.',action:'Ver el ejemplo de informe',color:'from-[#0b3036] to-[#136656]'},
];
export default function SoftwareShowcase(){
  return <div className="grid gap-5 md:grid-cols-2">
    {projects.map((p,i)=><Link key={p.slug} href={'/software/'+p.slug} className={'group flex min-w-0 flex-col rounded-3xl bg-gradient-to-br p-6 text-white sm:p-8 '+p.color}>
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm font-semibold">{p.name}<span className="rounded-full border border-white/40 px-3 py-1 text-xs">En desarrollo</span></div>
      <div aria-hidden="true" className="my-7 flex h-24 items-center justify-center overflow-hidden rounded-2xl bg-black/15 px-6">
        {i===0 ? <div className="flex h-full w-full items-center gap-[3px]">{Array.from({length:55},(_,n)=><span key={n} style={{height:(12+(n*43)%65)+'%'}} className={'flex-1 rounded-full '+(n>18&&n<32?'bg-teal-200':'bg-violet-300/70')}/>)}</div>
          : <div className="w-full space-y-3">{[82,59,38].map((w,j)=><div key={w} className="flex items-center gap-4"><span className="font-mono text-xs text-teal-100">0{j+1}</span><div className="h-2 flex-1 rounded-full bg-white/10"><div className="h-2 rounded-full bg-lime-200" style={{width:w+'%'}}/></div></div>)}</div>}
      </div>
      <h2 className="text-balance text-2xl font-bold tracking-tight">{p.title}</h2>
      <p className="mb-6 mt-3 flex-1 leading-relaxed text-white/85">{p.text}</p>
      <span className="text-sm font-semibold text-teal-100 group-hover:underline">{p.action} →</span>
    </Link>)}
  </div>
}
