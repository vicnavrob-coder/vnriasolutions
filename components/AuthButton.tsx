'use client';

import Link from 'next/link';
import { signOut, useSession } from 'next-auth/react';
import { useEffect, useRef, useState } from 'react';

export default function AuthButton() {
  const { data: session, status } = useSession();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, []);

  if (status === 'loading') return <div className="w-8 h-8 rounded-full bg-slate-100" aria-hidden="true" />;

  if (!session?.user) {
    return (
      <Link href="/entrar" className="text-sm font-medium text-slate-700 hover:text-slate-900 px-2 py-2">
        Entrar
      </Link>
    );
  }

  const initial = (session.user.name || session.user.email || '?').charAt(0).toUpperCase();
  return (
    <div className="relative" ref={ref}>
      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Menú de tu cuenta"
        className="w-8 h-8 rounded-full overflow-hidden bg-blue-600 text-white text-sm font-semibold flex items-center justify-center ring-2 ring-white hover:ring-blue-200"
      >
        {session.user.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={session.user.image} alt="" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
        ) : (
          initial
        )}
      </button>
      {open && (
        <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white shadow-lg py-2 text-sm">
          <p className="px-4 py-2 text-slate-500 truncate">{session.user.email}</p>
          <Link href="/cuenta" onClick={() => setOpen(false)} className="block px-4 py-2 text-slate-700 hover:bg-slate-50">Mi cuenta y compras</Link>
          <Link href="/kit-gratis" onClick={() => setOpen(false)} className="block px-4 py-2 text-slate-700 hover:bg-slate-50">Kit gratuito</Link>
          <button onClick={() => signOut({ callbackUrl: '/' })} className="block w-full text-left px-4 py-2 text-slate-700 hover:bg-slate-50">
            Cerrar sesión
          </button>
        </div>
      )}
    </div>
  );
}
