import type { Metadata } from 'next';
import UnsubscribeClient from './UnsubscribeClient';

export const metadata: Metadata = { title: 'Darse de baja', robots: { index: false, follow: false } };

export default function BajaPage({ searchParams }: { searchParams: { e?: string; t?: string } }) {
  return (
    <div className="bg-slate-50 min-h-[60vh] flex items-center">
      <div className="w-full max-w-md mx-auto px-4 py-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 text-center">
          <h1 className="text-2xl font-bold text-slate-900">Darse de baja de la newsletter</h1>
          <UnsubscribeClient e={searchParams.e || ''} t={searchParams.t || ''} />
        </div>
      </div>
    </div>
  );
}
