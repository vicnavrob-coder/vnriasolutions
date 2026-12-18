import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Cómo solicitar software a medida, consultar un proyecto de automatización y acceder a los recursos digitales de VNR.IAsolutions.',
  alternates: { canonical: '/faq' },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Puedo pedir un programa para mi negocio?',
    a: 'Sí. Desde la portada puedes describir tu tarea y preparar un correo. Con un ejemplo sin datos privados podemos estudiar el proyecto y definir alcance, plazos y precio.',
  },
  {
    q: '¿Cómo sé si necesito inteligencia artificial?',
    a: 'Si basta con seguir reglas fijas, como copiar los datos de un formulario a una hoja de cálculo, podemos automatizar esos pasos. Para interpretar textos o clasificar mensajes podemos valorar la IA y dejar la revisión final en tus manos.',
  },
  {
    q: '¿Cómo recibo un producto digital después de pagar?',
    a: 'Al terminar el pago llegas a la página de tu producto, con el contenido completo. Desde ahí puedes descargarlo o guardarlo en PDF. Guarda el enlace: es permanente y sirve para volver cuando quieras.',
  },
  {
    q: '¿Los prompts funcionan con Claude, Gemini y otras IA además de ChatGPT?',
    a: 'Sí. Están escritos en lenguaje natural y funcionan con cualquier asistente conversacional: ChatGPT, Claude, Gemini, Copilot o Perplexity.',
  },
  {
    q: '¿Qué métodos de pago aceptáis?',
    a: 'Tarjeta de crédito o débito a través de Stripe, la pasarela de pago segura. No vemos ni guardamos los datos de tu tarjeta.',
  },
  {
    q: '¿Puedo devolver un producto digital?',
    a: 'Como se entrega al instante, antes de pagar aceptas recibirlo de inmediato y renuncias al desistimiento de 14 días. Si el producto no se corresponde con su descripción o tiene un defecto, escríbenos y lo corregimos o te devolvemos el dinero.',
  },
  {
    q: '¿Puedo compartir los productos digitales?',
    a: 'La licencia es para tu uso personal o profesional. No está permitido revenderlos ni redistribuirlos.',
  },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function FaqPage() {
  return (
    <div className="bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <h1 className="text-3xl font-bold text-slate-900 mb-8">Preguntas frecuentes</h1>
        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQS.map((f) => (
            <details key={f.q} className="group py-4">
              <summary className="cursor-pointer list-none flex justify-between gap-4 font-medium text-slate-900">
                {f.q}
                <span className="text-slate-400 group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-slate-600 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-slate-600">
          ¿Otra duda? Escríbenos a <a href={`mailto:${LEGAL.email}`} className="text-blue-600 underline">{LEGAL.email}</a>.
          Consulta también las <Link href="/legal/condiciones" className="text-blue-600 underline">condiciones de venta</Link>.
        </p>
      </div>
    </div>
  );
}
