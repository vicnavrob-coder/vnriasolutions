import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    template: '%s | VNR.IAsolutions',
    default: 'Tienda',
  },
  description: 'Recursos digitales de IA en español. Descubre guías, prompts, plantillas y software de VnR.',
};

// El menú y el pie de página vienen del layout raíz (app/layout.tsx)
export default function TiendaLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
