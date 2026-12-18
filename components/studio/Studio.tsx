'use client';

import {useEffect,useRef,useState} from 'react';
import ProjectBrief from '../ProjectBrief';
import WorkExample from '../WorkExample';
import s from './studio.module.css';

export default function Studio({email, children}:{email:string;children:React.ReactNode}){
  const [seed,setSeed]=useState('');
  const [draft,setDraft]=useState('');
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{
    if(!('IntersectionObserver' in window))return;
    const elements=root.current!.querySelectorAll('section');
    const io=new IntersectionObserver(entries=>entries.forEach(e=>{
      if(e.isIntersecting){e.target.classList.add(s.appear);io.unobserve(e.target);}
    }),{rootMargin:'0px 0px -5% 0px'});
    elements.forEach(el=>io.observe(el));
    return ()=>io.disconnect();
  },[]);
  return <div ref={root}>
    <section id="demo" className={s.section}>
      <div className={s.label}>Demostración interactiva</div>
      <h2 className={s.subtitle}>De la tarea al resultado.</h2>
      <p className={s.lead}>Elige una situación y sigue el recorrido de los datos. Tú decides qué pasos delegar y qué revisar.</p>
      <WorkExample onChoose={task=>{setSeed(task);if(!draft.trim()||draft===seed)setDraft(task)}}/>
    </section>
    {children}
    <section id="proyecto" className={s.contact}>
      <div className={s.section}>
        <div>
          <div className={s.label}>Tu proyecto</div>
          <h2 className={s.subtitle}>¿Qué tarea te quita demasiado tiempo?</h2>
          <p className={s.lead}>Explícanos cómo trabajas hoy. Antes de empezar, definiremos contigo el alcance, el presupuesto y los plazos.</p>
          <a className={s.mail} href={'mailto:'+email}>{email} ↗</a>
        </div>
        <div className={s.form}>
          {seed&&draft!==seed&&draft.trim()&&<button className="mb-4 text-sm font-semibold text-blue-800 underline" onClick={()=>setDraft(seed)}>Sustituir mi descripción por el ejemplo seleccionado</button>}
          <ProjectBrief email={email} task={draft} setTask={setDraft}/>
          <p className="mt-4 text-xs leading-relaxed text-slate-600">El borrador solo se comparte si lo envías desde tu correo. Evita incluir contraseñas o datos de clientes.</p>
        </div>
      </div>
    </section>
  </div>
}
