// Avisa a Bing, Yandex, Seznam, Naver… (protocolo IndexNow) de las URLs del sitemap.
// Uso: node scripts/indexnow.mjs            → todas las URLs del sitemap
//      node scripts/indexnow.mjs /blog/x    → solo esas rutas
// La clave está publicada en https://vnriasolutions.com/809e4c1c162defe25c58af6416d695fa.txt
const HOST = 'vnriasolutions.com';
const KEY = '809e4c1c162defe25c58af6416d695fa';

const args = process.argv.slice(2);
let urls;
if (args.length) {
  urls = args.map((p) => (p.startsWith('http') ? p : `https://${HOST}${p.startsWith('/') ? '' : '/'}${p}`));
} else {
  const xml = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
  urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList: urls }),
});
console.log(`IndexNow: ${urls.length} URLs enviadas → HTTP ${res.status} ${res.statusText}`);
if (res.status >= 400) console.log(await res.text());
