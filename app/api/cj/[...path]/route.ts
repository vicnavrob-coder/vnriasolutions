import { NextResponse } from 'next/server';

export function GET() {
  return NextResponse.json({ error: 'Catálogo retirado' }, { status: 410 });
}

export const POST = GET;
