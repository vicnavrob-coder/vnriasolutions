'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: '/', label: 'Inicio' },
    { href: '/tienda', label: 'Tienda' },
    { href: '/tienda/accesorios', label: 'Accesorios' },
    { href: '/blog', label: 'Blog' },
    { href: '/noticias', label: 'Noticias' },
    { href: '/servicios.html', label: 'Servicios' },
  ];

  return (
    <>
      {/* Black Friday Banner */}
      <div className="fixed top-0 left-0 right-0 z-[200] bg-gradient-to-r from-red-600 to-amber-500 text-center py-2.5">
        <Link href="/mega-bundle.html" className="text-white font-bold text-sm hover:underline">
          🔥 BLACK FRIDAY: Hasta 70% OFF - Mega Bundle €147 →
        </Link>
      </div>

      {/* Navigation */}
      <nav className="fixed top-10 left-0 right-0 z-[100] bg-zinc-950/90 backdrop-blur-xl border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 h-14 flex justify-between items-center">
          <Link href="/" className="text-xl font-bold text-white">
            VNR<span className="text-blue-500">.</span>IA
          </Link>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex gap-6 items-center">
            {links.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`text-sm font-medium transition ${
                    pathname === link.href
                      ? 'text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* CTA Button */}
          <div className="flex items-center gap-3">
            <Link
              href="/mega-bundle.html"
              className="hidden sm:inline-flex bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-2 rounded-lg font-semibold text-sm hover:opacity-90 transition"
            >
              MEGA BUNDLE
            </Link>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white p-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Navigation - Simple dropdown */}
        <div className="md:hidden border-t border-zinc-800 bg-zinc-950">
          <div className="px-4 py-2 space-y-1">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`block py-2 text-sm font-medium ${
                  pathname === link.href ? 'text-white' : 'text-zinc-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </>
  );
}
