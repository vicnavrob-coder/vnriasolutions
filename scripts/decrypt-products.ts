// Recupera el texto en claro de los productos a partir de los *.md.enc de git.
// Sirve de copia de seguridad: basta con el repo + STRIPE_WEBHOOK_SECRET (o
// PRODUCT_CONTENT_KEY) en .env.local. No sobrescribe un .md existente salvo con --force.
// Uso: npx tsx scripts/decrypt-products.ts [--force]
import fs from 'fs';
import path from 'path';

for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, '');
}

(async () => {
  const { decryptContent } = await import('../lib/product-content');
  const force = process.argv.includes('--force');
  const dir = path.join(process.cwd(), 'content', 'productos');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md.enc'));
  let written = 0;
  for (const f of files) {
    const plain = decryptContent(fs.readFileSync(path.join(dir, f), 'utf8').trim());
    const out = path.join(dir, f.replace(/\.enc$/, ''));
    if (fs.existsSync(out) && !force) {
      const same = fs.readFileSync(out, 'utf8') === plain;
      console.log(`${same ? 'igual' : 'DISTINTO (usa --force para sobrescribir)'}: ${path.basename(out)}`);
      continue;
    }
    fs.writeFileSync(out, plain);
    written++;
    console.log(`recuperado ${path.basename(out)}`);
  }
  console.log(`${files.length} cifrados, ${written} escritos`);
})();
