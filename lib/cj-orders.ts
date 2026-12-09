// Creación de pedidos en CJ Dropshipping (API v2), verificada con un pedido sandbox.
//
// Flujo: pid/sku → vid de la variante → transportista (freightCalculate) → createOrderV2.
// - El SKU del producto NO es el de la variante: hay que pedir el vid.
// - logisticName y fromCountryCode son obligatorios en createOrderV2.
// - IOSS de CJ (iossType 3) para destinos UE: el cliente no paga IVA ni tasas al recibir.
// - payType 3 = solo crear el pedido; se paga desde el panel de CJ. Con CJ_PAY_TYPE=2
//   se paga automáticamente con el saldo de CJ.
// - CJ_SANDBOX=1 crea pedidos de prueba sin coste.

const BASE = 'https://developers.cjdropshipping.com/api2.0/v1';

const EU_COUNTRIES = new Set([
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE',
  'IT', 'LV', 'LT', 'LU', 'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE',
]);

// Plazo máximo que prometemos en el envío estándar (días)
const MAX_STANDARD_DAYS = 15;

function headers() {
  const token = process.env.CJ_ACCESS_TOKEN;
  if (!token) throw new Error('CJ_ACCESS_TOKEN no configurado');
  return { 'CJ-Access-Token': token, 'Content-Type': 'application/json' };
}

interface CJVariant {
  vid: string;
  variantSku?: string;
  variantNameEn?: string;
}

// vid de la variante a partir del pid (o del SKU de producto si falta el pid)
export async function resolveVariantId(pid: string, sku: string): Promise<string | null> {
  const query = pid ? `pid=${encodeURIComponent(pid)}` : `productSku=${encodeURIComponent(sku)}`;
  if (!pid && !sku) return null;
  const res = await fetch(`${BASE}/product/query?${query}`, { headers: headers() });
  const json = await res.json();
  const variants: CJVariant[] = json?.data?.variants ?? [];
  if (!variants.length) return null;
  // Si el SKU guardado es de variante, se usa esa; si no, la primera (los productos
  // del catálogo no tienen selector de variante)
  return (variants.find((v) => v.variantSku && v.variantSku === sku) ?? variants[0]).vid;
}

interface FreightOption {
  logisticName: string;
  logisticPrice: number;
  totalPostageFee?: number;
  logisticAging?: string; // "7-15"
}

function maxDays(aging?: string): number {
  const nums = (aging ?? '').match(/\d+/g)?.map(Number) ?? [];
  return nums.length ? Math.max(...nums) : 99;
}

// Transportista: el más barato dentro del plazo prometido; con envío prioritario, el más rápido
export async function chooseLogistic(vid: string, countryCode: string, quantity: number, priority: boolean) {
  const res = await fetch(`${BASE}/logistic/freightCalculate`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify({ startCountryCode: 'CN', endCountryCode: countryCode, products: [{ quantity, vid }] }),
  });
  const json = await res.json();
  const options: FreightOption[] = json?.data ?? [];
  if (!options.length) return null;
  const cost = (o: FreightOption) => o.totalPostageFee ?? o.logisticPrice;
  if (priority) {
    return [...options].sort((a, b) => maxDays(a.logisticAging) - maxDays(b.logisticAging) || cost(a) - cost(b))[0];
  }
  const inTime = options.filter((o) => maxDays(o.logisticAging) <= MAX_STANDARD_DAYS);
  return [...(inTime.length ? inTime : options)].sort((a, b) => cost(a) - cost(b))[0];
}

export interface CJOrderStatus {
  status: string; // CREATED, IN_CART, UNPAID, UNSHIPPED, SHIPPED, DELIVERED, CANCELLED...
  trackNumber: string | null;
  trackingUrl: string | null;
  logisticName: string | null;
}

// Estado de un pedido por nuestro número (el payment intent de Stripe); null si no existe
export async function getCJOrderStatus(orderNumber: string): Promise<CJOrderStatus | null> {
  try {
    const res = await fetch(`${BASE}/shopping/order/getOrderDetail?orderId=${encodeURIComponent(orderNumber)}`, {
      headers: headers(),
      cache: 'no-store',
    });
    const json = await res.json();
    if (!json?.result || !json.data) return null;
    return {
      status: String(json.data.orderStatus ?? ''),
      trackNumber: json.data.trackNumber || null,
      trackingUrl: json.data.trackingUrl || null,
      logisticName: json.data.logisticName || null,
    };
  } catch {
    return null;
  }
}

export type CheckoutQuote =
  | { status: 'ok'; cost: number; vid: string; shippingPerUnit: number; logisticName: string }
  | { status: 'unavailable'; reason: string }
  | { status: 'error'; reason: string };

