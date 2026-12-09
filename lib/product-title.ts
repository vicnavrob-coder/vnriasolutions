// Títulos y características en español para productos de CJ.
//
// Antes se traducía palabra a palabra ("Outdoor Portátil Bluetooth Altavoz",
// "For I Phone For S Amsung") y se rellenaban las características con datos del
// servicio que la ficha ya muestra. Ahora:
//   título = tipo de producto en español + cifras clave + "con …" (máx. ~70 car.)
//   características = solo datos detectados en el producto (sin relleno).

// Errores típicos de CJ: palabras partidas con espacios
const FIXES: [RegExp, string][] = [
  [/\bI\s+Phone\b/gi, 'iPhone'],
  [/\bS\s+Amsung\b/gi, 'Samsung'],
  [/\bP\s+Orts\b/gi, 'Ports'],
  [/\bJ\s+ump\b/gi, 'Jump'],
  [/\b(\d)\s+(0{3,5})\s*mah/gi, '$1$2mAh'], // "1 00000mAh"
  [/\s{2,}/g, ' '],
];

export function normalizeCJName(nameEn: string): string {
  let s = nameEn || '';
  for (const [re, to] of FIXES) s = s.replace(re, to);
  return s.trim();
}

// Tipo de producto: del más específico al más general (el primero que encaja gana)
const TYPE_RULES: [RegExp, string][] = [
  // Accesorios "para X": antes que X para no confundirlos con el propio producto
  [/clean(ing|er)[\w\s-]*(pen|kit|brush)|(pen|kit|brush)[\w\s-]*clean/i, 'Kit de limpieza para auriculares'],
  [/\b(pouch|storage\s*bag|organi[sz]er)\b/i, 'Organizador de cables y accesorios'],
  [/\b(case|cover)\b(?![\w\s-]*charging\s*case)/i, 'Funda'],
  [/karaoke/i, 'Máquina de karaoke'],
  [/sound\s*bar|soundbar/i, 'Barra de sonido'],
  [/drawing\s*(board|tablet|pad)|graphics?\s*tablet|digital\s*tablet/i, 'Tableta gráfica'],
  [/floor\s*lamp|corner\s*light/i, 'Lámpara de pie LED'],
  [/desk\s*lamp|table\s*lamp/i, 'Lámpara de escritorio'],
  [/\blamp\b/i, 'Lámpara LED'],
  [/ring\s*light/i, 'Aro de luz'],
  [/clock[\w\s-]*speaker|speaker[\w\s-]*clock/i, 'Altavoz Bluetooth con reloj'],
  [/bedside[\w\s-]*speaker/i, 'Altavoz de mesita'],
  [/\bspeaker\b/i, 'Altavoz Bluetooth'],
  [/bone\s*conduction/i, 'Auriculares de conducción ósea'],
  [/open[\s-]*ear/i, 'Auriculares abiertos'],
  [/translat(ion|or)[^,]*(earbuds?|headphones?|earphones?)/i, 'Auriculares traductores con IA'],
  [/power\s*strip/i, 'Regleta USB'],
  [/night\s*light/i, 'Luz nocturna'],
  [/\bfan\b/i, 'Ventilador USB'],
  [/alarm\s*clock/i, 'Despertador digital'],
  [/\b(earbuds?|tws)\b/i, 'Auriculares inalámbricos'],
  [/(wireless|bluetooth)[\w\s-]*(headphones?|earphones?)/i, 'Auriculares inalámbricos'],
  [/\b(headphones?|earphones?)\b/i, 'Auriculares'],
  [/\bheadset\b/i, 'Cascos'],
  [/gopro[\w\s-]*battery|battery[\w\s-]*gopro/i, 'Batería para GoPro'],
  [/power\s*bank|powerbank|portable\s*charger|battery\s*pack/i, 'Batería externa'],
  [/\bin-?car\b|\bcar\s*charg/i, 'Cargador de coche'],
  [/controller[\w\s-]*charg|charg[\w\s-]*controller/i, 'Base de carga para mandos'],
  [/wireless\s*charg/i, 'Cargador inalámbrico'],
  [/\bcharger\b|\badapter\b/i, 'Cargador'],
  [/\bcable\b/i, 'Cable'],
  [/smart\s*watch|smartwatch/i, 'Smartwatch'],
  [/mechanical[\w\s-]*keyboard/i, 'Teclado mecánico'],
  [/\bkeyboard\b/i, 'Teclado'],
  [/\bmouse\b|\bmice\b/i, 'Ratón'],
  [/onvif|surveillance|security\s*camera|(outdoor|wifi)[\w\s-]*(camera|webcam)/i, 'Cámara de vigilancia'],
  [/\bwebcam\b|web\s*camera/i, 'Webcam'],
  [/\bcamera\b/i, 'Cámara'],
  [/\bmicrophone\b|\bmic\b/i, 'Micrófono'],
  [/\btripod\b/i, 'Trípode'],
  [/\b(stand|holder|bracket|mount)\b/i, 'Soporte'],
  [/\bwatch\b|\bclock\b/i, 'Reloj digital'],
];

