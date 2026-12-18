'use client';

import { useState } from 'react';

const cuts = [
  { time: '00:14:08', seconds: 24, text: '¿Y si saltamos desde aquí?', offset: 12 },
  { time: '01:06:12', seconds: 38, text: '¡Por fin llegamos a la cima!', offset: 49 },
  { time: '01:43:51', seconds: 19, text: 'Mirad lo que hay al otro lado.', offset: 79 },
];

export default function ClipExample() {
  const [index, setIndex] = useState(1);
  const [vertical, setVertical] = useState(true);
  const cut = cuts[index];
  return (
    <div className="min-w-0 rounded-3xl border border-white/20 bg-[#100d22] p-4 text-white shadow-2xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="text-xs font-medium text-violet-200">Ejemplo interactivo</span>
        <div role="group" aria-label="Formato de vídeo" className="flex gap-1 rounded-xl bg-white/10 p-1">
          {['9:16', '16:9'].map((label,i) => (
            <button key={label} type="button" aria-pressed={vertical === (i === 0)} onClick={() => setVertical(i === 0)}
              className="rounded-lg px-3 py-2 text-xs font-bold aria-pressed:bg-teal-200 aria-pressed:text-slate-950">{label}</button>
          ))}
        </div>
      </div>
      <div className="my-4 grid h-64 place-items-center overflow-hidden rounded-xl bg-black/25 sm:h-72">
        <div className={'relative overflow-hidden rounded-lg ' + (vertical ? 'aspect-[9/16] h-full' : 'aspect-video w-full')}>
          <svg viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" aria-hidden="true" className="absolute inset-0 h-full w-full">
            <defs>
              <linearGradient id="sky" x2="0" y2="1"><stop stopColor={['#243fa6','#4322a0','#142761'][index]}/><stop offset=".65" stopColor={['#63dbed','#ff899b','#6a84db'][index]}/></linearGradient>
              <linearGradient id="sun" x2="0" y2="1"><stop stopColor="#fffbd4"/><stop offset="1" stopColor="#ffb76d"/></linearGradient>
            </defs>
            <rect width="640" height="360" fill="url(#sky)"/>
            <circle cx={280+index*42} cy={93+index*19} r="52" fill="url(#sun)"/>
            <path fill="#754bb3" d="M0 162 60 124 123 168 190 102 288 189 362 135 404 166 538 72 640 177V360H0Z"/>
            <path fill="#493381" d="M0 161 156 200 221 157 324 231 426 138 520 200 640 115V360H0Z"/>
            <path fill="#24204d" d="M0 216 176 255 270 194 333 240 473 211 640 266V360H0Z"/>
            <path fill="#11102e" d="M0 240 130 286 203 274 309 218 352 219 460 293 640 252V360H0Z"/>
            <g fill="#11102e" transform={'translate('+(310+index*12)+' 220)'}>
              <circle cy="-40" r="7"/><path d="M-7-32H7L11 1H4L0-15-4 1H-11Z"/>
              <path stroke="#11102e" strokeWidth="6" strokeLinecap="round" fill="none" d={index===1?'M-18-46 0-25 18-46':'M-10-16 0-30 12-19'}/>
              <path fill="#54f6d5" d="M-5-34 6-33 6-29-10-28-35-36-12-33Z"/>
            </g>
          </svg>
          <div className="absolute inset-x-2 bottom-[12%] text-center text-sm font-bold leading-snug">
            <span className="box-decoration-clone rounded bg-black/80 px-1.5 py-0.5">{cut.text}</span>
          </div>
        </div>
      </div>
      <div className="flex justify-between gap-2 text-xs text-violet-200" aria-live="polite">
        <span>{vertical ? 'Shorts · TikTok · Reels' : 'YouTube horizontal'}</span>
        <span className="font-mono">{cut.time} · {cut.seconds} s</span>
      </div>
      <div className="relative my-4 flex h-11 items-center gap-[2px]" aria-hidden="true">
        {Array.from({length:76},(_,i)=><span key={i} className="flex-1 rounded bg-violet-400/60" style={{height: (15 + (i*53)%77)+'%'}}/>)}
        <div className="absolute inset-y-0 w-[13%] rounded border-2 border-teal-200 bg-teal-200/25" style={{left: cut.offset+'%'}}/>
      </div>
      <div role="group" aria-label="Elige un momento del directo" className="grid grid-cols-3 gap-2">
        {cuts.map((item,i)=><button key={item.time} type="button" aria-pressed={index===i} onClick={()=>setIndex(i)}
          className="rounded-xl border border-white/20 py-3 text-xs font-semibold aria-pressed:border-teal-200 aria-pressed:text-teal-200">Clip {i+1}</button>)}
      </div>
      <p className="mt-3 text-xs leading-relaxed text-violet-200">Elige un clip y cambia el formato. Esta simulación usa ilustraciones y textos de ejemplo.</p>
    </div>
  );
}
