import { ImageResponse } from 'next/og';
import { articles, getArticle } from '@/lib/blog';

// Imagen para compartir (Open Graph / X / Discover), generada en el build para cada artículo
export const alt = 'VNR IA Solutions';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// edge: con el runtime de Node, @vercel/og falla al compilar en Windows (ruta de la fuente)
export const runtime = 'edge';

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

const ACCENT: Record<string, string> = {
  Comparativas: '#2563eb',
  Tutoriales: '#059669',
  Recursos: '#7c3aed',
};

export default function Image({ params }: { params: { slug: string } }) {
  const a = getArticle(params.slug);
  const title = a?.title ?? 'VNR IA Solutions';
  const category = a?.category ?? 'Blog';
  const accent = ACCENT[category] ?? '#4f46e5';
  const fontSize = title.length > 48 ? 62 : 72;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #ffffff 0%, #f1f5f9 100%)',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 14,
              background: '#4f46e5',
              color: 'white',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            V
          </div>
          <div style={{ fontSize: 30, fontWeight: 700, color: '#0f172a' }}>VNR IA Solutions</div>
          <div
            style={{
              marginLeft: 'auto',
              fontSize: 24,
              fontWeight: 700,
              color: accent,
              border: `3px solid ${accent}`,
              borderRadius: 999,
              padding: '6px 22px',
            }}
          >
            {category}
          </div>
        </div>

        <div style={{ display: 'flex', fontSize, fontWeight: 800, color: '#0f172a', lineHeight: 1.12, letterSpacing: -1 }}>
          {title}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 26, color: '#475569' }}>
          <div style={{ display: 'flex' }}>Guías de IA en español · prompts listos para copiar</div>
          <div style={{ display: 'flex', fontWeight: 700, color: '#4f46e5' }}>vnriasolutions.com</div>
        </div>
        <div style={{ position: 'absolute', left: 0, bottom: 0, width: 1200, height: 12, background: accent, display: 'flex' }} />
      </div>
    ),
    size
  );
}
