import fs from 'fs';
import path from 'path';
import { Marked, type Tokens } from 'marked';
import { SITE_URL } from './blog';

export interface TocItem {
  id: string;
  text: string;
}

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/<[^>]+>/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 80);
}

function stripInline(text: string): string {
  return text.replace(/\*\*|__|\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();
}

// Lee content/<slug>.md
export function readArticleMarkdown(slug: string): string | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return fs.readFileSync(path.join(process.cwd(), 'content', `${slug}.md`), 'utf-8');
  } catch {
    return null;
  }
}

export function renderArticle(markdown: string): { html: string; toc: TocItem[] } {
  // Quitamos el H1 (la página ya lo pinta) y un posible bloque front-matter
  const source = markdown.replace(/\r\n?/g, '\n').replace(/^---[\s\S]*?---\n/, '').replace(/^# .*\n/, '');

  const toc: TocItem[] = [];
  const usedIds = new Set<string>();

  const marked = new Marked({
    gfm: true,
    renderer: {
      heading({ tokens, depth, text }: Tokens.Heading) {
        const inner = this.parser.parseInline(tokens);
        let id = slugifyHeading(stripInline(text)) || `seccion-${usedIds.size + 1}`;
        while (usedIds.has(id)) id = `${id}-2`;
        usedIds.add(id);
        if (depth === 2) toc.push({ id, text: stripInline(text) });
        return `<h${depth} id="${id}">${inner}</h${depth}>\n`;
      },
      link({ href, title, tokens }: Tokens.Link) {
        const inner = this.parser.parseInline(tokens);
        let url = href;
        if (url.startsWith(SITE_URL)) url = url.slice(SITE_URL.length) || '/';
        const isExternal = /^https?:\/\//.test(url);
        const titleAttr = title ? ` title="${title}"` : '';
        const rel = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${url}"${titleAttr}${rel}>${inner}</a>`;
      },
    },
  });

  let html = marked.parse(source, { async: false }) as string;

  // Tablas con scroll horizontal en móvil
  html = html.replace(/<table>/g, '<div class="table-wrap"><table>').replace(/<\/table>/g, '</table></div>');

  return { html, toc };
}
