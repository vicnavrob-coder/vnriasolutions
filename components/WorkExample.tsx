'use client';

import { useState } from 'react';

const examples = [
  {label:'Correos', title:'Una solicitud de presupuesto', steps:[
    ['Entra un correo','«¿Cuánto costaría instalar dos equipos el martes?»'],
    ['La IA ordena los datos','Servicio de instalación · 2 equipos · Martes'],
    ['Tú revisas la respuesta','Falta la dirección. ¿La pedimos antes de calcular el precio?'],
  ]},
  {label:'Informes', title:'El resumen de cada viernes', steps:[
    ['Llegan las hojas de trabajo','Partes de horas, entregas y tareas pendientes.'],
    ['El sistema reúne las cifras','Agrupa los datos por proyecto y señala las filas incompletas.'],
    ['Tú validas el informe','Revisa las incidencias y comparte el resumen con tu equipo.'],
  ]},
  {label:'Citas', title:'Un cambio de hora', steps:[
    ['Un cliente pide un cambio','«¿Podemos pasar la cita del lunes al jueves?»'],
    ['El sistema consulta la agenda','El jueves hay dos huecos libres por la tarde.'],
    ['Tú decides qué ofrecer','Revisa las opciones antes de proponer el cambio al cliente.'],
  ]},
];

export default function WorkExample() {
  const [current, setCurrent] = useState(0);
  const example = examples[current];
  return (
    <section aria-label="Ejemplos de automatización" className="relative min-w-0 rounded-[2rem] border border-white/20 bg-[#102e34] p-5 text-white shadow-2xl sm:p-8">
      <div className="mb-6 flex items-center gap-2 text-xs font-medium uppercase tracking-[.15em] text-teal-200">
        <span className="h-2 w-2 rounded-full bg-lime-300"/>Ejemplo de trabajo
      </div>
      <div className="flex gap-1 rounded-xl bg-black/20 p-1" role="group" aria-label="Elige un ejemplo">
        {examples.map(({label},i)=><button key={label} type="button" aria-pressed={i===current} onClick={()=>setCurrent(i)}
          className="flex-1 rounded-lg px-1 py-2.5 text-sm font-semibold text-teal-50 hover:bg-white/10 aria-pressed:bg-lime-200 aria-pressed:text-slate-950">{label}</button>)}
      </div>
      <div aria-live="polite">
        <h2 className="mt-6 text-xl font-semibold tracking-tight sm:text-2xl">{example.title}</h2>
        <ol className="mt-5">
          {example.steps.map(([name,detail],i)=><li key={name} className="relative flex gap-4 pb-6 last:pb-0">
            {i<2 && <span className="absolute bottom-0 left-4 top-8 border-l border-dashed border-teal-200/50"/>}
            <span className={'grid h-8 w-8 shrink-0 place-items-center rounded-full font-mono text-xs '+(i===2?'bg-lime-200 text-slate-950':'border border-teal-200/50 text-teal-100')}>0{i+1}</span>
            <div className="pt-1"><h3 className="font-semibold">{name}</h3><p className="mt-1 text-sm leading-relaxed text-teal-50/80">{detail}</p></div>
          </li>)}
        </ol>
      </div>
    </section>
  );
}
