// Catálogo de productos digitales con datos reales sacados de su contenido
// (número de prompts, páginas, secciones). Solo servidor; el resultado es
// serializable y se puede pasar a componentes de cliente.
import { products } from './products';
import { sectors } from './sectors';
import { categories } from './categories';
import { getProductInsights } from './product-insights';
import type { Product } from '@/types/product';

export interface CatalogItem {
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  price: number;
  category: { id: string; name: string };
  sector: { id: string; slug: string; name: string; icon: string; color: string };
  badge: string | null;
  stats: { prompts: number; pages: number; sections: number; items: number };
  unit: string; // "prompts", "plantillas", "páginas"…
  headline: string; // cifra destacada para la portada: "150 prompts"
}

// Etiquetas honestas (no hay datos de ventas para decir "más vendido")
const BADGES: Record<string, string> = {
  nuevo: 'Nuevo',
  popular: 'Ideal para empezar',
  bestseller: 'El más completo',
  oferta: 'Oferta',
};

function headlineFor(p: Product, prompts: number, pages: number): { unit: string; headline: string } {
  const m = p.name.match(/(\d+)\s*(prompts|plantillas)?/i);
  if (m && m[1] && Number(m[1]) >= 10) {
    const unit = (m[2] || (p.category === 'plantillas' ? 'plantillas' : 'prompts')).toLowerCase();
    return { unit, headline: `${m[1]} ${unit}` };
  }
  if (!pages && !prompts) return { unit: '', headline: categories[p.category]?.name || 'Guía digital' };
  if (p.category === 'ebooks') return { unit: 'páginas', headline: `${pages} páginas` };
  return { unit: 'prompts', headline: `${prompts} prompts` };
}

export function toCatalogItem(p: Product): CatalogItem {
  const ins = getProductInsights(p.slug);
  const sec = sectors[p.sector] || Object.values(sectors)[0];
  const cat = categories[p.category];
  const prompts = ins?.prompts ?? 0;
  const pages = ins?.pages ?? 0;
  const { unit, headline } = headlineFor(p, prompts, pages);
  return {
    slug: p.slug,
    name: p.name,
    shortDescription: p.shortDescription,
    description: p.description,
    price: p.price,
    category: { id: p.category, name: cat?.name || 'Producto digital' },
    sector: { id: sec.id, slug: sec.slug, name: sec.name, icon: sec.icon, color: sec.color },
    badge: p.badge ? BADGES[p.badge] || null : null,
    stats: { prompts, pages, sections: ins?.sections.length ?? 0, items: ins?.itemCount ?? 0 },
    unit,
    headline,
  };
}

export function getCatalog(): CatalogItem[] {
  return products.map(toCatalogItem);
}
