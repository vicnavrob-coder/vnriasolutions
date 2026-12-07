// Precios de productos CJ: una sola fuente de verdad, usada por el catálogo
// (trending/búsqueda) y por el checkout para validar el precio en el servidor.

export const PRICE_MARGIN = 2.75;
export const MIN_PRICE = 14.99;
export const MAX_PRICE = 199.99;

// CJ devuelve el precio como número o como rango "0.66 -- 0.71" / "36.28-37.33" (tomamos el mayor)
export function parseCJPrice(price: number | string | undefined | null): number {
  if (!price) return 0;
  if (typeof price === 'number') return price;
  const parts = String(price)
    .split(/\s*-{1,2}\s*/)
    .map((p) => parseFloat(p.trim()))
    .filter((p) => !isNaN(p));
  return parts.length ? Math.max(...parts) : 0;
}

// Determinista: el mismo coste siempre da el mismo precio de venta
export function calculateSellingPrice(costPrice: number): number {
  let price = costPrice * PRICE_MARGIN;
  price = Math.ceil(price) - 0.01; // terminar en .99
  if (price < MIN_PRICE) price = MIN_PRICE;
  if (price > MAX_PRICE) price = MAX_PRICE;
  return Math.round(price * 100) / 100;
}
