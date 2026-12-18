// Pruebas sin red. Ejecutar desde la raíz con node scripts/check-digital.cjs.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const { NextRequest } = require('next/server');
const { randomBytes } = require('node:crypto');
const env = {
  STRIPE_SECRET_KEY: 'sk_test_fixture',
  PRODUCT_CONTENT_KEY: randomBytes(32).toString('hex'),
  NEXTAUTH_SECRET: randomBytes(32).toString('hex'),
  NEXT_PUBLIC_APP_URL: 'http://localhost',
};
const fixtures = new Map();
let session, checkout, contacts = 0;
class FakeStripe {
  checkout = { sessions: {
    create: async data => {
      checkout = data;
      session = { id: 'cs_test_012345678901', metadata: data.metadata, payment_status: 'unpaid',
        amount_total: data.line_items[0].price_data.unit_amount, currency: 'eur', url: 'http://localhost/pay' };
      return session;
    },
    retrieve: async id => id === session.id ? session : null,
  }};
}
const modules = {
  react: require('react'), 'react/jsx-runtime': require('react/jsx-runtime'), 'next/script': {},
  './CommerceEvent': () => null, stripe: FakeStripe, crypto: require('node:crypto'), path, 'next/server': require('next/server'),
  fs: { readFileSync: file => fixtures.get(path.basename(file)) },
};
function load(name) {
  if (Object.hasOwn(modules, name)) return modules[name];
  assert(name.startsWith('@/'));
  const source = fs.readFileSync(name.slice(2) + (name.startsWith('@/components/') ? '.tsx' : '.ts'), 'utf8');
  const { outputText } = ts.transpileModule(source, { compilerOptions: {
    jsx: ts.JsxEmit.ReactJSX, target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.CommonJS, esModuleInterop: true,
  }});
  const exports = modules[name] = {};
  new Function('require', 'exports', 'process', outputText)(load, exports, { env, cwd: process.cwd });
  return exports;
}
const { products } = load('@/lib/products');
const { encryptContent } = load('@/lib/product-content');
const contact = load('@/lib/contacts');
contact.upsertContact = async () => { contacts++; return { created: true }; };
const buy = load('@/app/api/checkout/route').POST;
const download = load('@/app/api/descarga/route').GET;
const subscribe = load('@/app/api/suscribir/route').POST;
const post = body => new NextRequest('http://localhost/', { method: 'POST', body: JSON.stringify(body) });
const get = () => download(new NextRequest('http://localhost/api/descarga?session_id=' + session.id));
(async () => {
  for (const item of [
    { productSlug: 'fixed', productType: 'physical' },
    { productSlug: products[0].slug, productType: 'physical' },
    { productSlug: products[0].slug, productType: 'digital', dynamicProduct: {price: 1} },
  ]) {
    checkout = null;
    assert.equal((await buy(post(item))).status, 410);
    assert.equal(checkout, null);
  }
  console.log('Compras físicas bloqueadas antes de Stripe');
  for (const slug of [...products.map(p => p.slug), 'kit-gratis']) {
    const file = slug + '.md.enc';
    assert(fs.statSync('content/productos/' + file).size > 28, file);
    fixtures.set(file, encryptContent('Prueba ' + slug));
  }
  for (const p of products) {
    const body = { productSlug: p.slug, productType: 'digital', quantity: 3, price: 0 };
    checkout = null;
    assert.equal((await buy(post(body))).status, 400);
    assert.equal(checkout, null);
    const res = await buy(post({ ...body, acceptImmediateDelivery: true }));
    assert.equal(res.status, 200);
    assert.equal((await res.json()).amount, Math.round(p.price * 100));
    assert.equal(checkout.line_items[0].quantity, 1);
    assert.equal(checkout.success_url, env.NEXT_PUBLIC_APP_URL + '/descarga?session_id={CHECKOUT_SESSION_ID}');
    assert.equal((await get()).status, 403);
    session.payment_status = 'paid';
    const file = await get();
    assert.equal(file.headers.get('cache-control'), 'private, no-store');
    assert.equal(await file.text(), 'Prueba ' + p.slug);
  }
  const email = 'prueba@example.invalid';
  assert.equal((await subscribe(post({ email }))).status, 400);
  assert.equal(contacts, 0);
  const result = await subscribe(post({ email, consent: true }));
  assert.equal(result.status, 200);
  const cookie = result.cookies.get(contact.KIT_COOKIE);
  assert(cookie.httpOnly);
  assert.equal(contact.emailFromKitCookie(cookie.value), email);
  assert.equal(contact.emailFromKitCookie(cookie.value + 'x'), null);
  assert.equal(contacts, 1);
  console.log(products.length, 'productos y kit comprobados con datos ficticios');
})();

// Simulación local de la etiqueta de Analytics sin cargar scripts externos.
const { trackCommerce } = load('@/components/GoogleAnalytics');
const receipt = load('@/components/ConfirmedPurchase').default;
const events = [];
let consent = 'denied';
global.window = { localStorage: { getItem: () => consent }, gtag: (...args) => events.push(args) };
global.location = new URL('http://localhost/descarga?session_id=privado');
const sale = { id: 'cs_test_fixture', livemode: false, payment_status: 'paid', amount_total: 1900, currency: 'eur' };
assert.equal(receipt({ session: sale }), null);
assert.equal(receipt({ session: { ...sale, livemode: true, payment_status: 'unpaid' } }), null);
const { transaction, value, currency } = receipt({ session: { ...sale, livemode: true } }).props;
assert.match(transaction, /^[a-f0-9]{64}$/);
assert.equal(value, 19);
const send = () => trackCommerce('purchase', 'fixture', value, currency, transaction);
assert.equal(send(), false);
assert.equal(events.length, 0);
consent = 'granted';
assert.equal(send(), true);
assert.equal(events.length, 1);
assert.equal(events[0][2].page_location, 'http://localhost/descarga');
assert.equal(events[0][2].transaction_id, transaction);
console.log('Analítica simulada comprobada');
