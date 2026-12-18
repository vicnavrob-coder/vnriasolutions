'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import AuthButton from './AuthButton';

const LINKS = [
  { href: '/#servicios', label: 'Servicios' },
  { href: '/#demo', label: 'Demo' },
  { href: '/software', label: 'Software' },
  { href: '/blog', label: 'Guías' },
  { href: '/tienda', label: 'Tienda digital' },
];

function SearchBox({ onDone, autoFocus = false }: { onDone?: () => void; autoFocus?: boolean }) {
  const router = useRouter();
  const [q, setQ] = useState('');
  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        const v = q.trim();
        router.push(v ? `/buscar?q=${encodeURIComponent(v)}` : '/buscar');
        setQ('');
        onDone?.();
      }}
      className="relative w-full"
    >
      <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
      </svg>
      <input
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        autoFocus={autoFocus}
        placeholder="Buscar software, guías…"
        aria-label="Buscar en la web"
        className="w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 py-2 text-sm text-slate-900 placeholder-slate-400 outline-none focus:bg-white focus:ring-2 focus:ring-blue-500"
      />
    </form>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => setIsOpen(false), [pathname]);

  const isActive = (href: string) => {
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav data-studio={pathname === '/'} className="no-print fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center gap-4 lg:gap-6">
        <Link href="/" className="brandmark shrink-0 text-lg sm:text-xl font-bold tracking-tight text-slate-900">
          <svg aria-hidden="true" viewBox="0 0 36 32" className="inline-block w-8 mr-2 align-middle" fill="none">
            <path d="M2 3h7L19 23l-4 7z" fill="#59c8ff"/><path d="M13 3h7l3 6 3-6h8L22 26z" fill="#9686ff"/>
          </svg>VNR<span className="text-teal-700">.IA</span>solutions
        </Link>

        <ul className="hidden lg:flex gap-5 items-center">
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-sm font-medium whitespace-nowrap transition-colors ${
                  isActive(link.href) ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="hidden md:block flex-1 max-w-xs ml-auto">
          {pathname !== '/buscar' && <SearchBox />}
        </div>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto md:ml-0">
          <Link
            href="/#proyecto" onClick={() => setIsOpen(false)}
            className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-teal-900 px-3.5 py-2 text-sm font-semibold text-white hover:bg-teal-800 transition-colors whitespace-nowrap"
          >
            Tu proyecto ↗
          </Link>
          <Link href="/buscar" aria-label="Buscar" className="md:hidden p-2 text-slate-600">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M11 18a7 7 0 100-14 7 7 0 000 14z" />
            </svg>
          </Link>
          <AuthButton />
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="lg:hidden text-slate-600 p-2 -mr-2"
            aria-label={isOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {isOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1 shadow-lg">
          <div className="pb-3 md:hidden">
            <SearchBox onDone={() => setIsOpen(false)} />
          </div>
          {LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className={`block rounded-lg px-3 py-2.5 text-base font-medium ${
                isActive(link.href) ? 'bg-blue-50 text-blue-700' : 'text-slate-700 hover:bg-slate-50'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link href="/#proyecto" onClick={() => setIsOpen(false)} className="block rounded-lg px-3 py-2.5 text-base font-semibold text-blue-700 hover:bg-blue-50">
            Cuéntanos tu idea
          </Link>
        </div>
      )}
    </nav>
  );
}
