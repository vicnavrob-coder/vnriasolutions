export interface PhysicalProduct {
  id: string;
  slug: string;
  name: string;
  nameEn: string;
  description: string;
  shortDescription: string;
  price: number;
  costPrice: number;
  originalPrice?: number;
  currency: 'EUR';
  cjSku: string;
  cjPid?: string;
  images: string[];
  category: PhysicalProductCategory;
  features: string[];
  specs: ProductSpec[];
  weight: number; // in grams
  shippingDays: string;
  stock: 'in_stock' | 'low_stock' | 'out_of_stock';
  badge?: 'nuevo' | 'popular' | 'oferta' | 'bestseller';
  rating?: number;
  reviewCount?: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export type PhysicalProductCategory =
  | 'audio'
  | 'video'
  | 'accesorios'
  | 'almacenamiento'
  | 'escritorio'
  | 'carga'
  | 'wearables';

export interface PhysicalProductCategoryInfo {
  id: PhysicalProductCategory;
  name: string;
  icon: string;
  description: string;
}

export const physicalProductCategories: Record<PhysicalProductCategory, PhysicalProductCategoryInfo> = {
  audio: {
    id: 'audio',
    name: 'Audio',
    icon: '🎧',
    description: 'Auriculares, altavoces y micrófonos'
  },
  video: {
    id: 'video',
    name: 'Video',
    icon: '📹',
    description: 'Webcams y accesorios de streaming'
  },
  accesorios: {
    id: 'accesorios',
    name: 'Accesorios',
    icon: '🔌',
    description: 'Cables, soportes y más'
  },
  almacenamiento: {
    id: 'almacenamiento',
    name: 'Almacenamiento',
    icon: '💾',
    description: 'Organizadores y almacenamiento'
  },
  escritorio: {
    id: 'escritorio',
    name: 'Escritorio',
    icon: '🖥️',
    description: 'Teclados, ratones y organización'
  },
  carga: {
    id: 'carga',
    name: 'Carga',
    icon: '🔋',
    description: 'Cargadores y power banks'
  },
  wearables: {
    id: 'wearables',
    name: 'Wearables',
    icon: '⌚',
    description: 'Smartwatches y accesorios'
  }
};
