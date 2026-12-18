import PromptBuilder from './PromptBuilder';
import { getProductBySlug } from '@/lib/products';

export const metadata = {
  title: 'Generador de prompts gratis en español',
  description: 'Elige una tarea, personaliza los datos y copia tu prompt para ChatGPT, Claude o Gemini sin registrarte. Crea clases, correos o calendarios de contenidos.',
  alternates: { canonical: '/generador' },
};

import { tasks } from '@/lib/prompt-tasks';

export default function GeneratorPage() {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-12 sm:py-16">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-semibold text-blue-700">Gratis · Sin registro</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-slate-950">Generador de prompts</h1>
        <p className="mt-3 mb-8 text-slate-600">Personaliza el ejemplo y copia el resultado en ChatGPT, Claude o Gemini.</p>
        <PromptBuilder tasks={tasks.map(task => {
          const product = getProductBySlug(task.slug)!;
          return { ...task, product: product.name, price: product.price };
        })} />
      </div>
    </div>
  );
}
