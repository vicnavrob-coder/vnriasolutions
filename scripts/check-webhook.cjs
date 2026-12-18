// Ejecutar después de next build. Pruebas locales sin dirección ni acceso a CJ.
const assert = require('node:assert/strict');
const Stripe = require('stripe');
const secret = process.env.STRIPE_WEBHOOK_SECRET = 'whsec_local_fixture';
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY = 'sk_test_local_fixture');
delete process.env.CJ_ACCESS_TOKEN;
global.fetch = async () => { throw new Error('Red deshabilitada'); };
const { POST } = require('../.next/server/app/api/webhook/stripe/route.js').routeModule.userland;

async function check(type, livemode, payment_status, expected, valid = true) {
  const session = { id: 'cs_test_local_fixture', livemode, payment_status, metadata: { product_type: 'physical' } };
  const payload = JSON.stringify({ id: 'evt_fixture', type, livemode, data: { object: session } });
  const signature = stripe.webhooks.generateTestHeaderString({ payload, secret: valid ? secret : 'invalid' });
  const response = await POST(new Request('http://localhost/api/webhook/stripe', {
    method: 'POST', body: payload, headers: { 'stripe-signature': signature },
  }));
  assert.equal(response.status, expected, type);
}

(async () => {
  for (const type of ['checkout.session.completed', 'checkout.session.async_payment_succeeded']) {
    await check(type, false, 'paid', 200);
    await check(type, false, 'no_payment_required', 200);
    await check(type, true, 'unpaid', 200);
    // Control positivo simulado. Sin dirección debe fallar antes de llamar a CJ.
    await check(type, true, 'paid', 500);
  }
  await check('checkout.session.completed', false, 'paid', 400, false);
  console.log('9 comprobaciones del webhook superadas, incluidos los errores previstos.');
})();
