/**
 * CJ Dropshipping API Client
 * Documentación: https://developers.cjdropshipping.com/api2.0/v1/product/list
 */

import { PhysicalProduct, PhysicalProductCategory } from '@/types/physical-product';

// Tipos de respuesta de CJ API
interface CJProduct {
  pid: string;
  productNameEn: string;
  productSku: string;
  productImage: string;
  productWeight: number;
  productType: string;
  categoryId: string;
  categoryName: string;
  sourceFrom: number;
  remark: string;
  createTime: string;
  productImageSet?: string[];
  description?: string;
  sellPrice?: number | string; // Can be "0.66 -- 0.71" or number
  sourcePrice?: number | string;
  listingCount?: number;
}

// Helper to parse CJ price (can be "0.66 -- 0.71" or number)
function parseCJPrice(price: number | string | undefined): number {
  if (!price) return 0;
  if (typeof price === 'number') return price;
  // Handle range format "0.66 -- 0.71" - take the higher value
  const parts = price.split('--').map(p => parseFloat(p.trim()));
  return Math.max(...parts.filter(p => !isNaN(p))) || 0;
}

interface CJProductListResponse {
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

interface CJProductDetailResponse {
  code: number;
  result: boolean;
  message: string;
  data: {
    pid: string;
    productNameEn: string;
    productSku: string;
    productImage: string;
    productImageSet: string[];
    productWeight: number;
    description: string;
    sellPrice: number;
    sourcePrice?: number;
    categoryId: string;
    categoryName: string;
  };
}

// Mapeo de categorías CJ a nuestras categorías
const categoryMapping: Record<string, PhysicalProductCategory> = {
  // Audio
  'Headphones': 'audio',
  'Earphones': 'audio',
  'Speakers': 'audio',
  'Microphones': 'audio',
  'Audio': 'audio',
  // Video
  'Webcams': 'video',
  'Cameras': 'video',
  'Video': 'video',
  'Streaming': 'video',
  // Escritorio
  'Keyboards': 'escritorio',
  'Mouse': 'escritorio',
  'Desk': 'escritorio',
  'Office': 'escritorio',
  'Clocks': 'escritorio',
  // Carga
  'Chargers': 'carga',
  'Power Banks': 'carga',
  'Cables': 'carga',
  'Charging': 'carga',
  // Wearables
  'Smartwatch': 'wearables',
  'Watches': 'wearables',
  'Wearable': 'wearables',
  // Accesorios genéricos
  'Accessories': 'accesorios',
  'Stands': 'accesorios',
  'Tripods': 'accesorios',
  // Almacenamiento
  'Storage': 'almacenamiento',
  'Bags': 'almacenamiento',
  'Cases': 'almacenamiento',
};

function getCategoryFromCJCategory(cjCategoryName: string): PhysicalProductCategory {
  // Buscar coincidencia en el mapping
  for (const [key, value] of Object.entries(categoryMapping)) {
    if (cjCategoryName.toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  // Default a accesorios
  return 'accesorios';
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
    .substring(0, 50);
}

function translateProductName(nameEn: string): string {
  // Diccionario básico de traducciones para términos tech comunes
  const translations: Record<string, string> = {
    'Wireless': 'Inalámbrico',
    'Bluetooth': 'Bluetooth',
    'Gaming': 'Gaming',
    'Keyboard': 'Teclado',
    'Mouse': 'Ratón',
    'Headphones': 'Auriculares',
    'Headset': 'Auriculares',
    'Earbuds': 'Auriculares',
    'Speaker': 'Altavoz',
    'Webcam': 'Webcam',
    'Camera': 'Cámara',
    'Charger': 'Cargador',
    'Cable': 'Cable',
    'Power Bank': 'Batería Externa',
    'Smartwatch': 'Reloj Inteligente',
    'Watch': 'Reloj',
    'Tripod': 'Trípode',
    'Stand': 'Soporte',
    'Microphone': 'Micrófono',
    'USB': 'USB',
    'LED': 'LED',
    'RGB': 'RGB',
    'HD': 'HD',
    '4K': '4K',
    '1080P': '1080P',
    'Portable': 'Portátil',
    'Mini': 'Mini',
    'Pro': 'Pro',
    'Clock': 'Reloj',
    'Desktop': 'Escritorio',
    'Computer': 'Ordenador',
  };

  let translated = nameEn;
  for (const [en, es] of Object.entries(translations)) {
    const regex = new RegExp(en, 'gi');
    translated = translated.replace(regex, es);
  }

  return translated;
}

function extractFeatures(description: string, productName: string): string[] {
  const features: string[] = [];

  // Extraer características comunes basadas en keywords
  if (description.toLowerCase().includes('bluetooth') || productName.toLowerCase().includes('bluetooth')) {
    features.push('Conectividad Bluetooth');
  }
  if (description.toLowerCase().includes('wireless') || productName.toLowerCase().includes('wireless')) {
    features.push('Conexión inalámbrica');
  }
  if (description.toLowerCase().includes('usb')) {
    features.push('Conexión USB');
  }
  if (description.toLowerCase().includes('rechargeable') || description.toLowerCase().includes('battery')) {
    features.push('Batería recargable');
  }
  if (description.toLowerCase().includes('waterproof') || description.toLowerCase().includes('water resistant')) {
    features.push('Resistente al agua');
  }
  if (description.toLowerCase().includes('noise cancel')) {
    features.push('Cancelación de ruido');
  }
  if (description.toLowerCase().includes('rgb') || description.toLowerCase().includes('led light')) {
    features.push('Iluminación LED/RGB');
  }
  if (description.toLowerCase().includes('portable')) {
    features.push('Diseño portátil');
  }
  if (description.toLowerCase().includes('foldable') || description.toLowerCase().includes('folding')) {
    features.push('Diseño plegable');
  }

  // Si no encontramos features, agregar genéricos
  if (features.length < 3) {
    features.push('Alta calidad');
    features.push('Fácil de usar');
    features.push('Diseño moderno');
  }

  return features.slice(0, 5);
}

function calculateSellingPrice(costPrice: number): number {
  // Margen de beneficio: mínimo 2.5x para cubrir gastos y tener margen
  const margin = 2.5 + (Math.random() * 0.5); // Entre 2.5x y 3x
  let price = costPrice * margin;

  // Redondear a .99
  price = Math.ceil(price) - 0.01;

  // Mínimo 14.99€
  if (price < 14.99) price = 14.99;

  // Máximo 149.99€ para productos normales
  if (price > 149.99) price = 149.99;

  return Math.round(price * 100) / 100;
}

function determineBadge(listingCount?: number, createTime?: string): 'nuevo' | 'popular' | 'bestseller' | 'oferta' | undefined {
  if (!listingCount) return undefined;

  // Bestseller: más de 1000 listings
  if (listingCount > 1000) return 'bestseller';

  // Popular: más de 500 listings
  if (listingCount > 500) return 'popular';

  // Nuevo: creado en los últimos 30 días
  if (createTime) {
    const createdDate = new Date(createTime);
    const now = new Date();
    const diffDays = (now.getTime() - createdDate.getTime()) / (1000 * 60 * 60 * 24);
    if (diffDays < 30) return 'nuevo';
  }

  return undefined;
}

// Categorías tech que nos interesan (filtrar por nombre de categoría de CJ)
const TECH_CATEGORY_KEYWORDS = [
  'earphone', 'headphone', 'audio', 'speaker',
  'computer', 'keyboard', 'mouse',
  'phone', 'charger', 'cable', 'usb',
  'camera', 'webcam', 'video',
  'light', 'led', 'lamp',
  'gaming', 'electronics',
  'watch', 'smartwatch',
  'microphone', 'mic',
  'storage', 'holder', 'stand',
];

function isTechProduct(product: CJProduct): boolean {
  const categoryLower = (product.categoryName || '').toLowerCase();
  const nameLower = (product.productNameEn || '').toLowerCase();

  return TECH_CATEGORY_KEYWORDS.some(keyword =>
    categoryLower.includes(keyword) || nameLower.includes(keyword)
  );
}

// Keywords VERIFICADOS - variados para minimizar duplicados
const TECH_SEARCH_KEYWORDS = [
  'headphone',    // auriculares over-ear
  'TWS',          // earbuds true wireless
  'mouse',        // ratones
  'lamp',         // lámparas
  'camera',       // cámaras
  'tripod',       // trípodes
  'hub',          // USB hubs
  'monitor',      // monitores
  'LED',          // luces LED
  'stand',        // soportes
  'projector',    // proyectores
  'microphone',   // micrófonos
  'charger',      // cargadores
  'keyboard',     // teclados (nuevo)
  'webcam',       // webcams (nuevo)
  'power bank',   // baterías externas (nuevo)
  'ring light',   // aro de luz (nuevo)
  'desk',         // accesorios escritorio (nuevo)
  'portable',     // portátiles (nuevo)
  'wireless',     // inalámbricos (nuevo)
];

export async function fetchTrendingProducts(limit: number = 20): Promise<CJProduct[]> {
  const accessToken = process.env.CJ_ACCESS_TOKEN;

  if (!accessToken) {
    throw new Error('CJ API credentials not configured');
  }

  // Función para buscar por un keyword - pedir 25 por keyword para compensar duplicados
  const searchByKeyword = async (keyword: string): Promise<CJProduct[]> => {
    try {
      const params = new URLSearchParams({
        pageNum: '1',
        pageSize: '25',
        productNameEn: keyword,
      });

      const url = `https://developers.cjdropshipping.com/api2.0/v1/product/list?${params}`;

      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'CJ-Access-Token': accessToken,
        },
      });

      if (response.ok) {
        const data: CJProductListResponse = await response.json();
        if (data.result && data.code === 200 && data.data.list) {
          return data.data.list.filter(p => {
            const price = parseCJPrice(p.sellPrice);
            // Productos con precio válido entre 1€ y 150€
            return price >= 1 && price <= 150;
          });
        }
      }
    } catch (error) {
      console.error(`Error searching for ${keyword}:`, error);
    }
    return [];
  };

