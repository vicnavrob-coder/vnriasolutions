// Cifra content/productos/*.md → *.md.enc (lo único que se sube a git).
// Uso: npx tsx scripts/encrypt-products.ts   (lee la clave de .env.local)
import fs from 'fs';
import path from 'path';

for (const line of fs.readFileSync('.env.local', 'utf8').split(/\r?\n/)) {
  const m = line.match(/^([A-Z_]+)=(.*)$/);
  if (m && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^"|"$/g, '');
}

(async () => {
  const { encryptContent, decryptContent } = await import('../lib/product-content');
  const dir = path.join(process.cwd(), 'content', 'productos');
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md'));
  for (const f of files) {
    const plain = fs.readFileSync(path.join(dir, f), 'utf8');
    const enc = encryptContent(plain);
    if (decryptContent(enc) !== plain) throw new Error(`Verificación fallida: ${f}`);
    fs.writeFileSync(path.join(dir, `${f}.enc`), enc + '\n');
    console.log(`cifrado ${f} (${plain.length} caracteres)`);
  }
  console.log(`${files.length} productos cifrados`);
})();
