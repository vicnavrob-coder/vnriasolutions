import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import { getSession, googleEnabled } from '@/lib/auth';
import { emailFromKitCookie, KIT_COOKIE } from '@/lib/contacts';
import { renderArticle } from '@/lib/markdown';
import { readProductContent } from '@/lib/product-content';
import GoogleButton from '@/components/GoogleButton';
import SubscribeForm from '@/components/SubscribeForm';
import PrintButton from '@/components/PrintButton';

export const metadata: Metadata = {
  title: 'Kit de inicio con IA: 25 prompts gratis y guía rápida',
  description:
    'Descarga gratis 25 prompts listos para ChatGPT, Claude y Gemini (productividad, emails, marketing, estudio y vida diaria) y una guía rápida para escribir los tuyos.',
  alternates: { canonical: '/kit-gratis' },
};
export const dynamic = 'force-dynamic';

function outline(md: string) {
  const areas: { title: string; items: string[] }[] = [];
  for (const line of md.split(/\r?\n/)) {
    const h2 = line.match(/^##\s+(.+)/);
    if (h2) areas.push({ title: h2[1].replace(/\*\*/g, ''), items: [] });
    const h3 = line.match(/^###\s+\d+\.\s+(.+)/);
    if (h3 && areas.length) areas[areas.length - 1].items.push(h3[1].replace(/\*\*/g, ''));
  }
  return areas.filter((a) => a.items.length > 0);
}

export default async function KitGratisPage() {
  const md = readProductContent('kit-gratis') || '';
  if (!md) return (
    <div className="mx-auto max-w-xl px-5 py-20">
      <h1 className="text-3xl font-bold">El kit está temporalmente fuera de servicio</h1>
      <p className="my-5">Mientras tanto, prepara una clase, un correo o un plan de estudio sin registrarte.</p>
      <Link className="font-semibold text-blue-700 underline" href="/generador">Abrir el generador gratuito →</Link>
    </div>
  );
  const session = await getSession();
  const unlocked = Boolean(session?.user?.email || emailFromKitCookie(cookies().get(KIT_COOKIE)?.value));

  if (unlocked && md) {
    const { html, toc } = renderArticle(md);
    return (
      <div className="bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-14 lg:grid lg:grid-cols-[1fr_260px] lg:gap-12">
          <div className="min-w-0">
            <p className="text-sm font-medium text-blue-600 mb-2">Recurso gratuito</p>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Kit de inicio con IA: 25 prompts gratis y guía rápida</h1>
            <div className="no-print flex flex-wrap gap-3 mb-8">
              <PrintButton />
              <Link href="/tienda" className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">
                Ver packs completos
              </Link>
            </div>
            <article className="article-content" dangerouslySetInnerHTML={{ __html: html }} />
          </div>
          <aside className="no-print hidden lg:block">
            <div className="sticky top-24">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 mb-3">En este kit</p>
              <ul className="space-y-2 text-sm">
                {toc.map((t) => (
                  <li key={t.id}><a href={`#${t.id}`} className="text-slate-600 hover:text-blue-600">{t.text}</a></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    );
  }

  const areas = outline(md);
  const total = areas.reduce((n, a) => n + a.items.length, 0);

  return (
    <div className="bg-white">
      <section className="bg-gradient-to-br from-slate-900 via-slate-800 to-blue-900 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100 mb-4">Gratis · Sin tarjeta</p>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight">Kit de inicio con IA: {total || 25} prompts listos para usar</h1>
            <p className="mt-4 text-lg text-slate-300">
              Una guía rápida para escribir prompts que funcionan y {total || 25} prompts para el trabajo, los estudios y el día a
              día. Funcionan en ChatGPT, Claude y Gemini.
            </p>
          </div>
          <div className="rounded-2xl bg-white p-6 sm:p-7 text-slate-900 shadow-xl">
            <p className="font-semibold text-lg">Desbloquéalo ahora</p>
            <p className="text-sm text-slate-600 mb-5">Lo verás en esta misma página al instante.</p>
            {googleEnabled && (
              <>
                <GoogleButton callbackUrl="/kit-gratis" label="Desbloquear con Google" />
                <div className="my-5 flex items-center gap-3 text-xs text-slate-400">
                  <span className="h-px flex-1 bg-slate-200" />o con tu email<span className="h-px flex-1 bg-slate-200" />
                </div>
              </>
            )}
            <SubscribeForm source="kit" buttonLabel="Desbloquear gratis" />
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <h2 className="text-2xl font-bold text-slate-900 mb-2">Qué incluye</h2>
        <p className="text-slate-600 mb-8">Cada prompt trae para qué sirve, el texto listo para copiar y un consejo para sacarle más partido.</p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <div className="rounded-xl border border-slate-200 p-5">
            <p className="font-semibold text-slate-900">Guía rápida</p>
            <p className="mt-2 text-sm text-slate-600">La fórmula de un buen prompt (rol, contexto, tarea, formato y restricciones) con un ejemplo de antes y después.</p>
          </div>
          {areas
            .filter((a) => !/guía|siguientes/i.test(a.title))
            .map((a) => (
              <div key={a.title} className="rounded-xl border border-slate-200 p-5">
                <p className="font-semibold text-slate-900">{a.title}</p>
                <ul className="mt-2 space-y-1 text-sm text-slate-600">
                  {a.items.map((i) => (
                    <li key={i} className="flex gap-2"><span className="text-blue-600">✓</span>{i}</li>
                  ))}
                </ul>
              </div>
            ))}
        </div>
      </section>
    </div>
  );
}
