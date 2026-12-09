'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// Añade un botón "Copiar" a cada bloque de código dentro de .article-content
// (artículos, kit gratuito, muestras y productos comprados).
export default function CopyCodeButtons() {
  const pathname = usePathname();

  useEffect(() => {
    const add = () => {
      document.querySelectorAll<HTMLPreElement>('.article-content pre').forEach((pre) => {
        if (pre.dataset.copy) return;
        pre.dataset.copy = '1';
        pre.style.position = 'relative';
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'no-print copy-btn';
        btn.textContent = 'Copiar';
        btn.setAttribute('aria-label', 'Copiar al portapapeles');
        btn.addEventListener('click', async () => {
          const text = pre.querySelector('code')?.innerText ?? pre.innerText;
          try {
            await navigator.clipboard.writeText(text.replace(/\nCopiar$/, ''));
            btn.textContent = '¡Copiado!';
          } catch {
            btn.textContent = 'Selecciona y copia';
          }
          setTimeout(() => (btn.textContent = 'Copiar'), 1800);
        });
        pre.appendChild(btn);
      });
    };
    add();
    const t = setTimeout(add, 600);
    return () => clearTimeout(t);
  }, [pathname]);

  return null;
}
