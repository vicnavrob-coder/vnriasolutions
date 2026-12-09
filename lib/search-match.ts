// Búsqueda tolerante a acentos y mayúsculas, con puntuación por campo.
import type { SearchDoc } from './search-index';

export function norm(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

const STOP = new Set(['de', 'la', 'el', 'los', 'las', 'para', 'con', 'en', 'y', 'a', 'un', 'una', 'por', 'del', 'que', 'mi', 'como']);

export interface PreparedDoc extends SearchDoc {
  _t: string;
  _k: string;
  _d: string;
  _b: string;
}

export function prepare(docs: SearchDoc[]): PreparedDoc[] {
  return docs.map((d) => ({ ...d, _t: norm(d.title), _k: norm(d.keywords), _d: norm(d.description), _b: norm(d.body) }));
}

export function search(docs: PreparedDoc[], query: string, limit = 50): PreparedDoc[] {
  const terms = norm(query)
    .split(/[^a-z0-9ñ]+/)
    .filter((t) => t.length > 1 && !STOP.has(t));
  if (terms.length === 0) return [];

  const scored: { d: PreparedDoc; s: number }[] = [];
  for (const d of docs) {
    let score = 0;
    let matched = 0;
    for (const t of terms) {
      // Admite plurales y variantes simples (examen/exámenes, prompt/prompts)
      const stem = t.length > 4 ? t.replace(/(es|s)$/, '') : t;
      let s = 0;
      if (d._t.includes(stem)) s += 10;
      if (d._k.includes(stem)) s += 6;
      if (d._d.includes(stem)) s += 3;
      if (d._b.includes(stem)) s += 1 + Math.min(3, d._b.split(stem).length - 2);
      if (s > 0) matched++;
      score += s;
    }
    if (matched === 0) continue;
    // Prioriza resultados que contienen todas las palabras
    score *= matched / terms.length;
    if (matched === terms.length) score += 5;
    scored.push({ d, s: score });
  }
  return scored.sort((a, b) => b.s - a.s).slice(0, limit).map((x) => x.d);
}
