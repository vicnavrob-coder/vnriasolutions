'use client';

import { useState } from 'react';
import s from './studio/studio.module.css';

const examples = [
  {
    label:'Correos', title:'Una solicitud de presupuesto',
    from:'Bandeja de entrada', source:'«Necesitamos instalar 2 equipos en la oficina. ¿Podríais venir el martes? ¿Cuánto costaría?»',
    process:'La IA extrae los datos', fields:[['Servicio','Instalación'],['Unidades','2 equipos'],['Fecha','Martes'],['Falta','Dirección']],
    result:'Respuesta para revisar', output:'Gracias por escribirnos. ¿En qué dirección haríamos la instalación? Así podemos calcular el desplazamiento y confirmar el martes.',
    task:'Quiero organizar las solicitudes de presupuesto que recibo por correo y preparar respuestas para revisarlas.',
  },
  {
    label:'Informes', title:'El resumen de cada viernes',
    from:'Tres partes de trabajo', source:'Diseño · 12 horas\nDesarrollo · 24 horas\nRevisión · 4 horas pendientes de validar',
    process:'El sistema agrupa las horas', fields:[['Registradas','40 h'],['Validadas','36 h'],['Pendientes','4 h']],
    result:'Resumen para el equipo', output:'Esta semana se han registrado 40 horas. Quedan por confirmar las 4 horas de revisión antes de cerrar el informe.',
    task:'Quiero reunir partes de trabajo y preparar un resumen semanal con los datos que faltan por validar.',
  },
  {
    label:'Citas', title:'Un cambio de hora',
    from:'Mensaje de un cliente', source:'«Me ha surgido un imprevisto. ¿Podemos pasar la cita del lunes al jueves por la tarde?»',
    process:'Consulta de disponibilidad', fields:[['Día','Jueves'],['Duración','30 min'],['Huecos','16:30 · 18:00']],
    result:'Propuesta para confirmar', output:'El jueves tenemos disponibles las 16:30 y las 18:00. ¿Qué hora prefieres? Conservamos tu cita original hasta que nos confirmes.',
    task:'Quiero gestionar los cambios de cita y preparar alternativas según la disponibilidad de mi agenda.',
  },
];

export default function WorkExample({onChoose}:{onChoose:(task:string)=>void}){
  const [current,setCurrent]=useState(0);
  const [run,setRun]=useState(0);
  const ex=examples[current];
  return <div className={s.lab}>
    <div className={s.tabs} role="group" aria-label="Elige una simulación">
      {examples.map((item,i)=><button key={item.label} aria-pressed={current===i} onClick={()=>{setCurrent(i);setRun(run+1)}}>{item.label}</button>)}
    </div>
    <div className={s.panel} aria-live="polite">
      <div className={s.panelHead}><h3>{ex.title}</h3><button onClick={()=>setRun(run+1)}>↻ Repetir</button></div>
      <ol key={run} className={s.flow}>
        <li><span>01 / Entrada</span><h4>{ex.from}</h4><p>{ex.source}</p></li>
        <li><span>02 / Proceso</span><h4>{ex.process}</h4><dl>{ex.fields.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></li>
        <li><span>03 / Resultado</span><h4>{ex.result}</h4><p>{ex.output}</p></li>
      </ol>
      <div className={s.panelEnd}><small>Simulación con datos ficticios</small>
        <a href="#proyecto" onClick={()=>onChoose(ex.task)}>Adaptar este ejemplo a mi trabajo ↗</a>
      </div>
    </div>
  </div>
}
