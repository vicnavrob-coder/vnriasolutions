import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!);

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

interface ShippingAddress {
  name?: string | null;
  address?: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    state?: string | null;
    postal_code?: string | null;
    country?: string | null;
  } | null;
}

// CJ Dropshipping API
async function createCJOrder(orderData: {
  shippingAddress: ShippingAddress;
  productSku: string;
  quantity: number;
  customerEmail: string;
  orderId: string;
}) {
  const CJ_ACCESS_TOKEN = process.env.CJ_ACCESS_TOKEN;

  if (!CJ_ACCESS_TOKEN) {
    throw new Error('CJ_ACCESS_TOKEN not configured');
  }

  const address = orderData.shippingAddress.address!;

  // Create order in CJ Dropshipping
  const response = await fetch('https://developers.cjdropshipping.com/api2.0/v1/shopping/order/createOrder', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'CJ-Access-Token': CJ_ACCESS_TOKEN,
    },
    body: JSON.stringify({
      orderNumber: orderData.orderId,
      shippingZip: address.postal_code,
      shippingCountryCode: address.country,
      shippingCountry: address.country,
      shippingProvince: address.state || '',
      shippingCity: address.city,
      shippingAddress: `${address.line1}${address.line2 ? ', ' + address.line2 : ''}`,
      shippingCustomerName: orderData.shippingAddress.name,
      shippingPhone: '', // CJ may require phone, we'll handle this
      remark: `Order from VNR IA Solutions - ${orderData.customerEmail}`,
      products: [
        {
          vid: orderData.productSku,
          quantity: orderData.quantity,
        },
      ],
    }),
  });

  const result = await response.json();

  if (!result.result) {
    console.error('CJ Order creation failed:', result);
    throw new Error(result.message || 'Failed to create CJ order');
  }

  return result;
}

export async function POST(request: NextRequest) {
  const body = await request.text();
  const sig = request.headers.get('stripe-signature')!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(body, sig, webhookSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return NextResponse.json({ error: 'Webhook error' }, { status: 400 });
  }

  // Handle the checkout.session.completed event
  if (event.type === 'checkout.session.completed') {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const session = event.data.object as any;

    // Only process if payment is successful and has shipping
    if (session.payment_status === 'paid' && session.shipping_details) {
      try {
        const metadata = session.metadata || {};

        // Create order in CJ Dropshipping
        const cjOrder = await createCJOrder({
          shippingAddress: session.shipping_details as ShippingAddress,
          productSku: metadata.cj_sku || '',
          quantity: 1, // We only support 1 item per order for now
          customerEmail: session.customer_email || '',
          orderId: session.id,
        });

        console.log('CJ Order created:', cjOrder);

        // TODO: Save order to database
        // TODO: Send confirmation email to customer

      } catch (error) {
        console.error('Error processing order:', error);
        // Don't return error - Stripe would retry
        // Log and handle manually
      }
    }
  }

  return NextResponse.json({ received: true });
}
