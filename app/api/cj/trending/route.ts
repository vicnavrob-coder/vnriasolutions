import { NextResponse } from 'next/server';
import { fetchAndTransformTrendingProducts } from '@/lib/cj-api';

// Cache de productos para evitar llamadas excesivas a CJ API
let cachedProducts: any = null;
let cacheTimestamp: number = 0;
const CACHE_DURATION = 1000 * 60 * 30; // 30 minutos (reducido para refrescar más)
const CACHE_VERSION = 2; // Incrementar para invalidar cache antiguo

export async function GET() {
  try {
    const now = Date.now();

    // Si el cache es válido, devolver productos cacheados
    if (cachedProducts && (now - cacheTimestamp) < CACHE_DURATION) {
      return NextResponse.json({
        success: true,
        products: cachedProducts,
        cached: true,
        cacheAge: Math.round((now - cacheTimestamp) / 1000),
      });
    }

    // Fetch nuevos productos de CJ
    const products = await fetchAndTransformTrendingProducts(20);

    // Actualizar cache
    cachedProducts = products;
    cacheTimestamp = now;

    return NextResponse.json({
      success: true,
      products,
      cached: false,
      count: products.length,
    });
  } catch (error) {
    console.error('Error fetching trending products:', error);

    // Si hay error pero tenemos cache antiguo, devolverlo
    if (cachedProducts) {
      return NextResponse.json({
        success: true,
        products: cachedProducts,
        cached: true,
        stale: true,
        error: 'Using stale cache due to API error',
      });
    }

    return NextResponse.json(
      { success: false, error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}
