import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pago cancelado',
  description: 'El proceso de pago ha sido cancelado',
};

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center">
        {/* Cancel Icon */}
        <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          Pago Cancelado
        </h1>

        {/* Message */}
        <p className="text-slate-600 text-lg mb-8">
          Has cancelado el proceso de pago. No se ha realizado ningún cargo a tu tarjeta.
        </p>

        {/* Info Box */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 text-left">
          <h3 className="text-slate-900 font-semibold mb-4">¿Tienes dudas?</h3>
          <ul className="space-y-3 text-slate-600">
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Puedes volver a intentarlo cuando quieras</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Aceptamos todas las tarjetas principales</span>
            </li>
            <li className="flex items-start gap-3">
              <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              <span>Pagos 100% seguros con Stripe</span>
            </li>
          </ul>
        </div>

        {/* Payment methods info */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <div>
              <p className="text-blue-900 font-medium text-sm">Pago seguro</p>
              <p className="text-blue-700 text-sm">
                Todos los pagos están protegidos con encriptación SSL de Stripe.
              </p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/tienda"
            className="block w-full bg-slate-900 hover:bg-slate-800 text-white px-6 py-3 rounded-lg font-medium transition"
          >
            Volver a la Tienda
          </Link>
          <a
            href="mailto:VNR.IAsolutions@gmail.com?subject=Problema%20con%20el%20pago"
            className="block w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-lg font-medium transition"
          >
            Contactar Soporte
          </a>
        </div>

        {/* Help */}
        <p className="mt-8 text-slate-500 text-sm">
          ¿Error en el pago?{' '}
          <a href="mailto:VNR.IAsolutions@gmail.com" className="text-blue-600 hover:text-blue-700 font-medium">
            Te ayudamos
          </a>
        </p>
      </div>
    </div>
  );
}
