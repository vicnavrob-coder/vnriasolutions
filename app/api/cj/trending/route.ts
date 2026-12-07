import { NextResponse } from 'next/server';
import { fetchAndTransformTrendingProducts } from '@/lib/cj-api';

// Vercel Serverless Functions no mantienen estado entre invocaciones
// Usamos export const dynamic = 'force-dynamic' para evitar cache de Next.js
export const dynamic = 'force-dynamic';
export const revalidate = 0;

export async function GET() {
  try {
    // Siempre fetch fresco - el cache lo maneja Vercel a nivel de CDN
    const products = await fetchAndTransformTrendingProducts(20);

    // Headers para controlar cache del browser/CDN
    const response = NextResponse.json({
      success: true,
      products,
      cached: false,
      count: products.length,
      timestamp: Date.now(),
    });

    // Cache por 15 minutos en CDN, stale-while-revalidate por 1 hora
    response.headers.set('Cache-Control', 's-maxage=900, stale-while-revalidate=3600');

    return response;
  } catch (error) {
    console.error('Error fetching trending products:', error);

    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error',
        products: [],
      },
      { status: 500 }
    );
  }
}