// Antes de cobrar: coste actual, variante y flete real a España (referencia) en CJ.
// 'unavailable' = CJ no puede enviarlo; 'error' = CJ no respondió (reintentar).
export async function quoteForCheckout(pid: string, sku: string, quantity: number): Promise<CheckoutQuote> {
  try {
    const query = pid ? `pid=${encodeURIComponent(pid)}` : `productSku=${encodeURIComponent(sku)}`;
    const res = await fetch(`${BASE}/product/query?${query}`, { headers: headers() });
    const json = await res.json();
    if (!json?.result || !json.data) return { status: 'error', reason: `product/query ${json?.code} ${json?.message}` };
    const variants: (CJVariant & { variantSellPrice?: number })[] = json.data.variants ?? [];
    const variant = variants.find((v) => v.variantSku && v.variantSku === sku) ?? variants[0];
    if (!variant) return { status: 'unavailable', reason: 'sin variantes' };
    const cost = Number(variant.variantSellPrice) || Number(json.data.sellPrice) || 0;
    if (cost <= 0) return { status: 'error', reason: 'sin precio' };

    const logistic = await chooseLogistic(variant.vid, 'ES', quantity, false);
    if (!logistic) return { status: 'unavailable', reason: 'CJ no ofrece envío a España' };
    const total = logistic.totalPostageFee ?? logistic.logisticPrice;
    return { status: 'ok', cost, vid: variant.vid, shippingPerUnit: total / quantity, logisticName: logistic.logisticName };
  } catch (e) {
    return { status: 'error', reason: String(e) };
  }
}

export interface CJOrderInput {
  orderNumber: string; // máx. 50 caracteres
  pid: string;
  sku: string;
  quantity: number;
  priority: boolean;
  name: string;
  email: string;
  phone: string;
  address: {
    line1?: string | null;
    line2?: string | null;
    city?: string | null;
    state?: string | null;
    postal_code?: string | null;
    country?: string | null;
  };
}

function countryName(code: string): string {
  try {
    return new Intl.DisplayNames(['en'], { type: 'region' }).of(code) ?? code;
  } catch {
    return code;
  }
}

export async function createCJOrder(input: CJOrderInput) {
  const country = (input.address.country ?? '').toUpperCase();
  const vid = await resolveVariantId(input.pid, input.sku);
  if (!vid) throw new Error(`No se encontró la variante CJ (pid ${input.pid}, sku ${input.sku})`);

  const logistic = await chooseLogistic(vid, country, input.quantity, input.priority);
  if (!logistic) throw new Error(`CJ no ofrece envío a ${country} para la variante ${vid}`);

  const eu = EU_COUNTRIES.has(country);
  const body = {
    orderNumber: input.orderNumber.slice(0, 50),
    shippingCountryCode: country,
    shippingCountry: countryName(country),
    shippingProvince: input.address.state || input.address.city || '',
    shippingCity: input.address.city || '',
    shippingZip: input.address.postal_code || '',
    shippingAddress: input.address.line1 || '',
    shippingAddress2: input.address.line2 || '',
    shippingCustomerName: input.name.slice(0, 50),
    shippingPhone: (input.phone || '').slice(0, 20),
    email: (input.email || '').slice(0, 50),
    logisticName: logistic.logisticName,
    fromCountryCode: 'CN',
    payType: Number(process.env.CJ_PAY_TYPE) === 2 ? 2 : 3,
    isSandbox: process.env.CJ_SANDBOX === '1' ? 1 : 0,
    ...(eu ? { iossType: 3, iossNumber: 'CJ-IOSS' } : { iossType: 1 }),
    remark: 'Pedido web vnriasolutions.com',
    products: [{ vid, quantity: input.quantity }],
  };

  const res = await fetch(`${BASE}/shopping/order/createOrderV2`, {
    method: 'POST',
    headers: headers(),
    body: JSON.stringify(body),
  });
  const json = await res.json();
  if (!json?.result) {
    // Reintento de Stripe de un pedido que CJ ya creó: no es un error
    if (/ORDER_CODE_EXIST/i.test(String(json?.message))) {
      const existing = await getCJOrderStatus(body.orderNumber);
      return { cjOrderId: undefined, logisticName: existing?.logisticName ?? logistic.logisticName, postageUSD: undefined, productUSD: undefined, vid, duplicate: true };
    }
    throw new Error(`CJ rechazó el pedido: ${json?.code} ${json?.message}`);
  }
  return {
    cjOrderId: json.data?.orderId as string | undefined,
    logisticName: logistic.logisticName,
    postageUSD: json.data?.postageAmount as number | undefined,
    productUSD: json.data?.productAmount as number | undefined,
    vid,
  };
}
