import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getPhysicalProductBySlug } from '@/lib/cj-products';

// Stripe Checkout API for physical products

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const { productSlug, quantity = 1 } = await request.json();

    const product = getPhysicalProductBySlug(productSlug);
    if (!product) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    // Create Stripe Checkout Session with shipping
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: [
        {
          price_data: {
            currency: 'eur',
            product_data: {
              name: product.name,
              description: product.shortDescription,
              images: product.images.slice(0, 1),
              metadata: {
                cj_sku: product.cjSku,
                cj_pid: product.cjPid || '',
                product_slug: product.slug,
              },
            },
            unit_amount: Math.round(product.price * 100), // Stripe uses cents
          },
          quantity: quantity,
        },
      ],
      // Collect shipping address
      shipping_address_collection: {
        allowed_countries: [
          'ES', 'FR', 'DE', 'IT', 'PT', 'NL', 'BE', 'AT', 'CH', 'GB',
          'IE', 'PL', 'CZ', 'SE', 'DK', 'FI', 'NO', 'GR', 'HU', 'RO'
        ],
      },
      // Shipping options
      shipping_options: [
        {
          shipping_rate_data: {
            type: 'fixed_amount',
            fixed_amount: {
              amount: 0,
              currency: 'eur',
            },
            display_name: 'Envio estandar',
            delivery_estimate: {
              minimum: { unit: 'business_day', value: 7 },
              maximum: { unit: 'business_day', value: 15 },
            },
          },
        },
      ],
      // Store product info for webhook
      metadata: {
        product_slug: product.slug,
        product_name: product.name,
        cj_sku: product.cjSku,
        cj_pid: product.cjPid || '',
        cost_price: product.costPrice.toString(),
      },
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel`,
    });

    return NextResponse.json({ sessionId: session.id, url: session.url });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Error al crear la sesion de pago' },
      { status: 500 }
    );
  }
}
