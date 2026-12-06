'use client';

import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Suspense } from 'react';

function SuccessContent() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'digital';
  const isPhysical = type === 'physical';

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-4 py-16">
      <div className="max-w-md w-full text-center">
        {/* Success Icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-3xl font-bold text-slate-900 mb-4">
          ¡Compra Completada!
        </h1>

        {/* Message */}
        <p className="text-slate-600 text-lg mb-8">
          {isPhysical
            ? 'Gracias por tu compra. Hemos recibido tu pedido y lo estamos procesando.'
            : 'Gracias por tu compra. En unos minutos recibirás un email con los detalles y el acceso a tu producto.'}
        </p>

        {/* Info Box - Different for physical vs digital */}
        {isPhysical ? (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 text-left">
            <h3 className="text-slate-900 font-semibold mb-4">Próximos pasos:</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-sm font-semibold">1</span>
                </span>
                <span>Recibirás un email de confirmación con los detalles del pedido</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-sm font-semibold">2</span>
                </span>
                <span>Procesamos tu pedido en 24-48 horas hábiles</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-sm font-semibold">3</span>
                </span>
                <span>Recibirás el número de seguimiento cuando se envíe</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-blue-600 text-sm font-semibold">4</span>
                </span>
                <span>Entrega estimada: 7-15 días hábiles</span>
              </li>
            </ul>
          </div>
        ) : (
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-6 mb-8 text-left">
            <h3 className="text-slate-900 font-semibold mb-4">Próximos pasos:</h3>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Revisa tu bandeja de entrada (y la carpeta de spam)</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Descarga tu producto desde el enlace del email</span>
              </li>
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Acceso inmediato y de por vida a tu compra</span>
              </li>
            </ul>
          </div>
        )}

        {/* Order confirmation note */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-8 text-left">
          <div className="flex items-start gap-3">
            <svg className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <div>
              <p className="text-blue-900 font-medium text-sm">Email de confirmación</p>
              <p className="text-blue-700 text-sm">
                Hemos enviado un email de confirmación a tu dirección. Si no lo recibes en 10 minutos, revisa tu carpeta de spam.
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
            Seguir Comprando
          </Link>
          <Link
            href="/"
            className="block w-full bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-lg font-medium transition"
          >
            Volver al Inicio
          </Link>
        </div>

        {/* Support */}
        <p className="mt-8 text-slate-500 text-sm">
          ¿Problemas con tu compra?{' '}
          <a href="mailto:VNR.IAsolutions@gmail.com" className="text-blue-600 hover:text-blue-700 font-medium">
            Contáctanos
          </a>
        </p>
      </div>
    </div>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-slate-600">Cargando...</div>
      </div>
    }>
      <SuccessContent />
    </Suspense>
  );
}
