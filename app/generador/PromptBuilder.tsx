'use client';

import Link from 'next/link';
import { useState } from 'react';
import { trackEvent } from '@/components/GoogleAnalytics';

type Task = {
  name: string; example: string; instruction: string; format: string;
  slug: string; guide: string; product: string; price: number;
};

export default function PromptBuilder({ tasks }: { tasks: Task[] }) {
  const [index, setIndex] = useState(0);
  const [drafts, setDrafts] = useState(tasks.map(t => t.example));
  const [tone, setTone] = useState('Claro y cercano');
  const [status, setStatus] = useState('');
  const task = tasks[index];
  const topic = drafts[index].trim();
  const prompt = topic ? `${task.instruction}: ${topic}\n\n${task.format}\n\nTono: ${tone.toLowerCase()}. Escribe en español. Si te falta información esencial, pregúntame antes de responder.` : '';

  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setStatus('Copiado. Pégalo en tu asistente de IA.');
      trackEvent('prompt_copy', 'engagement', task.slug);
    } catch {
      setStatus('Selecciona el texto del resultado y usa la opción Copiar de tu dispositivo.');
    }
  }

  const field = 'mt-2 block w-full rounded-xl border border-slate-300 bg-white p-3 font-normal text-slate-900';
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="space-y-5 rounded-3xl border bg-white p-6 text-slate-900 shadow-sm">
        <label className="block font-semibold">¿Qué quieres hacer?
          <select className={field} value={index} onChange={e => { setIndex(Number(e.target.value)); setStatus(''); }}>
            {tasks.map((t, i) => <option value={i} key={t.slug}>{t.name}</option>)}
          </select>
        </label>
        <label className="block font-semibold">Tema u objetivo
          <textarea className={field} rows={3} maxLength={500} value={drafts[index]} placeholder={task.example}
            onChange={e => { setDrafts(drafts.map((d, i) => i === index ? e.target.value : d)); setStatus(''); }} />
        </label>
        <label className="block font-semibold">Tono
          <select className={field} value={tone} onChange={e => { setTone(e.target.value); setStatus(''); }}>
            {['Claro y cercano', 'Formal', 'Didáctico', 'Directo'].map(t => <option key={t}>{t}</option>)}
          </select>
        </label>
        <p className="text-sm text-slate-500">El texto se prepara en tu navegador. Evita incluir datos personales.</p>
      </div>
      <div className="min-w-0 rounded-3xl bg-slate-950 p-6 text-white">
        <h2 className="font-semibold text-emerald-300">Tu prompt</h2>
        <p className="my-5 whitespace-pre-wrap break-words leading-relaxed" dir="auto">{prompt || 'Escribe un tema u objetivo para continuar.'}</p>
        <button disabled={!prompt} onClick={copy} className="rounded-xl bg-emerald-300 px-5 py-3 font-semibold text-slate-950 hover:bg-emerald-200 disabled:opacity-50">Copiar prompt</button>
        <p role="status" className="mt-2 text-sm">{status}</p>
        <div className="mt-5 space-y-3 border-t border-slate-700 pt-5 text-sm">
          <Link className="block underline" href={`/blog/${task.guide}`}>Leer la guía gratuita</Link>
          <Link className="block font-semibold text-blue-200 hover:underline" href={`/tienda/producto/${task.slug}`}>{task.product} · {task.price} € →</Link>
        </div>
      </div>
    </div>
  );
}
