import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { createCJOrder } from '@/lib/cj-orders';
import { isSessionPaid } from '@/lib/stripe-session';



const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

// Crea el pedido en CJ para una sesión de Checkout ya pagada (productos físicos)
async function fulfillPhysicalOrder(session: Stripe.Checkout.Session) {
  const metadata = session.metadata ?? {};
  // API de Stripe 2025+ (dahlia): la dirección está en collected_information
  const shipping = session.collected_information?.shipping_details;
  if (!shipping?.address) {
    throw new Error(`Sesión sin dirección de envío`);
  }
  const email = session.customer_details?.email ?? session.customer_email ?? '';
  const phone = session.customer_details?.phone ?? '';
  const quantity = parseInt(metadata.quantity ?? '1', 10) || 1;
  const priority = (session.shipping_cost?.amount_total ?? 0) > 0;
  const paymentIntent = typeof session.payment_intent === 'string' ? session.payment_intent : session.payment_intent?.id;

  const order = await createCJOrder({
    orderNumber: paymentIntent ?? session.id,
    pid: metadata.cj_pid ?? '',
    sku: metadata.cj_sku ?? '',
    quantity,
    priority,
    name: shipping.name ?? session.customer_details?.name ?? '',
    email,
    phone,
    address: shipping.address,
  });

  // Registro del pedido en los logs de Vercel (buscar ORDER_RECORD)
  console.log(
    'ORDER_RECORD:',
    JSON.stringify({
      timestamp: new Date().toISOString(),
      reference: session.id.slice(-12),
      paymentIntent,
      productName: metadata.product_name ?? '',
      productSlug: metadata.product_slug ?? '',
      quantity,
      amountTotal: (session.amount_total ?? 0) / 100,
      currency: session.currency?.toUpperCase() ?? 'EUR',
      country: shipping.address.country,
      priority,
      ...order,
    })
  );
}

export async function POST(request: NextRequest) {
  if (!process.env.STRIPE_SECRET_KEY || !webhookSecret) {
    return NextResponse.json({ error: 'El pago no está disponible en este momento.' }, { status: 503 });
  }
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const body = await request.text();
  const sig = request.headers.get('stripe-signature');
  if (!sig) return NextResponse.json({ error: 'Falta la firma' }, { status: 400 });

  let event: Stripe.Event;
  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch {
    console.error('Webhook signature verification failed');
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  // CJ tramita pedidos reales. Acusar recibo de las pruebas sin enviarlas.
  if (!event.livemode) return NextResponse.json({ received: true });

  // completed: pagos inmediatos (tarjeta, PayPal...). async_payment_succeeded: pagos
  // diferidos que se confirman más tarde. En ambos casos solo si está pagado.
  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.livemode && isSessionPaid(session) && session.metadata?.product_type === 'physical') {
      try {
        await fulfillPhysicalOrder(session);
      } catch {
        // 500 → Stripe reintenta durante días. Solo se llega aquí si CJ no creó el pedido.
        console.error('CJ_ORDER_FAILED:', session.id.slice(-12), event.id);
        return NextResponse.json({ error: 'No se pudo crear el pedido en CJ' }, { status: 500 });
      }
    }
  }

  if (event.type === 'checkout.session.async_payment_failed') {
    const session = event.data.object as Stripe.Checkout.Session;
    console.warn('PAYMENT_FAILED:', session.id.slice(-12), session.metadata?.product_name);
  }

  return NextResponse.json({ received: true });
}
