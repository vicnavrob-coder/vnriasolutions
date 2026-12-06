import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getPhysicalProductBySlug } from '@/lib/cj-products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const product = getPhysicalProductBySlug(body.productSlug);

    if (!product) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    // Stripe Checkout - simple y directo
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: product.name,
            images: [product.images[0]],
          },
          unit_amount: Math.round(product.price * 100),
        },
        quantity: body.quantity || 1,
      }],
      // Desactivar Managed Payments para usar shipping_address_collection
      managed_payments: { enabled: false },
      shipping_address_collection: {
        allowed_countries: ['ES', 'FR', 'DE', 'IT', 'PT', 'GB', 'NL', 'BE'],
      },
      phone_number_collection: { enabled: true },
      metadata: {
        product_slug: product.slug,
        cj_sku: product.cjSku,
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/tienda/accesorios`,
    } as Parameters<typeof stripe.checkout.sessions.create>[0]);

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
