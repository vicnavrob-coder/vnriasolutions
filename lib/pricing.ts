// Precios de productos CJ: una sola fuente de verdad, usada por el catálogo
// (trending/búsqueda) y por el checkout para validar el precio en el servidor.
//
// El precio de venta lleva IVA incluido y el envío estándar es gratis, así que
// no basta con multiplicar el coste: hay que cubrir el coste "puesto en casa"
// del cliente (landed cost). Por eso:
//   precio = max(coste × margen, precio mínimo que deja MIN_PROFIT de beneficio)
// y los productos cuyo precio superaría MAX_PRICE se excluyen del catálogo
// (antes se topaban a 199,99 € y un coste alto podía venderse con pérdidas).

export const PRICE_MARGIN = 2.75;
export const MIN_PRICE = 14.99;
export const MAX_PRICE = 199.99;

// Supuestos del coste puesto en casa (revisar con datos reales de pedidos CJ).
// CJ da el coste en USD; se trata como EUR, lo que deja algo de colchón.
export const SHIPPING_ESTIMATE = 6; // € envío CJ a Europa (estimación conservadora)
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

// Precio mínimo que cubre coste + envío + arancel + IVA + comisiones + devoluciones + MIN_PROFIT
export function minimumViablePrice(costPrice: number): number {
  return (costPrice + SHIPPING_ESTIMATE + EU_LOW_VALUE_DUTY + MIN_PROFIT) / NET_SHARE;
}

// Beneficio estimado por unidad a un precio dado (para análisis y reportes)
export function estimatedProfit(costPrice: number, sellingPrice: number): number {
  return Math.round((sellingPrice * NET_SHARE - costPrice - SHIPPING_ESTIMATE - EU_LOW_VALUE_DUTY) * 100) / 100;
}

// Determinista: el mismo coste siempre da el mismo precio de venta.
// Puede devolver más de MAX_PRICE: usa isSellableCost() para filtrar.
export function calculateSellingPrice(costPrice: number): number {
  let price = Math.max(costPrice * PRICE_MARGIN, minimumViablePrice(costPrice));
  price = Math.ceil(price) - 0.01; // terminar en .99
  if (price < MIN_PRICE) price = MIN_PRICE;
  return Math.round(price * 100) / 100;
}

// ¿Se puede vender este coste con beneficio sin pasar de MAX_PRICE?
export function isSellableCost(costPrice: number): boolean {
  return costPrice > 0 && calculateSellingPrice(costPrice) <= MAX_PRICE;
}
