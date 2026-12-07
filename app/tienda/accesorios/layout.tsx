import { Metadata } from 'next';

export const metadata: Metadata = {
  title: {
    default: 'Accesorios tech con envío a Europa',
    template: '%s | VNR IA Solutions',
  },
  description:
    'Auriculares, smartwatches, cargadores, cámaras y gadgets seleccionados. Pago seguro con Stripe y envío incluido a Europa.',
  alternates: { canonical: '/tienda/accesorios' },
};

export default function AccesoriosLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
