// Precios de productos CJ: una sola fuente de verdad, usada por el catálogo
// (trending/búsqueda) y por el checkout para validar el precio en el servidor.
//
// El precio lleva IVA incluido y el envío estándar es gratis, así que debe cubrir
// el coste "puesto en casa" del cliente:
//   precio = max(coste × margen, (coste + envío + arancel + beneficio) / parte neta)
//
// Envío: medido el 09-dic-2026 con freightCalculate de CJ (CN → ES, transportista
// más barato en ≤15 días) en 29 productos. Dos tarifas:
//   - carga general (cables, organizadores): ~4 $ + 0,012 $/g
//   - electrónica (la mayoría):              ~9,5 $ + 0,013 $/g
// En el catálogo se usa la de electrónica (conservadora); en el checkout se
// consulta el flete real a CJ antes de cobrar (ver lib/cj-orders.ts).

export const PRICE_MARGIN = 2.75;
export const MIN_PRICE = 14.99;
export const MAX_PRICE = 199.99;

// CJ da los costes en USD; se tratan como EUR, lo que deja algo de colchón.
export const SHIPPING_BASE = 10; // € fijos por envío (electrónica)
export const SHIPPING_PER_GRAM = 0.013; // € por gramo
export const SHIPPING_UNKNOWN_WEIGHT = 16; // € si CJ no da el peso
// Arancel fijo de la UE para envíos B2C de menos de 150 € desde fuera de la UE,
// vigente del 1-jul-2026 al 1-jul-2028 (Reglamento (UE) 2026/382): 3 € por artículo
export const EU_LOW_VALUE_DUTY = 3;
export const VAT_RATE = 0.21; // IVA España; el precio mostrado lo incluye
export const FEES_RATE = 0.03; // Stripe + cambio de divisa
export const RETURNS_RATE = 0.05; // provisión por devoluciones e incidencias
export const MIN_PROFIT = 3; // € de beneficio mínimo por unidad

// Parte del precio (IVA incluido) que queda tras IVA, comisiones y devoluciones
const NET_SHARE = 1 - VAT_RATE / (1 + VAT_RATE) - FEES_RATE - RETURNS_RATE;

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

// CJ da el peso como número o rango "300.00-450.00" (tomamos el mayor)
export function parseCJWeight(weight: number | string | undefined | null): number {
  return parseCJPrice(weight);
}

export function estimateShipping(weightGrams: number): number {
  if (!weightGrams || weightGrams <= 0) return SHIPPING_UNKNOWN_WEIGHT;
  return SHIPPING_BASE + SHIPPING_PER_GRAM * weightGrams;
}

// Precio mínimo que cubre coste + envío + arancel + IVA + comisiones + devoluciones + MIN_PROFIT
export function minimumViablePrice(costPrice: number, shipping: number): number {
  return (costPrice + shipping + EU_LOW_VALUE_DUTY + MIN_PROFIT) / NET_SHARE;
}

// Beneficio estimado por unidad a un precio dado (para análisis y reportes)
export function estimatedProfit(costPrice: number, sellingPrice: number, shipping: number): number {
  return Math.round((sellingPrice * NET_SHARE - costPrice - shipping - EU_LOW_VALUE_DUTY) * 100) / 100;
}

function roundPrice(price: number): number {
  let p = Math.ceil(price) - 0.01; // terminar en .99
  if (p < MIN_PRICE) p = MIN_PRICE;
  return Math.round(p * 100) / 100;
}

// Precio a partir de un coste de envío concreto (estimado o real de CJ)
export function priceForShipping(costPrice: number, shipping: number): number {
  return roundPrice(Math.max(costPrice * PRICE_MARGIN, minimumViablePrice(costPrice, shipping)));
}

// Determinista: el mismo coste y peso siempre dan el mismo precio de venta.
// Puede devolver más de MAX_PRICE: usa isSellable() para filtrar.
export function calculateSellingPrice(costPrice: number, weightGrams = 0): number {
  return priceForShipping(costPrice, estimateShipping(weightGrams));
}

// ¿Se puede vender con beneficio sin pasar de MAX_PRICE?
export function isSellable(costPrice: number, weightGrams = 0): boolean {
  return costPrice > 0 && calculateSellingPrice(costPrice, weightGrams) <= MAX_PRICE;
}

// Productos con batería de litio: CJ no ofrece envío de China a la UE (comprobado)
export const BATTERY_PATTERN = /power\s*bank|powerbank|battery\s*pack|\bbatter(y|ies)\b|\d{4,6}\s*mah|portable\s*charger|jump\s*starter/i;
