'use client';

import Link from 'next/link';
import { useState } from 'react';
import { sectors } from '@/lib/sectors';
import MegaMenu from './MegaMenu';
import SearchBar from './SearchBar';

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const mainSectors = Object.values(sectors).slice(0, 4);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-950/95 backdrop-blur-md border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link href="/" className="text-2xl font-black text-white">
            VNR<span className="text-purple-500">IA</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            <div
              className="relative"
              onMouseEnter={() => setActiveMenu('tienda')}
              onMouseLeave={() => setActiveMenu(null)}
            >
              <Link
                href="/tienda"
                className="px-4 py-2 text-gray-300 hover:text-white font-medium transition"
              >
                Tienda
              </Link>
              {activeMenu === 'tienda' && <MegaMenu />}
            </div>

            {mainSectors.map((sector) => (
              <Link
                key={sector.id}
                href={`/tienda/${sector.slug}`}
                className="px-3 py-2 text-gray-400 hover:text-white text-sm font-medium transition flex items-center gap-1"
              >
                <span>{sector.icon}</span>
                <span className="hidden xl:inline">{sector.name.split(' ')[0]}</span>
              </Link>
            ))}

            <Link
              href="/blog"
              className="px-4 py-2 text-gray-400 hover:text-white font-medium transition"
            >
              Blog
            </Link>
          </div>

          <div className="flex items-center gap-4">
            <SearchBar />
            <Link
              href="/tienda"
              className="hidden sm:inline-flex bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-4 py-2 rounded-lg font-bold text-sm transition"
            >
              Ver Tienda
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-gray-400 hover:text-white transition"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden bg-gray-900 border-t border-gray-800">
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/tienda"
              className="block px-4 py-3 text-white font-medium hover:bg-gray-800 rounded-lg transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tienda
            </Link>
            {Object.values(sectors).map((sector) => (
              <Link
                key={sector.id}
                href={`/tienda/${sector.slug}`}
                className="flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span>{sector.icon}</span>
                <span>{sector.name}</span>
              </Link>
            ))}
            <Link
              href="/blog"
              className="block px-4 py-3 text-gray-400 hover:text-white hover:bg-gray-800 rounded-lg transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Blog
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
