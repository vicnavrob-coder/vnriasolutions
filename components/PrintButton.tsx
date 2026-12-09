'use client';

export default function PrintButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      Guardar en PDF / imprimir
    </button>
  );
}
