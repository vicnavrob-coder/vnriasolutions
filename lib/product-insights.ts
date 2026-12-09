// Ficha "real" de un producto digital a partir de su contenido (solo servidor):
// índice de secciones, número de prompts, extensión y una muestra gratuita.
// Así la página de venta enseña lo que el cliente va a recibir de verdad.
import { marked } from 'marked';
import { readProductContent } from './product-content';

export interface ProductSection {
  title: string;
  items: string[]; // títulos de los elementos (prompts, plantillas, capítulos…)
}

export interface ProductInsights {
  intro: string;
  words: number;
  pages: number; // páginas A4 aproximadas al imprimir
  prompts: number; // bloques listos para copiar
  itemCount: number;
  sections: ProductSection[];
  sample: { title: string; html: string } | null;
}

const SKIP_SECTIONS = /^(índice|indice|cómo usar|como usar|antes de empezar)/i;

function stripMd(s: string): string {
  return s.replace(/\*\*|__|`/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').trim();
}

const cache = new Map<string, ProductInsights | null>();

export function getProductInsights(slug: string): ProductInsights | null {
  if (cache.has(slug)) return cache.get(slug)!;
  const md = readProductContent(slug);
  if (!md) {
    cache.set(slug, null);
    return null;
  }

  const lines = md.split(/\r?\n/);
  const sections: ProductSection[] = [];
  let current: ProductSection | null = null;
  let inCode = false;
  let prompts = 0;

  // Primer párrafo tras el título como introducción
  let intro = '';
  for (let i = 1; i < lines.length; i++) {
    const l = lines[i].trim();
    if (!l) continue;
    if (l.startsWith('#')) break;
    if (!l.startsWith('>') && !l.startsWith('---') && !l.startsWith('|')) {
      intro = stripMd(l);
      break;
    }
  }

  // Muestra: el primer elemento numerado de la primera sección de contenido
  let sampleStart = -1;
  let sampleEnd = -1;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith('```')) {
      if (!inCode) prompts++;
      inCode = !inCode;
      continue;
    }
    if (inCode) continue;

    const h2 = line.match(/^##\s+(.+)/);
    if (h2) {
      if (sampleStart >= 0 && sampleEnd < 0) sampleEnd = i;
      const title = stripMd(h2[1]);
      current = SKIP_SECTIONS.test(title) ? null : { title, items: [] };
      if (current) sections.push(current);
      continue;
    }
    const h3 = line.match(/^###\s+(.+)/);
    if (h3) {
      if (sampleStart >= 0 && sampleEnd < 0) sampleEnd = i;
      if (current) current.items.push(stripMd(h3[1]).replace(/^\d+\.\s*/, ''));
      if (sampleStart < 0 && /^###\s+\d+\./.test(line)) sampleStart = i;
    }
  }

  // Si no hay elementos numerados, la muestra es el primer bloque con un prompt
  // (encabezado ### o #### que contenga código) fuera de las secciones de guía
  if (sampleStart < 0) {
    let skip = true;
    let code = false;
    let headIdx = -1;
    for (let i = 0; i < lines.length && sampleStart < 0; i++) {
      const line = lines[i];
      if (line.trim().startsWith('```')) {
        code = !code;
        if (code && !skip && headIdx >= 0) sampleStart = headIdx;
        continue;
      }
      if (code) continue;
      const h2 = line.match(/^##\s+(.+)/);
      if (h2) { skip = SKIP_SECTIONS.test(stripMd(h2[1])); headIdx = -1; continue; }
      if (/^#{3,4}\s+/.test(line)) headIdx = i;
    }
    if (sampleStart >= 0) {
      const level = (lines[sampleStart].match(/^#+/) || ['###'])[0].length;
      sampleEnd = lines.length;
      let c = false;
      for (let i = sampleStart + 1; i < lines.length; i++) {
        if (lines[i].trim().startsWith('```')) c = !c;
        const m = !c && lines[i].match(/^(#+)\s/);
        if (m && m[1].length <= level) { sampleEnd = i; break; }
      }
    }
  }

  let sample: ProductInsights['sample'] = null;
  if (sampleStart >= 0) {
    const block = lines.slice(sampleStart, Math.min(sampleEnd > sampleStart ? sampleEnd : lines.length, sampleStart + 60));
    const title = stripMd(block[0].replace(/^#+\s+/, '')).replace(/^\d+\.\s*/, '');
    sample = { title, html: marked.parse(block.slice(1).join('\n'), { async: false }) as string };
  }

  const words = md.split(/\s+/).filter(Boolean).length;
  const filtered = sections.filter((s) => s.items.length > 0 || sections.length < 4);
  const result: ProductInsights = {
    intro,
    words,
    pages: Math.max(1, Math.round(words / 380)),
    prompts,
    itemCount: filtered.reduce((n, s) => n + s.items.length, 0),
    sections: filtered,
    sample,
  };
  cache.set(slug, result);
  return result;
}
