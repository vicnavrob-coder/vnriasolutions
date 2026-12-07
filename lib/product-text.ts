// Limpieza y generación de textos de producto (los datos de CJ llegan con HTML,
// imágenes incrustadas y textos en inglés).
import { physicalProductCategories, PhysicalProductCategory } from '@/types/physical-product';

const ENTITIES: Record<string, string> = {
  '&nbsp;': ' ',
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#39;': "'",
};

export function stripHtml(input: string | undefined | null): string {
  if (!input) return '';
  return String(input)
    .replace(/<(script|style)[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<br\s*\/?>/gi, '. ')
    .replace(/<\/(p|li|div|h\d)>/gi, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, (e) => ENTITIES[e.toLowerCase()] ?? ' ')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/(\.\s*){2,}/g, '. ')
    .replace(/^[\s.]+|[\s.]+$/g, '')
    .trim();
}

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return `${cut.slice(0, cut.lastIndexOf(' ') > 40 ? cut.lastIndexOf(' ') : max).replace(/[,.;:\s-]+$/, '')}…`;
}

const CATEGORY_PITCH: Record<PhysicalProductCategory, string> = {
  // Frases genéricas: no deben prometer funciones concretas que el producto quizá no tenga
  audio: 'Pensado para disfrutar de tu música y tus llamadas',
  video: 'Ideal para streaming, clases y reuniones online',
  accesorios: 'Accesorio práctico para tu día a día',
  almacenamiento: 'Mantén tus cosas ordenadas y a mano',
  escritorio: 'Para un escritorio más cómodo y ordenado',
  carga: 'Para tener tus dispositivos siempre con batería',
  wearables: 'Tecnología práctica que llevas siempre contigo',
};

// Datos concretos detectados en el nombre/descripción original (inglés) → español
const SPEC_PATTERNS: [RegExp, string | ((m: RegExpMatchArray) => string)][] = [
  [
    /(\d+(?:\.\d+)?)\s*(?:inch|")/i,
    (m) =>
      /screen|display|monitor|watch|tablet|lcd|amoled/i.test(m.input ?? '')
        ? `pantalla de ${m[1]}"`
        : `tamaño de ${m[1]}"`,
  ],
  [/(\d{3,6})\s*mah/i, (m) => `batería de ${m[1]} mAh`],
  [/\b(\d{1,3})\s*w\b/i, (m) => `${m[1]} W de potencia`],
  [/\b(4k|2k|1080p|720p)\b/i, (m) => `resolución ${m[1].toUpperCase()}`],
  [/heart\s*rate/i, 'pulsómetro'],
  [/blood\s*oxygen|\bspo2\b/i, 'oxígeno en sangre'],
  [/\bsleep\b/i, 'modo para dormir'],
  [/\bcalling\b|\bcalls?\b/i, 'llamadas Bluetooth'],
  [/noise[\s-]*cancel|\banc\b|\benc\b/i, 'cancelación de ruido'],
  [/waterproof|water\s*resistant|\bip[5-8]\d\b/i, 'resistente al agua'],
  [/fast\s*charg|quick\s*charg|\bpd\b/i, 'carga rápida'],
  [/\bmagnetic\b|\bmagsafe\b/i, 'sujeción magnética'],
  [/\btype[-\s]?c\b|\busb[-\s]?c\b/i, 'USB-C'],
  [/\brgb\b/i, 'iluminación RGB'],
  [/\btouch\b/i, 'control táctil'],
  [/\bfoldable\b|\bfolding\b/i, 'plegable'],
  [/\bportable\b|\bmini\b/i, 'formato compacto'],
  [/\bbluetooth\s*5\.\d|\bbt\s*5\.\d/i, (m) => m[0].replace(/bt/i, 'Bluetooth')],
  [/\bwireless\b/i, 'conexión inalámbrica'],
  [/\bmicrophone\b|\bmic\b/i, 'micrófono integrado'],
  [/\bstereo\b|\bhifi\b|\bhi-fi\b|\bbass\b/i, 'sonido estéreo con buenos graves'],
  [/\bled\b|\blight\b/i, 'luz LED'],
];

export function detectSpecs(text: string, max = 4): string[] {
  const found: string[] = [];
  for (const [re, label] of SPEC_PATTERNS) {
    const m = text.match(re);
    if (!m) continue;
    const value = typeof label === 'function' ? label(m) : label;
    if (!found.includes(value)) found.push(value);
    if (found.length >= max) break;
  }
  return found;
}

function joinEs(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;
}

interface CopyInput {
  name: string;
  nameEn?: string;
  category: PhysicalProductCategory;
  features?: string[];
  shippingDays?: string;
  rawShort?: string;
  rawDescription?: string;
}

export function buildProductCopy({ name, nameEn, category, features = [], shippingDays = '7-15 días', rawShort, rawDescription }: CopyInput) {
  const pitch = CATEGORY_PITCH[category] ?? CATEGORY_PITCH.accesorios;
  const catName = physicalProductCategories[category]?.name ?? 'Accesorios';
  const featureText = features.slice(0, 3).map((f) => f.toLowerCase()).join(', ');
  const specs = detectSpecs(`${nameEn ?? ''} ${name} ${stripHtml(rawDescription).slice(0, 600)}`);
  const specText = specs.length ? `Incluye ${joinEs(specs)}.` : 'Envío gratis con seguimiento y pago seguro.';

  const cleanShort = stripHtml(rawShort);
  const shortDescription =
    cleanShort.length >= 30 && /[áéíóúñ]|\b(de|para|con|el|la)\b/i.test(cleanShort)
      ? truncate(cleanShort, 140)
      : `${pitch}. ${specText}`;

  const cleanLong = stripHtml(rawDescription);
  const description =
    cleanLong.length >= 80 && cleanLong !== stripHtml(name)
      ? truncate(cleanLong, 1200)
      : [
          `${name}.`,
          `${pitch}.`,
          specs.length ? `Incluye ${joinEs(specs)}.` : '',
          featureText ? `Características principales: ${featureText}.` : '',
          `Categoría: ${catName}. Envío gratis a España y Europa en ${shippingDays}, con seguimiento y pago seguro con Stripe.`,
        ]
          .filter(Boolean)
          .join(' ');

  return { shortDescription, description };
}
