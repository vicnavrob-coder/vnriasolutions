import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Compra Exitosa | VNR IA Solutions',
  description: 'Tu compra se ha completado correctamente',
};

export default function CheckoutSuccessPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-black text-white mb-4">
          ¡Compra Completada!
        </h1>

        {/* Message */}
        <p className="text-gray-400 text-lg mb-8">
          Gracias por tu compra. En unos minutos recibiras un email con los detalles y el acceso a tu producto.
        </p>

        {/* Info Box */}
        <div className="bg-gray-900 rounded-xl p-6 mb-8 text-left">
          <h3 className="text-white font-bold mb-3">Proximos pasos:</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              Revisa tu bandeja de entrada (y spam)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              Descarga tu producto desde el enlace del email
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 mt-1">✓</span>
              Si tienes dudas, contactanos
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="space-y-3">
          <Link
            href="/tienda"
            className="block w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-6 py-3 rounded-xl font-bold transition"
          >
            Seguir Comprando
          </Link>
          <Link
            href="/"
            className="block w-full border border-gray-700 hover:border-gray-600 text-gray-300 hover:text-white px-6 py-3 rounded-xl font-medium transition"
          >
            Volver al Inicio
          </Link>
        </div>

        {/* Support */}
        <p className="mt-8 text-gray-500 text-sm">
          ¿Problemas con tu compra?{' '}
          <a href="mailto:VNR.IAsolutions@gmail.com" className="text-purple-400 hover:text-purple-300">
            Contactanos
          </a>
        </p>
      </div>
    </div>
  );
}
