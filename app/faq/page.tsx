import type { Metadata } from 'next';
import Link from 'next/link';
import { LEGAL } from '@/lib/legal';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes',
  description: 'Cómo recibes los productos digitales, envíos de accesorios, pagos, devoluciones y soporte en VNR IA Solutions.',
  alternates: { canonical: '/faq' },
};

const FAQS: { q: string; a: string }[] = [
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
    q: '¿Cuánto tarda un accesorio en llegar?',
    a: 'El envío estándar es gratuito y tarda entre 7 y 15 días hábiles. El prioritario (9,99 €) tarda entre 5 y 10. Enviamos a la Unión Europea, con el IVA de importación incluido en el precio.',
  },
  {
    q: '¿Cómo sigo mi pedido?',
    a: 'Tras el pago llegas a la página de tu pedido. Ahí verás su estado y el número de seguimiento en cuanto salga del almacén. Guarda esa página en marcadores.',
  },
  {
    q: '¿Puedo devolver un accesorio?',
    a: 'Sí, tienes 14 días desde que lo recibes. Si llega dañado o no funciona, te lo cambiamos o te devolvemos el dinero sin coste para ti.',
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
