'use client';

import { useEffect, useRef, useState } from 'react';
import { createSculpture } from './geometry';
import s from './studio.module.css';

const shapes=['Nudo','Infinito','Órbita'];
export default function Sculpture(){
  const ref=useRef<HTMLCanvasElement>(null);
  const [shape,setShape]=useState(0);
  const [paused,setPaused]=useState(false);
  const [ready,setReady]=useState(false);
  const target=useRef(0);
  const stop=useRef(false);
  const wake=useRef(()=>{});
  useEffect(()=>{
    const canvas=ref.current!;
    const renderer=createSculpture(canvas);
    if(!renderer)return;
    const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame=0,visible=true,prev=0,t=0,x=0,y=0,tx=0,ty=0;
    const w=[1,0,0];
    function schedule(){if(!frame&&visible&&!document.hidden)frame=requestAnimationFrame(draw);}
    function draw(now:number){
      frame=0;
      if(!visible||document.hidden)return;
      if(now-prev<32&&!stop.current){schedule();return;}
      const dt=Math.min(64,now-prev);
      prev=now;
      if(!stop.current)t+=dt*.00065;
      const rate=stop.current?1:1-Math.exp(-dt*.006);
      x+=(tx-x)*rate;y+=(ty-y)*rate;
      for(let i=0;i<3;i++)w[i]+=((target.current===i?1:0)-w[i])*rate;
      renderer!.draw(t,x,y,w);
      if(!stop.current)schedule();
    }
    function resize(){
      canvas.width=canvas.height=Math.min(1280,Math.round(canvas.clientWidth*Math.min(2,window.devicePixelRatio)));
      schedule();
    }
    function move(e:PointerEvent){
      if(stop.current||e.pointerType==='touch')return;
      const box=canvas.getBoundingClientRect();
      tx=((e.clientX-box.left)/box.width-.5)*1.4;
      ty=((e.clientY-box.top)/box.height-.5)*1.4;
    }
    function reset(){tx=ty=0;}
    function preference(){stop.current=reduced.matches;setPaused(stop.current);schedule();}
    function lost(){setReady(false);visible=false;cancelAnimationFrame(frame);frame=0;}
    canvas.addEventListener('webglcontextlost',lost);
    const observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();});
    const size=new ResizeObserver(resize);
    observer.observe(canvas);size.observe(canvas);
    canvas.addEventListener('pointermove',move);canvas.addEventListener('pointerleave',reset);
    document.addEventListener('visibilitychange',schedule);
    reduced.addEventListener('change',preference);
    wake.current=schedule;preference();resize();setReady(true);
    return ()=>{
      canvas.removeEventListener('webglcontextlost',lost);observer.disconnect();size.disconnect();cancelAnimationFrame(frame);
      canvas.removeEventListener('pointermove',move);canvas.removeEventListener('pointerleave',reset);
      document.removeEventListener('visibilitychange',schedule);reduced.removeEventListener('change',preference);
      renderer!.dispose();
    };
  },[]);
  return <div className={s.art}>
    <div className={s.orbit} aria-hidden="true"/>
    <canvas ref={ref} aria-hidden="true" style={{opacity:ready?1:0}}/>
    {!ready && <div className={s.fallback} style={{backgroundImage:`url(/studio/forma-${shape}.webp)`}}/>}
    <div className={s.controls} role="group" aria-label="Elige una forma en 3D">
      {shapes.map((name,i)=><button key={name} aria-pressed={shape===i} onClick={()=>{target.current=i;setShape(i);wake.current();}}>{name}</button>)}
      {ready&&<button className={s.pause} aria-label={paused?'Reanudar movimiento':'Pausar movimiento'} onClick={()=>{stop.current=!paused;setPaused(!paused);wake.current();}}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d={paused?'M4 2l10 6-10 6Z':'M3 2h3v12H3zm7 0h3v12h-3z'}/></svg>
      </button>}
    </div>
  </div>
}
