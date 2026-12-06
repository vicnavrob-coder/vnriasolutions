import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Pago Cancelado | VNR IA Solutions',
  description: 'El proceso de pago ha sido cancelado',
};

export default function CheckoutCancelPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full text-center">
        {/* Cancel Icon */}
        <div className="w-20 h-20 bg-amber-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-black text-white mb-4">
          Pago Cancelado
        </h1>

        {/* Message */}
        <p className="text-gray-400 text-lg mb-8">
          Has cancelado el proceso de pago. No se ha realizado ningun cargo a tu tarjeta.
        </p>

        {/* Info Box */}
        <div className="bg-gray-900 rounded-xl p-6 mb-8 text-left">
          <h3 className="text-white font-bold mb-3">¿Tienes dudas?</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-purple-400">→</span>
              Puedes volver a intentarlo cuando quieras
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400">→</span>
              Aceptamos todas las tarjetas principales
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-400">→</span>
              Si tienes problemas, escribenos
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/tienda"
            className="block w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-6 py-3 rounded-xl font-bold transition"
          >
            Volver a la Tienda
          </Link>
          <a
            href="mailto:VNR.IAsolutions@gmail.com?subject=Problema%20con%20el%20pago"
            className="block w-full border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white px-6 py-3 rounded-xl font-medium transition"
          >
            Contactar Soporte
          </a>
        </div>

        {/* Help */}
        <p className="mt-8 text-gray-500 text-sm">
          ¿Error en el pago?{' '}
          <a href="mailto:VNR.IAsolutions@gmail.com" className="text-purple-400 hover:text-purple-300">
            Te ayudamos
          </a>
        </p>
      </div>
    </div>
  );
}
