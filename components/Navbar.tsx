'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/tienda', label: 'Tienda' },
    { href: '/tienda/accesorios', label: 'Accesorios' },
    { href: '/blog', label: 'Blog' },
    { href: '/noticias', label: 'Actualidad' },
  ];

  const closeMenu = () => setIsOpen(false);

  // Activo también en subpáginas (/blog/slug), salvo "Tienda" frente a "Accesorios"
  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/tienda') return pathname === '/tienda' || (pathname.startsWith('/tienda/') && !pathname.startsWith('/tienda/accesorios'));
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex justify-between items-center">
        <Link
          href="/"
          className="text-lg sm:text-xl font-semibold text-slate-900"
          onClick={closeMenu}
        >
          VNR<span className="text-blue-600">.</span>IA Solutions
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? 'text-blue-600'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <Link
            href="/tienda"
            className="hidden sm:inline-flex bg-blue-600 text-white px-4 py-2 rounded-lg font-medium text-sm hover:bg-blue-700 transition-colors"
          >
            Ver productos
          </Link>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            className="md:hidden text-slate-600 p-2 -mr-2"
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

      {/* Mobile Navigation */}
      <div
        className={`md:hidden border-t border-slate-200 bg-white overflow-hidden transition-all duration-200 ease-out ${
          isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-4 py-2">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              className={`block py-3 text-base font-medium border-b border-slate-100 last:border-0 ${
                isActive(link.href) ? 'text-blue-600' : 'text-slate-600'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/tienda"
            onClick={closeMenu}
            className="block mt-4 mb-2 text-center bg-blue-600 text-white py-3 rounded-lg font-medium"
          >
            Ver productos
          </Link>
        </div>
      </div>
    </nav>
  );
}
