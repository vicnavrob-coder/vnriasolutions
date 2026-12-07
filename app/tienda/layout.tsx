import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | VNR IA Solutions',
    default: 'Tienda',
  },
  description: 'Tienda de productos digitales de IA y accesorios tech. Prompts, cursos, ebooks y gadgets con envío a Europa.',
};

// El menú y el pie de página vienen del layout raíz (app/layout.tsx)
export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
