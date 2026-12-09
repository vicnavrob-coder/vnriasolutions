import { NextRequest, NextResponse } from 'next/server';
import { readProductContent } from '@/lib/product-content';
import { getCheckoutSession, isSessionPaid } from '@/lib/stripe-session';

export const dynamic = 'force-dynamic';

// Descarga del producto digital como archivo .md, solo si la sesión está pagada
export async function GET(request: NextRequest) {
  const session = await getCheckoutSession(request.nextUrl.searchParams.get('session_id'));
  if (!session || session.metadata?.product_type !== 'digital' || !isSessionPaid(session)) {
    return NextResponse.json({ error: 'Compra no encontrada o pendiente de pago' }, { status: 403 });
  }
  const slug = session.metadata.product_slug ?? '';
  const markdown = readProductContent(slug);
  if (!markdown) return NextResponse.json({ error: 'Contenido no disponible' }, { status: 404 });

  return new NextResponse(markdown, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Content-Disposition': `attachment; filename="${slug}.md"`,
      'Cache-Control': 'private, no-store',
    },
  });
}
