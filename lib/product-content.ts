// Contenido de los productos digitales (solo servidor).
//
// El repositorio es público, así que el contenido de pago se guarda cifrado
// (AES-256-GCM) en content/productos/<slug>.md.enc. El texto en claro
// (content/productos/<slug>.md) está en .gitignore y se cifra con:
//   npx tsx scripts/encrypt-products.ts
// La clave se deriva de STRIPE_WEBHOOK_SECRET, que ya existe en Vercel.
// Si se rota ese secreto, hay que volver a cifrar (o definir PRODUCT_CONTENT_KEY).
import crypto from 'crypto';
import fs from 'fs';
import path from 'path';

const DIR = path.join(process.cwd(), 'content', 'productos');

function key(): Buffer {
  const secret = process.env.PRODUCT_CONTENT_KEY || process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret) throw new Error('Falta STRIPE_WEBHOOK_SECRET o PRODUCT_CONTENT_KEY');
  return crypto.createHash('sha256').update(`vnr-product-content:${secret}`).digest();
}

export function encryptContent(plain: string): string {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key(), iv);
  const data = Buffer.concat([cipher.update(plain, 'utf8'), cipher.final()]);
  return Buffer.concat([iv, cipher.getAuthTag(), data]).toString('base64');
}

export function decryptContent(encoded: string): string {
  const buf = Buffer.from(encoded.trim(), 'base64');
  const decipher = crypto.createDecipheriv('aes-256-gcm', key(), buf.subarray(0, 12));
  decipher.setAuthTag(buf.subarray(12, 28));
  return Buffer.concat([decipher.update(buf.subarray(28)), decipher.final()]).toString('utf8');
}

// Markdown del producto o null si no existe (o no se puede descifrar)
export function readProductContent(slug: string): string | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return decryptContent(fs.readFileSync(path.join(DIR, `${slug}.md.enc`), 'utf8'));
  } catch (e) {
    console.error('PRODUCT_CONTENT_ERROR:', slug, String(e));
    return null;
  }
}

export function hasProductContent(slug: string): boolean {
  return /^[a-z0-9-]+$/.test(slug) && fs.existsSync(path.join(DIR, `${slug}.md.enc`));
}
