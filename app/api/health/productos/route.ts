import { NextRequest, NextResponse } from 'next/server';
import { products } from '@/lib/products';
import { readProductContent } from '@/lib/product-content';

export const dynamic = 'force-dynamic';

// Comprueba que todos los productos digitales en venta tienen contenido y que
// el servidor lo descifra. Protegido con CRON_SECRET (Authorization: Bearer …).
export async function GET(request: NextRequest) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'No autorizado' }, { status: 401 });
  }
  const results = products.map((p) => {
    const md = readProductContent(p.slug);
    return { slug: p.slug, ok: Boolean(md && md.length > 1000), chars: md?.length ?? 0 };
  });
  const failing = results.filter((r) => !r.ok);
  return NextResponse.json({ ok: failing.length === 0, total: results.length, failing, results }, {
    status: failing.length ? 500 : 200,
  });
}
