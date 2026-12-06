import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getPhysicalProductBySlug } from '@/lib/cj-products';
import { getProductBySlug } from '@/lib/products';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { productSlug, productType, quantity = 1 } = body;

    // Intentar encontrar el producto
    const physicalProduct = getPhysicalProductBySlug(productSlug);
    const digitalProduct = getProductBySlug(productSlug);

    // Determinar tipo de producto
    const isPhysical = productType === 'physical' || (physicalProduct && !digitalProduct);
    const isDigital = productType === 'digital' || (digitalProduct && !physicalProduct);

    if (!physicalProduct && !digitalProduct) {
      return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
    }

    // Configuración base del checkout
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const checkoutConfig: any = {
      mode: 'payment',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/checkout/cancel`,
    };

    if (isPhysical && physicalProduct) {
      // Producto físico (CJ Dropshipping)
      checkoutConfig.line_items = [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: physicalProduct.name,
            images: physicalProduct.images.slice(0, 1),
            description: physicalProduct.description?.slice(0, 200),
          },
          unit_amount: Math.round(physicalProduct.price * 100),
        },
        quantity,
      }];
      checkoutConfig.shipping_address_collection = {
        allowed_countries: ['ES', 'FR', 'DE', 'IT', 'PT', 'GB', 'NL', 'BE', 'CH', 'AT'],
      };
      checkoutConfig.phone_number_collection = { enabled: true };
      checkoutConfig.metadata = {
        product_type: 'physical',
        product_slug: physicalProduct.slug,
        cj_sku: physicalProduct.cjSku,
      };

    } else if (isDigital && digitalProduct) {
      // Producto digital (prompts, cursos, ebooks)
      checkoutConfig.line_items = [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: digitalProduct.name,
            description: digitalProduct.shortDescription || digitalProduct.description?.slice(0, 200),
          },
          unit_amount: Math.round(digitalProduct.price * 100),
        },
        quantity: 1, // Productos digitales siempre cantidad 1
      }];
      checkoutConfig.metadata = {
        product_type: 'digital',
        product_slug: digitalProduct.slug,
        product_id: digitalProduct.id,
        product_category: digitalProduct.category,
        customer_email: body.email || '',
      };
      // Para productos digitales, pedir email
      checkoutConfig.customer_email = body.email || undefined;

    } else {
      return NextResponse.json({ error: 'Tipo de producto no válido' }, { status: 400 });
    }

    const session = await stripe.checkout.sessions.create(checkoutConfig);

    return NextResponse.json({
      url: session.url,
      sessionId: session.id
    });

  } catch (error) {
    console.error('Checkout error:', error);
    const message = error instanceof Error ? error.message : 'Error desconocido';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
