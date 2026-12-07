import { NextRequest, NextResponse } from 'next/server';
import { PhysicalProduct } from '@/types/physical-product';

// Tipos de CJ API
interface CJProduct {
  pid: string;
  productNameEn: string;
  productSku: string;
  productImage: string;
  productWeight: number;
  categoryName: string;
  productImageSet?: string[];
  sellPrice?: number | string;
  sourcePrice?: number | string;
  listingCount?: number;
}

interface CJSearchResponse {
  code: number;
  result: boolean;
  message: string;
  data: {
    total: number;
    pageNum: number;
    pageSize: number;
    list: CJProduct[];
  };
}

// Helper para parsear precios de CJ (pueden ser "0.66 -- 0.71" o número)
function parseCJPrice(price: number | string | undefined): number {
  if (!price) return 0;
  if (typeof price === 'number') return price;
  const parts = price.split('--').map(p => parseFloat(p.trim()));
  return Math.max(...parts.filter(p => !isNaN(p))) || 0;
}

// Calcular precio de venta con margen
function calculateSellingPrice(costPrice: number): number {
  const margin = 2.5 + (Math.random() * 0.5); // 2.5x - 3x
  let price = costPrice * margin;
  price = Math.ceil(price) - 0.01; // Redondear a .99
  if (price < 14.99) price = 14.99;
  if (price > 199.99) price = 199.99;
  return Math.round(price * 100) / 100;
}

// Slugify para URLs
function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 50);
}

// Mapeo de categorías
function mapCategory(categoryName: string): string {
  const cat = categoryName.toLowerCase();
  if (cat.includes('earphone') || cat.includes('headphone') || cat.includes('speaker') || cat.includes('audio')) return 'audio';
  if (cat.includes('camera') || cat.includes('webcam') || cat.includes('video')) return 'video';
  if (cat.includes('keyboard') || cat.includes('mouse') || cat.includes('desk') || cat.includes('office')) return 'escritorio';
  if (cat.includes('charger') || cat.includes('power') || cat.includes('cable') || cat.includes('battery')) return 'carga';
  if (cat.includes('watch') || cat.includes('wearable')) return 'wearables';
  if (cat.includes('storage') || cat.includes('bag') || cat.includes('case')) return 'almacenamiento';
  return 'accesorios';
}

// Transformar producto CJ a nuestro formato
function transformProduct(cjProduct: CJProduct): PhysicalProduct {
  const costPrice = parseCJPrice(cjProduct.sellPrice) || parseCJPrice(cjProduct.sourcePrice) || 10;
  const sellingPrice = calculateSellingPrice(costPrice);
  const category = mapCategory(cjProduct.categoryName);
  const slug = slugify(cjProduct.productNameEn);

  const images: string[] = [];
  if (cjProduct.productImage) images.push(cjProduct.productImage);
  if (cjProduct.productImageSet) images.push(...cjProduct.productImageSet.slice(0, 3));

  // Rating pseudo-aleatorio basado en pid
  const ratingBase = parseInt(cjProduct.pid.slice(-2), 16) % 10;
  const rating = 4.3 + (ratingBase / 20);
  const reviewCount = 50 + (parseInt(cjProduct.pid.slice(-3), 16) % 150);

  return {
    id: `cj-search-${cjProduct.pid}`,
    slug: `${slug}-${cjProduct.pid.slice(-6)}`,
    name: cjProduct.productNameEn,
    nameEn: cjProduct.productNameEn,
    description: `${cjProduct.productNameEn}. Producto de alta calidad seleccionado de nuestro catálogo. Envío a Europa incluido.`,
    shortDescription: cjProduct.productNameEn.substring(0, 100),
    price: sellingPrice,
    costPrice,
    currency: 'EUR',
    cjSku: cjProduct.productSku,
    cjPid: cjProduct.pid,
    images: images.length > 0 ? images : ['https://placehold.co/400x400/EEE/31343C?text=Producto'],
    category: category as any,
    features: [
      'Envío a Europa incluido',
      'Garantía de calidad',
      'Pago seguro con Stripe',
    ],
    specs: [
      { label: 'SKU', value: cjProduct.productSku },
      { label: 'Peso', value: `${cjProduct.productWeight || 'N/A'}g` },
    ],
    weight: cjProduct.productWeight || 200,
    shippingDays: '7-15 días',
    stock: 'in_stock',
    rating: Math.round(rating * 10) / 10,
    reviewCount,
  };
}

