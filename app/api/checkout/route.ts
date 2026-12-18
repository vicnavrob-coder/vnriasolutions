import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { getProductBySlug } from '@/lib/products';
import { readProductContent } from '@/lib/product-content';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null);
  if (body?.productType === 'physical' || body?.dynamicProduct != null) {
    return NextResponse.json({ error: 'Este artículo ya no está a la venta.' }, { status: 410 });
  }
  if (typeof body?.productSlug !== 'string' || (body.productType && body.productType !== 'digital')) {
    return NextResponse.json({ error: 'Producto no válido' }, { status: 400 });
  }
  const digitalProduct = getProductBySlug(body.productSlug);
  if (!digitalProduct) {
    return NextResponse.json({ error: 'Producto no encontrado' }, { status: 404 });
  }
  if (!process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: 'El pago no está disponible en este momento.' }, { status: 503 });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://vnriasolutions.com';
  try {
    // Nunca se cobra un producto digital cuyo contenido no existe
    if (!readProductContent(digitalProduct.slug)) {
      console.error('DIGITAL_CONTENT_MISSING:', digitalProduct.slug);
      return NextResponse.json({ error: 'Este producto no está disponible ahora mismo.' }, { status: 409 });
    }
    // Entrega inmediata: el consumidor debe aceptarla antes de pagar
    // (sin ella conservaría el desistimiento de 14 días tras recibir el contenido)
    if (body.acceptImmediateDelivery !== true) {
      return NextResponse.json(
        { error: 'Marca la casilla de entrega inmediata para continuar.' },
        { status: 400 }
      );
    }
    // ========== PRODUCTO DIGITAL ==========
    // No requiere envío, pero sí email y datos de facturación

    const session = await stripe.checkout.sessions.create({
      mode: 'payment',
      // Códigos de descuento creados en Stripe (campañas, lanzamientos)
      allow_promotion_codes: true,
      locale: 'es',
      payment_method_types: ['card'],

      // URLs de redirección
      success_url: `${baseUrl}/descarga?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${baseUrl}/checkout/cancel`,

      // Productos
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: digitalProduct.name,
            description: digitalProduct.shortDescription || digitalProduct.description?.slice(0, 500),
          },
          unit_amount: Math.round(digitalProduct.price * 100),
        },
        quantity: 1, // Productos digitales siempre cantidad 1
      }],

      // ===== DIRECCIÓN DE FACTURACIÓN - OBLIGATORIA =====
      // Necesaria para facturación y cumplimiento fiscal (IVA)
      billing_address_collection: 'required',

      // ===== CREAR CLIENTE EN STRIPE =====
      customer_creation: 'always',

      // ===== TEXTOS PERSONALIZADOS =====
      custom_text: {
        submit: {
          message: 'Has aceptado recibir el producto al instante y renunciar al desistimiento de 14 días. Condiciones: vnriasolutions.com/legal/condiciones',
        },
        after_submit: {
          message: 'Al terminar el pago verás tu producto al instante, con un enlace permanente para volver a él y opción de guardarlo en PDF.',
        },
      },

      // ===== METADATOS PARA WEBHOOK =====
      metadata: {
        product_type: 'digital',
        product_slug: digitalProduct.slug,
        product_name: digitalProduct.name,
        product_id: digitalProduct.id,
        product_category: digitalProduct.category || '',
        delivery_method: 'web',
        immediate_delivery_consent: new Date().toISOString(),
      },

      // ===== EXPIRACIÓN =====
      expires_at: Math.floor(Date.now() / 1000) + (60 * 30), // 30 minutos
    });

    return NextResponse.json({
      url: session.url,
      sessionId: session.id,
      amount: session.amount_total,
      currency: session.currency
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json({ error: 'No se pudo iniciar el pago. Inténtalo de nuevo.' }, { status: 500 });
  }
}
