'use client';

import Link from 'next/link';
import { useState } from 'react';
import { tasks } from '@/lib/prompt-tasks';
import { trackEvent } from './GoogleAnalytics';

export default function PromptPreview({ offers }: { offers: { name: string; price: number }[] }) {
  const [index, setIndex] = useState(2);
  const [topics, setTopics] = useState(() => tasks.map(task => task.example));
  const [feedback, setFeedback] = useState('');
  const task = tasks[index];
  const topic = topics[index].trim();
  const prompt = task.instruction + ': ' + topic + (/[.!?…]$/.test(topic) ? '' : '.') + '\n\n' + task.format;
  async function copy() {
    try {
      await navigator.clipboard.writeText(prompt);
      setFeedback('Copiado. Pégalo en tu chat de IA.');
      trackEvent('prompt_copy', 'home', task.slug);
    } catch {
      setFeedback('Selecciona el texto de arriba y cópialo manualmente.');
    }
  }
  return (
    <div className="min-w-0 rounded-3xl bg-white p-4 sm:p-6 text-slate-950 shadow-2xl ring-1 ring-white/30">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold text-lg tracking-tight">Prueba un prompt</h2>
        <span className="text-xs text-teal-800 font-medium">Sin registro</span>
      </div>
      <div role="group" aria-label="Elige tu tarea" className="mt-4 flex rounded-xl bg-slate-100 p-1">
        {tasks.map((t,i) => (
          <button key={t.slug} aria-pressed={index === i} onClick={() => {
            setIndex(i); setFeedback(''); trackEvent('prompt_select', 'home', t.slug);
          }} className="flex-1 rounded-lg py-2.5 text-xs sm:text-sm font-semibold text-slate-600 aria-pressed:bg-white aria-pressed:shadow-sm aria-pressed:text-blue-700">
            {['Clase','TFG','Correo','Redes'][i]}
          </button>
        ))}
      </div>
      <label className="mt-5 block text-xs text-slate-600 font-semibold" htmlFor="home-topic">Personaliza el ejemplo</label>
      <textarea id="home-topic" rows={2} maxLength={350} value={topics[index]} onChange={e => {
        setTopics(topics.map((v,i) => i === index ? e.target.value : v)); setFeedback('');
      }} className="mt-2 block w-full rounded-xl border border-slate-300 p-3 text-base leading-snug focus:ring-2 focus:ring-blue-500" />
      <div className="my-4 min-h-32 border-l-2 border-blue-400 pl-4 text-sm leading-relaxed text-slate-700 whitespace-pre-line break-words select-all">
        {topic ? prompt : 'Escribe tu tema para preparar el prompt.'}
      </div>
      <button disabled={!topic} onClick={copy} className="w-full rounded-xl bg-blue-700 py-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50">Copiar prompt</button>
      <p role="status" className="mt-2 text-center text-xs text-slate-600">{feedback || 'Úsalo en ChatGPT, Claude o Gemini.'}</p>
      <Link href={'/tienda/producto/' + task.slug} onClick={() => trackEvent('select_product','home',task.slug)}
        className="mt-4 flex items-center justify-between gap-3 border-t pt-4 text-sm font-semibold text-blue-700 hover:underline">
        <span>{offers[index].name}</span><span className="whitespace-nowrap">{offers[index].price} € →</span>
      </Link>
    </div>
  );
}
