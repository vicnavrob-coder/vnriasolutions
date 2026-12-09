/**
 * CJ Dropshipping API Client
 * Documentación: https://developers.cjdropshipping.com/api2.0/v1/product/list
 */

import { PhysicalProduct, PhysicalProductCategory } from '@/types/physical-product';
import { parseCJPrice, calculateSellingPrice, isSellableCost } from '@/lib/pricing';
import { buildProductCopy } from '@/lib/product-text';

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

// Si la categoría de CJ no es concluyente, se deduce del nombre del producto
const NAME_CATEGORY_RULES: [RegExp, PhysicalProductCategory][] = [
  [/\b(headphones?|headset|earphones?|earbuds?|speaker|soundbar|microphone)\b/i, 'audio'],
  [/\b(smart\s*watch|smartwatch|fitness\s*tracker|smart\s*band|smart\s*ring)\b/i, 'wearables'],
  [/\b(webcam|camera|projector|ring\s*light)\b/i, 'video'],
  [/\b(charger|power\s*bank|charging|cable|adapter)\b/i, 'carga'],
  [/\b(keyboard|mouse|mice|desk|monitor\s*stand|laptop\s*stand)\b/i, 'escritorio'],
  [/\b(organizer|storage|bag|case)\b/i, 'almacenamiento'],
];

function getCategoryFromCJCategory(cjCategoryName: string, productName = ''): PhysicalProductCategory {
  // Buscar coincidencia en el mapping
  for (const [key, value] of Object.entries(categoryMapping)) {
    if (value !== 'accesorios' && (cjCategoryName || '').toLowerCase().includes(key.toLowerCase())) {
      return value;
    }
  }
  for (const [re, value] of NAME_CATEGORY_RULES) {
    if (re.test(productName)) return value;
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
    // Relleno con datos verificables del servicio, no con afirmaciones genéricas
    for (const f of ['Envío gratis a Europa', 'Pago seguro con Stripe', 'Seguimiento del pedido']) {
      if (features.length < 3) features.push(f);
    }
  }

  return features.slice(0, 5);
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

// Productos que entran por palabras como "usb" o "led" pero no encajan en una
// tienda de accesorios tech (ropa calefactable, muebles, mascotas, belleza...)
const NON_TECH_PATTERN =
  /\b(shawl|blanket|scarf|vest|jacket|coat|sweater|hoodie|shirt|dress|pants|socks?|gloves?|hat|cap|shoes?|slippers?|underwear|bra|clothing|apparel|gaming\s*desk|computer\s*desk|standing\s*desk|dining\s*table|coffee\s*table|chair|sofa|bed|mattress|cabinet|shelf|wardrobe|curtain|carpet|rug|pet|dog|cat|bird|aquarium|fish\s*tank|makeup|cosmetic|nail|hair|wig|eyelash|jewelry|necklace|earrings?|pendant|toy|doll|costume|christmas\s*tree|wedding|sex|adult|massager?|e-?cigarette|vape|knife|weapon|car\s*seat|uk\s*plug|us\s*plug|electric\s*vehicle|ev\s*charg\w*|jump\s*starter|j\s*ump\s*starter)\b/i;

function isTechProduct(product: CJProduct): boolean {
  const categoryLower = (product.categoryName || '').toLowerCase();
  const nameLower = (product.productNameEn || '').toLowerCase();

  if (NON_TECH_PATTERN.test(nameLower) || NON_TECH_PATTERN.test(categoryLower)) return false;

  return TECH_CATEGORY_KEYWORDS.some(keyword =>
    categoryLower.includes(keyword) || nameLower.includes(keyword)
  );
}

// Keywords principales (pocos pero efectivos)
const TECH_SEARCH_KEYWORDS = [
  'bluetooth',
  'headphone',
  'mouse',
  'lamp',
  'camera',
  'usb',
  'LED',
  'charger',
];

export async function fetchTrendingProducts(limit: number = 20): Promise<CJProduct[]> {
  const accessToken = process.env.CJ_ACCESS_TOKEN;

  if (!accessToken) {
    throw new Error('CJ API credentials not configured');
  }

  const allProducts: CJProduct[] = [];

  // Buscar secuencialmente (evita rate limiting de CJ)
  for (const keyword of TECH_SEARCH_KEYWORDS) {
    try {
      const params = new URLSearchParams({
        pageNum: '1',
        pageSize: '30', // Más productos por keyword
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
          const validProducts = data.data.list.filter(p => {
            const price = parseCJPrice(p.sellPrice);
            return price >= 1 && isSellableCost(price) && isTechProduct(p);
          });
          allProducts.push(...validProducts);
        }
      }
    } catch (error) {
      console.error(`Error searching for ${keyword}:`, error);
    }

    // Si ya tenemos suficientes, parar
    if (allProducts.length >= limit * 3) break;
  }

  // Eliminar duplicados por pid
  const uniqueProducts = Array.from(
    new Map(allProducts.map(p => [p.pid, p])).values()
  );

  // Ordenar por listingCount (popularidad) y limitar
  return uniqueProducts
    .sort((a, b) => (b.listingCount || 0) - (a.listingCount || 0))
    .slice(0, limit);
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
  const category = getCategoryFromCJCategory(cjProduct.categoryName, cjProduct.productNameEn);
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

  // Textos limpios (CJ envía HTML con imágenes y textos en inglés)
  const { shortDescription, description } = buildProductCopy({
    name: translatedName,
    nameEn: cjProduct.productNameEn,
    category,
    features,
    rawShort: cjProduct.remark,
    rawDescription: cjProduct.description,
  });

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
