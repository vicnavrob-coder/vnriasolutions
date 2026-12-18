'use client';
import { useEffect, useState } from 'react';

export default function ProjectBrief({email,task,setTask}:{email:string;task:string;setTask:(value:string)=>void}) {
  const [tools,setTools]=useState('');
  const [goal,setGoal]=useState('');
  const [message,setMessage]=useState('');
  useEffect(()=>setMessage(''),[task]);
  const brief = ['Hola, me gustaría consultar un proyecto a medida.', '', 'Mi tarea actual: '+task.trim(),
    tools.trim() && 'Herramientas que utilizo: '+tools.trim(), goal.trim() && 'Resultado que busco: '+goal.trim()].filter((line,i)=>line||i===1).join('\n');
  const input='mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-base font-normal text-slate-950 focus:border-teal-700 focus:outline-teal-700';
  return (
    <form className="space-y-5" onChange={()=>setMessage('')} onSubmit={e=>{
      e.preventDefault();
      if(!task.trim()){setMessage('Describe brevemente la tarea que quieres mejorar.');return;}
      window.location.href='mailto:'+email+'?subject=Proyecto%20a%20medida&body='+encodeURIComponent(brief);
      setMessage('Revisa el borrador y envíalo desde tu correo. Si no se abre, copia el resumen y escríbenos a '+email+'.');
    }}>
      <label className="block text-sm font-semibold">¿Qué tarea te gustaría mejorar?
        <textarea className={input} required maxLength={480} rows={3} placeholder="Cada viernes junto tres hojas de cálculo para preparar un informe." value={task} onChange={e=>setTask(e.target.value)}/>
      </label>
      <label className="block text-sm font-semibold">¿Qué herramientas usas? <span className="font-normal">(opcional)</span>
        <input className={input} maxLength={100} placeholder="Excel, correo, agenda…" value={tools} onChange={e=>setTools(e.target.value)}/>
      </label>
      <label className="block text-sm font-semibold">¿Qué resultado necesitas? <span className="font-normal">(opcional)</span>
        <input className={input} maxLength={180} placeholder="Un informe listo para revisar." value={goal} onChange={e=>setGoal(e.target.value)}/>
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <button className="rounded-xl bg-[#10204b] px-5 py-3 font-semibold text-white hover:bg-blue-800">Preparar correo ↗</button>
        <button type="button" className="text-sm font-semibold text-teal-900 underline underline-offset-4 disabled:opacity-50" disabled={!task.trim()} onClick={async()=>{
          try{await navigator.clipboard.writeText(brief);setMessage('Resumen copiado. Puedes pegarlo en tu correo.');}
          catch{setMessage('Selecciona y copia el texto del resumen.');}
        }}>Copiar resumen</button>
      </div>
      <p role="status" className="break-words text-sm text-teal-900">{message}</p>
      {task.trim() && <details><summary className="cursor-pointer text-sm font-semibold">Ver resumen</summary><p className="mt-2 whitespace-pre-wrap break-words text-sm">{brief}</p></details>}
    </form>
  );
}