// Cifras que van justo detrás del tipo
const NUMBER_RULES: [RegExp, (m: RegExpMatchArray) => string][] = [
  [/(\d{3,6})\s*mah/i, (m) => `${m[1]} mAh`],
  [/\b(\d{1,3})\s*w\b/i, (m) => `${m[1]} W`],
  [/\b(4k|2k|1440p|1080p|720p)\b/i, (m) => m[1].toUpperCase()],
];

// Rasgos: [patrón, texto para el título "con …", texto para la lista de características]
// tipo: el rasgo no se repite si ya forma parte del tipo de producto
const TRAIT_RULES: { re: RegExp; title: string; feature: string; skipIfType?: RegExp; skipIfName?: RegExp }[] = [
  { re: /noise[\s-]*(cancel|reduc)|\banc\b|\benc\b/i, title: 'cancelación de ruido', feature: 'Cancelación de ruido' },
  { re: /low\s*latency/i, title: 'baja latencia', feature: 'Baja latencia: ideal para juegos y vídeos' },
  { re: /night\s*vision|infrared/i, title: 'visión nocturna', feature: 'Visión nocturna' },
  { re: /auto[\s-]*focus/i, title: 'enfoque automático', feature: 'Enfoque automático' },
  { re: /fill\s*light/i, title: 'luz de relleno', feature: 'Luz de relleno regulable' },
  { re: /ear[\s-]*hook/i, title: 'gancho de oreja', feature: 'Gancho de oreja: no se caen al correr' },
  { re: /\bsports?\b|workout|running/i, title: 'uso deportivo', feature: 'Pensados para hacer deporte' },
  { re: /(\d)\s*(?:wireless\s*)?microphones/i, title: '$1 micrófonos inalámbricos', feature: '$1 micrófonos inalámbricos incluidos' },
  { re: /\bmicrophone\b|\bmic\b/i, title: 'micrófono', feature: 'Micrófono integrado', skipIfType: /micrófono|karaoke/i },
  { re: /subwoofer/i, title: 'subwoofer', feature: 'Subwoofer para graves potentes' },
  { re: /magsafe|magnetic/i, title: 'sujeción magnética', feature: 'Sujeción magnética (compatible MagSafe)' },
  { re: /wireless\s*charg/i, title: 'carga inalámbrica', feature: 'Carga inalámbrica', skipIfType: /inalámbrico/i },
  { re: /(digital|led|lcd)\s*display|display/i, title: 'pantalla', feature: 'Pantalla con nivel de batería', skipIfType: /reloj/i },
  { re: /(\d)\s*-?\s*ports?\b/i, title: '$1 puertos', feature: '$1 puertos: carga varios dispositivos a la vez' },
  { re: /\btype[-\s]?c\b|\busb[-\s]?c\b/i, title: 'USB-C', feature: 'Conexión USB-C' },
  { re: /music\s*sync/i, title: 'sincronización con la música', feature: 'Las luces se sincronizan con la música' },
  { re: /\bapp\b/i, title: 'control por app', feature: 'Control desde el móvil con app' },
  { re: /\bremote\b/i, title: 'mando a distancia', feature: 'Mando a distancia incluido' },
  { re: /\brgb\b/i, title: 'luz RGB', feature: 'Iluminación RGB' },
  { re: /fast[\s-]*charg|quick\s*charg|\bpd\b/i, title: 'carga rápida', feature: 'Carga rápida' },
  { re: /waterproof|water\s*resistant|\bip[5-8]\d\b/i, title: 'resistencia al agua', feature: 'Resistente al agua' },
  { re: /cold\s*resistant/i, title: 'resistencia al frío', feature: 'Funciona también con frío' },
  { re: /auto(matic)?\s*power\s*off|full\s*charge/i, title: 'apagado automático', feature: 'Corta la carga al llegar al 100%' },
  { re: /\bbluetooth\b/i, title: 'Bluetooth', feature: 'Conexión Bluetooth', skipIfType: /bluetooth/i },
  { re: /\bwireless\b/i, title: 'conexión inalámbrica', feature: 'Sin cables', skipIfType: /inalámbric/i, skipIfName: /bluetooth|wireless\s*charg/i },
  { re: /\bportable\b|\bcompact\b|\bmini\b|\bpocket\b/i, title: 'diseño compacto', feature: 'Compacto y fácil de llevar' },
  { re: /\bfoldable\b|\bfolding\b/i, title: 'diseño plegable', feature: 'Plegable' },
];

// Calificativos (invariables en género) que se pegan al tipo: "Cable retráctil 3 en 1"
const QUALIFIER_RULES: [RegExp, string][] = [
  [/(\d)[\s-]*in[\s-]*1\b/i, '$1 en 1'],
  [/one[\s-]*(?:to|for)[\s-]*(two|three|four)/i, 'multiconector'],
  [/retractable/i, 'retráctil'],
  [/braided/i, 'trenzado'],
  [/\b(\d{2,3})\s*cm\b/i, 'de $1 cm'],
  [/neckband/i, 'de cuello'],
  [/clip[\s-]*on/i, 'de clip'],
  [/\bsleep(ing)?\b/i, 'para dormir'],
  [/\bgaming\b/i, 'para gaming'],
  [/\bbusiness\b/i, 'para llamadas'],
];

