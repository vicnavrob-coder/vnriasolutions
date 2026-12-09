import Link from 'next/link';
import { LEGAL } from '@/lib/legal';

const LINKS = [
  { href: '/legal/aviso-legal', label: 'Aviso legal' },
  { href: '/legal/condiciones', label: 'Condiciones de venta' },
  { href: '/legal/privacidad', label: 'Privacidad' },
  { href: '/legal/cookies', label: 'Cookies' },
];

export default function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        <nav aria-label="Páginas legales" className="flex flex-wrap gap-x-4 gap-y-2 text-sm mb-8">
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="text-blue-600 hover:underline">
              {l.label}
            </Link>
          ))}
        </nav>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">{title}</h1>
        <p className="text-sm text-slate-500 mb-8">Última actualización: {LEGAL.updated}</p>
        <div className="legal-content text-slate-700 leading-relaxed space-y-4 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-slate-900 [&_h2]:mt-8 [&_h2]:mb-2 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1 [&_a]:text-blue-600 [&_a]:underline">
          {children}
        </div>
      </div>
    </div>
  );
}

export function OwnerBlock() {
  return (
    <ul>
      <li>Titular: {LEGAL.ownerName || LEGAL.brand}{LEGAL.ownerName ? ` (${LEGAL.brand})` : ''}</li>
      {LEGAL.taxId && <li>Identificación fiscal: {LEGAL.taxId}</li>}
      {LEGAL.address && <li>Domicilio: {LEGAL.address}</li>}
      <li>Email: <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a></li>
      <li>Sitio web: {LEGAL.website}</li>
    </ul>
  );
}
