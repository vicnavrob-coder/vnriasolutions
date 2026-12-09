export type SectorId =
  | 'profesores'
  | 'ninos'
  | 'profesionales-ia'
  | 'vida-cotidiana'
  | 'negocios'
  | 'creativos'
  | 'estudiantes'
  | 'salud';

export type CategoryId =
  | 'prompts'
  | 'cursos'
  | 'ebooks'
  | 'plantillas'
  | 'herramientas';

export type BadgeType = 'nuevo' | 'popular' | 'oferta' | 'bestseller';

export interface ProductSEO {
  title: string;
  description: string;
  keywords: string[];
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  shortDescription: string;
  price: number;
  originalPrice?: number;
  currency: 'EUR';
  stripePaymentLink?: string; // obsoleto: las compras pasan por /api/checkout
  sector: SectorId;
  category: CategoryId;
  features: string[];
  includes: string[];
  image?: string;
  badge?: BadgeType;
  rating?: number;
  reviewCount?: number;
  createdAt: string;
  updatedAt: string;
  seo: ProductSEO;
}
