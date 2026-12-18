import ConfirmedPurchase from '@/components/ConfirmedPurchase';
import type { Metadata } from 'next';
import Link from 'next/link';
import { getProductBySlug } from '@/lib/products';
import { readProductContent } from '@/lib/product-content';
import { renderArticle } from '@/lib/markdown';
import { getCheckoutSession, isSessionPaid, maskEmail } from '@/lib/stripe-session';
import PrintButton from '@/components/PrintButton';

// Página de acceso a un producto digital comprado: se valida el pago con Stripe
// en cada visita. El enlace (con session_id) es el acceso permanente del cliente.
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Tu descarga',
  robots: { index: false, follow: false },
};

const SUPPORT_EMAIL = 'VNR.IAsolutions@gmail.com';

function Notice({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="max-w-xl mx-auto px-4 py-20 text-center">
      <h1 className="text-2xl font-bold text-slate-900 mb-4">{title}</h1>
      <div className="text-slate-600 space-y-4">{children}</div>
      <p className="mt-8 text-sm text-slate-500">
        ¿Necesitas ayuda? Escríbenos a{' '}
        <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-600 font-medium">{SUPPORT_EMAIL}</a>
      </p>
    </div>
  );
}

export default async function DescargaPage({ searchParams }: { searchParams: { session_id?: string } }) {
  const session = await getCheckoutSession(searchParams.session_id);

  if (!session || session.metadata?.product_type !== 'digital') {
    return (
      <Notice title="Enlace no válido">
        <p>No encontramos ninguna compra con este enlace. Usa el enlace completo que apareció al terminar el pago.</p>
      </Notice>
    );
  }

  if (!isSessionPaid(session) && session.status === 'expired') {
    return (
      <Notice title="Esta compra no se completó">
        <p>El pago no llegó a realizarse y la sesión ha caducado. No se te ha cobrado nada.</p>
        <p><Link href="/tienda" className="text-blue-600 font-medium">Volver a la tienda</Link></p>
      </Notice>
    );
  }

  if (!isSessionPaid(session)) {
    return (
      <Notice title="Estamos confirmando tu pago">
        <p>Tu banco todavía no ha confirmado el pago. En cuanto lo haga, tu producto aparecerá aquí.</p>
        <p>Guarda esta página en marcadores y vuelve a abrirla en unos minutos.</p>
      </Notice>
    );
  }

  const slug = session.metadata.product_slug ?? '';
  const product = getProductBySlug(slug);
  const markdown = readProductContent(slug);

  if (!product || !markdown) {
    console.error('DOWNLOAD_MISSING:', session.id.slice(-12), slug);
    return (
      <Notice title="Tu compra está confirmada">
        <p>
          Hemos tenido un problema al preparar tu descarga. Escríbenos indicando este código y te lo enviamos
          en el día: <strong className="font-mono">{session.id.slice(-12)}</strong>
        </p>
      </Notice>
    );
  }

  const { html, toc } = renderArticle(markdown);
  const email = maskEmail(session.customer_details?.email);

  return (
    <div className="bg-white">
      <ConfirmedPurchase session={session} />
      <div className="no-print bg-green-50 border-b border-green-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <p className="text-green-800 font-semibold">✓ Compra confirmada{email ? ` · ${email}` : ''}</p>
          <p className="text-green-900 text-sm mt-1">
            <strong>Guarda esta página en marcadores:</strong> es tu acceso permanente al producto. También puedes
            descargarlo para tenerlo siempre contigo.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            <PrintButton className="bg-slate-900 hover:bg-slate-800 text-white text-sm font-medium px-4 py-2 rounded-lg" />
            <a
              href={`/api/descarga?session_id=${encodeURIComponent(session.id)}`}
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-800 text-sm font-medium px-4 py-2 rounded-lg"
            >
              Descargar archivo de texto (.md)
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-6">{product.name}</h1>

        {toc.length > 2 && (
          <details className="no-print mb-8 border border-slate-200 rounded-xl p-4 bg-slate-50" open>
            <summary className="font-semibold text-slate-900 cursor-pointer">Índice</summary>
            <ol className="mt-3 space-y-2 text-sm">
              {toc.map((item) => (
                <li key={item.id}>
                  <a href={`#${item.id}`} className="text-slate-600 hover:text-blue-600">{item.text}</a>
                </li>
              ))}
            </ol>
          </details>
        )}

        <article className="article-content" dangerouslySetInnerHTML={{ __html: html }} />

        <p className="no-print mt-12 text-sm text-slate-500">
          ¿Dudas con tu compra? Escríbenos a{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-blue-600 font-medium">{SUPPORT_EMAIL}</a>.{' '}
          <Link href="/tienda" className="text-blue-600 font-medium">Ver más productos</Link>
        </p>
      </div>
    </div>
  );
}