// Mapeo de términos en español a inglés para búsqueda
const SEARCH_TRANSLATIONS: Record<string, string[]> = {
  'auriculares': ['earbuds', 'headphone', 'earphone', 'TWS'],
  'auricular': ['earbuds', 'headphone', 'earphone'],
  'cascos': ['headphone', 'headset'],
  'raton': ['mouse'],
  'ratón': ['mouse'],
  'teclado': ['keyboard'],
  'altavoz': ['speaker', 'bluetooth speaker'],
  'altavoces': ['speaker', 'bluetooth speaker'],
  'cargador': ['charger', 'charging'],
  'cable': ['cable', 'usb cable'],
  'lampara': ['lamp', 'light', 'led'],
  'lámpara': ['lamp', 'light', 'led'],
  'luz': ['light', 'led', 'lamp'],
  'camara': ['camera', 'webcam'],
  'cámara': ['camera', 'webcam'],
  'webcam': ['webcam', 'camera'],
  'tripode': ['tripod', 'stand'],
  'trípode': ['tripod', 'stand'],
  'soporte': ['stand', 'holder', 'mount'],
  'reloj': ['watch', 'smartwatch'],
  'smartwatch': ['smartwatch', 'watch'],
  'monitor': ['monitor', 'display'],
  'pantalla': ['monitor', 'screen', 'display'],
  'hub': ['hub', 'usb hub'],
  'micro': ['microphone', 'mic'],
  'microfono': ['microphone', 'mic'],
  'micrófono': ['microphone', 'mic'],
  'funda': ['case', 'cover'],
  'bateria': ['power bank', 'battery'],
  'batería': ['power bank', 'battery'],
};

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  const page = parseInt(searchParams.get('page') || '1');
  const limit = Math.min(parseInt(searchParams.get('limit') || '24'), 50);

  if (!query || query.length < 2) {
    return NextResponse.json({
      success: false,
      error: 'Se requiere un término de búsqueda (mínimo 2 caracteres)',
    }, { status: 400 });
  }

  const accessToken = process.env.CJ_ACCESS_TOKEN;

  if (!accessToken) {
    return NextResponse.json({
      success: false,
      error: 'API no configurada',
    }, { status: 500 });
  }

  try {
    // Normalizar query y buscar traducciones
    const normalizedQuery = query.toLowerCase().trim();
    const searchTerms: string[] = [];

    // Buscar si hay traducción para el término
    for (const [spanish, english] of Object.entries(SEARCH_TRANSLATIONS)) {
      if (normalizedQuery.includes(spanish)) {
        searchTerms.push(...english);
      }
    }

    // Si no hay traducción, usar el query original
    if (searchTerms.length === 0) {
      searchTerms.push(query);
    }

    // Función para buscar un término
    const searchTerm = async (term: string): Promise<CJProduct[]> => {
      const params = new URLSearchParams({
        pageNum: page.toString(),
        pageSize: '30', // Pedir más para filtrar después
        productNameEn: term,
      });

      const url = `https://developers.cjdropshipping.com/api2.0/v1/product/list?${params}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'CJ-Access-Token': accessToken,
        },
      });

      if (!response.ok) return [];

      const data: CJSearchResponse = await response.json();

      if (!data.result || data.code !== 200) return [];

      return data.data.list.filter(p => {
        const price = parseCJPrice(p.sellPrice);
        return price > 0 && price < 200;
      });
    };

    // Buscar con todos los términos en paralelo
    const results = await Promise.all(searchTerms.map(searchTerm));
    const allProducts = results.flat();

    // Eliminar duplicados
    const uniqueProducts = Array.from(
      new Map(allProducts.map(p => [p.pid, p])).values()
    );

    // Ordenar por relevancia (listingCount) y limitar
    const sortedProducts = uniqueProducts
      .sort((a, b) => (b.listingCount || 0) - (a.listingCount || 0))
      .slice(0, limit);

    // Transformar a nuestro formato
    const products = sortedProducts.map(transformProduct);

    return NextResponse.json({
      success: true,
      query,
      searchTerms,
      page,
      totalResults: uniqueProducts.length,
      totalPages: Math.ceil(uniqueProducts.length / limit),
      products,
    });

  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Error en búsqueda',
    }, { status: 500 });
  }
}
