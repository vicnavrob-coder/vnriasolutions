'use client';

interface BuyButtonProps {
  productName: string;
  productPrice: number;
  productSlug: string;
}

export default function BuyButton({ productName, productPrice, productSlug }: BuyButtonProps) {
  const handleBuy = () => {
    // Create email with order details
    const subject = `Pedido: ${productName}`;
    const body = `Hola,

Quiero realizar un pedido del siguiente producto:

Producto: ${productName}
Precio: ${productPrice.toFixed(2)}€
Link: https://vnriasolutions.vercel.app/tienda/accesorios/${productSlug}

Por favor, enviadme los detalles para completar la compra (forma de pago y direccion de envio).

Gracias`;

    const mailtoUrl = `mailto:VNR.IAsolutions@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoUrl;
  };

  return (
    <button
      className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-500 hover:to-violet-500 text-white px-8 py-4 rounded-xl font-bold text-lg transition flex items-center justify-center gap-2"
      onClick={handleBuy}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
      Comprar Ahora
    </button>
  );
}