  // Ejecutar TODAS las búsquedas en paralelo
  const results = await Promise.all(
    TECH_SEARCH_KEYWORDS.map(kw => searchByKeyword(kw))
  );

  // Combinar todos los resultados
  const allProducts = results.flat();

  console.log(`CJ API: Total productos antes de filtrar: ${allProducts.length}`);

  // Eliminar duplicados por pid
  const uniqueProducts = Array.from(
    new Map(allProducts.map(p => [p.pid, p])).values()
  );

  console.log(`CJ API: Productos únicos: ${uniqueProducts.length}`);

  // Ordenar por listingCount (popularidad) y limitar
  const sorted = uniqueProducts
    .sort((a, b) => (b.listingCount || 0) - (a.listingCount || 0))
    .slice(0, limit);

  console.log(`CJ API: Devolviendo ${sorted.length} productos`);

  return sorted;
}

export async function fetchProductDetails(pid: string): Promise<CJProductDetailResponse['data'] | null> {
  const accessToken = process.env.CJ_ACCESS_TOKEN;

  if (!accessToken) {
    return null;
  }

  const url = `https://developers.cjdropshipping.com/api2.0/v1/product/query?pid=${pid}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'CJ-Access-Token': accessToken,
      },
    });

    if (!response.ok) return null;

    const data: CJProductDetailResponse = await response.json();

    if (!data.result || data.code !== 200) return null;

    return data.data;
  } catch {
    return null;
  }
}

export function transformCJProduct(cjProduct: CJProduct, index: number): PhysicalProduct {
  const costPrice = parseCJPrice(cjProduct.sellPrice) || parseCJPrice(cjProduct.sourcePrice) || 10;
  const sellingPrice = calculateSellingPrice(costPrice);
  const category = getCategoryFromCJCategory(cjProduct.categoryName);
  const translatedName = translateProductName(cjProduct.productNameEn);
  const slug = slugify(translatedName);
  const features = extractFeatures(cjProduct.description || cjProduct.productNameEn, cjProduct.productNameEn);
  const badge = determineBadge(cjProduct.listingCount, cjProduct.createTime);

  // Generar imágenes array
  const images: string[] = [];
  if (cjProduct.productImage) {
    images.push(cjProduct.productImage);
  }
  if (cjProduct.productImageSet) {
    images.push(...cjProduct.productImageSet.slice(0, 3));
  }

  // Asegurar que tenemos al menos una imagen
  if (images.length === 0) {
    images.push('https://placehold.co/400x400/EEE/31343C?text=Producto');
  }

  // Crear descripción corta si no existe
  const shortDescription = cjProduct.remark ||
    `${translatedName} - Producto de alta calidad para potenciar tu productividad`;

  // Descripción larga
  const description = cjProduct.description ||
    `${translatedName}. Producto seleccionado por su calidad y relación calidad-precio. ` +
    `Perfecto para usuarios que buscan mejorar su setup de trabajo o gaming. ` +
    `Envío incluido a Europa con seguimiento.`;

  // Generar rating pseudo-aleatorio pero consistente basado en el pid
  const ratingBase = parseInt(cjProduct.pid.slice(-2), 16) % 10;
  const rating = 4.3 + (ratingBase / 20); // Entre 4.3 y 4.8
  const reviewCount = 50 + (parseInt(cjProduct.pid.slice(-3), 16) % 150); // Entre 50 y 200

  return {
    id: `cj-${cjProduct.pid}`,
    slug: `${slug}-${cjProduct.pid.slice(-6)}`,
    name: translatedName,
    nameEn: cjProduct.productNameEn,
    description,
    shortDescription,
    price: sellingPrice,
    costPrice,
    currency: 'EUR',
    cjSku: cjProduct.productSku,
    cjPid: cjProduct.pid,
    images,
    category,
    features,
    specs: [
      { label: 'SKU', value: cjProduct.productSku },
      { label: 'Peso', value: `${cjProduct.productWeight || 'N/A'}g` },
      { label: 'Categoría', value: cjProduct.categoryName },
    ],
    weight: cjProduct.productWeight || 200,
    shippingDays: '7-15 días',
    stock: 'in_stock',
    badge,
    rating: Math.round(rating * 10) / 10,
    reviewCount,
  };
}

export async function fetchAndTransformTrendingProducts(limit: number = 20): Promise<PhysicalProduct[]> {
  const cjProducts = await fetchTrendingProducts(limit);

  // Transformar cada producto
  const transformedProducts = cjProducts.map((product, index) =>
    transformCJProduct(product, index)
  );

  return transformedProducts;
}
