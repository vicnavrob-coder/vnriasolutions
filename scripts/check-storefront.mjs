// Ejecutar con el servidor de Next activo. Solo lee páginas públicas en local.
import assert from 'node:assert/strict';

const base = new URL('http://127.0.0.1:3187');
base.port = process.env.PORT || base.port;
async function read(path) {
  const url = new URL(path, base);
  assert.equal(url.origin, base.origin);
  const res = await fetch(url, { redirect: 'manual' });
  assert.equal(res.status, 200, path);
  return res.text();
}

const sitemap = await read('/sitemap.xml');
const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => new URL(m[1]).pathname);
assert.equal(paths.length, new Set(paths).size);
for (const path of ['/', '/kit-gratis', '/generador', '/software', '/software/publicador-rrss', '/software/analizador-web-seo', '/tienda', '/blog']) assert(paths.includes(path), path);
assert(!sitemap.includes('/tienda/accesorios'));
for (const path of ['/tienda/accesorios', '/tienda/accesorios/antiguo']) {
  const res = await fetch(new URL(path, base), { redirect: 'manual' });
  assert.equal(res.status, 308);
  assert.equal(new URL(res.headers.get('location'), base).pathname, '/tienda');
}
for (const path of ['search', 'trending', 'update-products']) {
  const res = await fetch(new URL('/api/cj/' + path, base));
  assert.equal(res.status, 410);
}
const titles = new Set();
const descriptions = new Set();
for (const path of paths) {
  const html = await read(path);
  assert(!html.includes('/tienda/accesorios'), path);
  if (['/', '/software', '/tienda'].includes(path)) assert(html.includes('href="/software/publicador-rrss"'), path);
  if (['/', '/software', '/tienda'].includes(path)) assert(html.includes('href="/software/analizador-web-seo"'), path);
  if (path.startsWith('/software/')) {
    assert(html.includes('En desarrollo') && html.includes('mailto:'));
    assert(!html.includes('/api/checkout'));
  }
  if (path === '/software') assert(html.includes('href="/generador"'));
  assert.equal((html.match(/<h1[ >]/g) || []).length, 1, path);
  for (const [pattern, seen] of [
    [/<title>([^<]+)<\/title>/g, titles],
    [/name="description" content="([^"]+)"/g, descriptions],
  ]) {
    const values = [...html.matchAll(pattern)].map(m => m[1].trim());
    assert.equal(values.length, 1, path);
    assert(values[0] && !seen.has(values[0]), path + ' → ' + values[0]);
    seen.add(values[0]);
  }
  const canonical = [...html.matchAll(/rel="canonical" href="([^"]+)"/g)];
  assert.equal(canonical.length, 1, path);
  assert.equal(new URL(canonical[0][1]).href, new URL(path, 'https://vnriasolutions.com').href);
  assert(!html.includes('content="noindex'), path);
  for (const [, href] of html.matchAll(/href="(\/(?:blog|tienda)\/[^"?#]+)"/g)) {
    assert(paths.includes(href), path + ' → ' + href);
  }
  if (path === '/generador') assert(html.includes('Copiar prompt'));
  if (path === '/') {
    assert(html.includes('href="/generador"'));
    for (const id of ['demo', 'proyecto', 'servicios']) assert(html.includes('id="' + id + '"'), id);
    for (const option of ['Correos', 'Informes', 'Citas']) assert(html.includes(option));
    for (let i = 0; i < 3; i++) {
      const image = await fetch(new URL('/studio/forma-' + i + '.webp', base));
      assert.equal(image.status, 200);
      assert.equal(image.headers.get('content-type'), 'image/webp');
    }
  }
}
console.log('Páginas comprobadas', paths.length);
