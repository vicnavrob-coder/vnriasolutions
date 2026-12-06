import { NextRequest, NextResponse } from 'next/server';
import { fetchAndTransformTrendingProducts } from '@/lib/cj-api';
import { PhysicalProduct } from '@/types/physical-product';
import * as fs from 'fs';
import * as path from 'path';

// Este endpoint actualiza los productos desde CJ Dropshipping
// Diseñado para ser llamado por un cron job semanal

// Verificación de autorización simple
const CRON_SECRET = process.env.CRON_SECRET || 'vnr-cj-update-2026';

export async function GET(request: NextRequest) {
  // Verificar autorización
  const authHeader = request.headers.get('authorization');
  const { searchParams } = new URL(request.url);
  const secretParam = searchParams.get('secret');

  const isAuthorized =
    authHeader === `Bearer ${CRON_SECRET}` ||
    secretParam === CRON_SECRET ||
    request.headers.get('x-vercel-cron') === '1'; // Vercel cron jobs

  if (!isAuthorized) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    // Obtener productos trending de CJ (20 productos)
    console.log('Fetching trending products from CJ Dropshipping...');
    const trendingProducts = await fetchAndTransformTrendingProducts(20);

    console.log(`Fetched ${trendingProducts.length} products from CJ`);

    // Generar el contenido del archivo TypeScript
    const fileContent = generateProductsFile(trendingProducts);

    // En producción (Vercel), no podemos escribir archivos directamente
    // Así que devolvemos el contenido para que se pueda usar manualmente o via CI/CD
    const isProduction = process.env.VERCEL === '1' || process.env.NODE_ENV === 'production';

    if (!isProduction) {
      // En desarrollo, escribir directamente el archivo
      const productsFilePath = path.join(process.cwd(), 'lib', 'cj-products-generated.ts');
      fs.writeFileSync(productsFilePath, fileContent, 'utf-8');
      console.log(`Products file written to ${productsFilePath}`);
    }

    return NextResponse.json({
      success: true,
      message: `Successfully fetched ${trendingProducts.length} trending products`,
      productsCount: trendingProducts.length,
      products: trendingProducts,
      generatedFileContent: fileContent,
      timestamp: new Date().toISOString(),
    });
  } catch (error) {
    console.error('Error updating products:', error);
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 }
    );
  }
}

function generateProductsFile(products: PhysicalProduct[]): string {
  const productsJson = JSON.stringify(products, null, 2)
    // Convertir comillas escapadas en el JSON a formato TypeScript
    .replace(/"([^"]+)":/g, '$1:')
    .replace(/"/g, "'");

  return `/**
 * Auto-generated file - DO NOT EDIT MANUALLY
 * Generated: ${new Date().toISOString()}
 * Source: CJ Dropshipping API - Trending Products
 *
 * Este archivo se regenera automáticamente cada semana
 * con los 20 productos más vendidos de CJ Dropshipping.
 */

import { PhysicalProduct } from '@/types/physical-product';

export const cjTrendingProducts: PhysicalProduct[] = ${productsJson};

// Funciones auxiliares
export const getTrendingProductBySlug = (slug: string): PhysicalProduct | undefined => {
  return cjTrendingProducts.find(product => product.slug === slug);
};

export const getTrendingProductById = (id: string): PhysicalProduct | undefined => {
  return cjTrendingProducts.find(product => product.id === id);
};

export const getTrendingProductsByCategory = (category: string): PhysicalProduct[] => {
  return cjTrendingProducts.filter(product => product.category === category);
};
`;
}

// También soportamos POST para mayor flexibilidad
export async function POST(request: NextRequest) {
  return GET(request);
}