// Compatibilidad: va al final del título ("para iPhone")
const COMPAT_RULES: [RegExp, string][] = [
  [/gopro\s*hero\s*((?:\d{1,2}\s*)+)/i, 'Hero $1'],
  [/iphone/i, 'para iPhone'],
  [/\b(ns|switch)\b[\w\s-]*controller/i, 'de Nintendo Switch'],
  [/\b(pc|tv)\b[\w\s,]*\b(pc|tv)\b/i, 'para PC y TV'],
];

// El producto es lo que va antes de "for/with" ("Cleaning Pen For Airpods" es un
// kit de limpieza, no unos auriculares); si ahí no hay tipo, se mira el nombre entero
function detectType(name: string): string | null {
  const head = name.split(/\b(?:for|with|compatible)\b/i)[0];
  // Lo que va tras "with" es un extra ("Garment Steamer With Wireless Charging"), nunca el tipo
  const withoutExtras = name.split(/\bwith\b/i)[0];
  for (const text of [head, withoutExtras]) {
    for (const [re, type] of TYPE_RULES) if (re.test(text)) return type;
  }
  return null;
}

function fill(template: string, m: RegExpMatchArray): string {
  return template.replace('$1', m[1] ?? '');
}

function joinEs(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} y ${items[items.length - 1]}`;
}

const MAX_TITLE = 70;

export function spanishTitle(nameEn: string): string {
  const name = normalizeCJName(nameEn);
  const type = detectType(name);
  // Sin tipo reconocido: nombre original limpio y recortado (mejor inglés correcto que espanglish)
  if (!type) return name.length > MAX_TITLE ? `${name.slice(0, name.lastIndexOf(' ', MAX_TITLE))}` : name;

  const numbers: string[] = [];
  for (const [re, f] of NUMBER_RULES) {
    const m = name.match(re);
    if (m) numbers.push(f(m));
  }

  let compat = '';
  for (const [re, t] of COMPAT_RULES) {
    const m = name.match(re);
    if (m) {
      compat = fill(t, m).replace(/\s+/g, ' ').trim();
      if (/^Hero /.test(compat)) compat = compat.replace(/(\d+)\s+(?=\d)/g, '$1/');
      break;
    }
  }

  const pack = name.match(/\b(\d+)\s*(?:pcs|pack|pieces)\b/i);
  const traits: string[] = [];
  for (const t of TRAIT_RULES) {
    if (t.skipIfType && t.skipIfType.test(type)) continue;
    if (t.skipIfName && t.skipIfName.test(name)) continue;
    const m = name.match(t.re);
    if (m) traits.push(fill(t.title, m));
  }

  // Calificativos invariables que van pegados al tipo y distinguen productos parecidos
  const qualifiers: string[] = [];
  for (const [re, q] of QUALIFIER_RULES) {
    if (qualifiers.length >= 2) break;
    const m = name.match(re);
    if (m && !type.toLowerCase().includes(q.toLowerCase())) qualifiers.push(fill(q, m));
  }

  const base = [type, ...qualifiers, ...numbers, compat].filter(Boolean).join(' ');
  const suffix = pack && Number(pack[1]) > 1 ? ` (pack de ${pack[1]})` : '';
  // Añadir rasgos mientras quepan
  let chosen: string[] = [];
  for (const t of traits) {
    const candidate = [...chosen, t];
    if (`${base} con ${joinEs(candidate)}${suffix}`.length > MAX_TITLE) break;
    chosen = candidate;
  }
  // Si el tipo ya lleva "con" (Altavoz … con reloj), se encadena con "y"
  const link = / con /.test(type) && !numbers.length && !compat ? ' y ' : ' con ';
  return `${base}${chosen.length ? `${link}${joinEs(chosen)}` : ''}${suffix}`;
}

// Características reales del producto (sin relleno con datos del servicio)
export function productFeatures(nameEn: string, description = '', max = 5): string[] {
  const name = normalizeCJName(nameEn);
  const text = `${name} ${description.replace(/<[^>]+>/g, ' ').slice(0, 1500)}`;
  const type = detectType(name) ?? '';
  const out: string[] = [];
  for (const [re, f] of NUMBER_RULES) {
    const m = name.match(re);
    if (!m) continue;
    const v = f(m);
    if (v.endsWith('mAh')) out.push(`Capacidad de ${v}`);
    else if (v.endsWith(' W')) out.push(`Potencia de ${v}`);
    else out.push(`Resolución ${v}`);
  }
  for (const t of TRAIT_RULES) {
    if (t.skipIfType && t.skipIfType.test(type)) continue;
    if (t.skipIfName && t.skipIfName.test(name)) continue;
    // Datos del nombre siempre; de la descripción solo rasgos inequívocos
    const m = name.match(t.re) ?? (t.re.source.includes('\\d') ? null : text.match(t.re));
    if (m) {
      const f = fill(t.feature, m);
      if (!out.includes(f)) out.push(f);
    }
    if (out.length >= max) break;
  }
  return out.slice(0, max);
}
