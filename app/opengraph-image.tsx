import { ImageResponse } from 'next/og';

// Imagen por defecto para compartir la web (portada, tienda, etc.)
export const alt = 'VNR IA Solutions: guías de IA en español y prompts listos para copiar';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
// edge: con el runtime de Node, @vercel/og falla al compilar en Windows (ruta de la fuente)
export const runtime = 'edge';

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: '72px',
          background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
          color: 'white',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 40 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: 'white',
              color: '#4f46e5',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 42,
              fontWeight: 800,
            }}
          >
            V
          </div>
          <div style={{ fontSize: 40, fontWeight: 700 }}>VNR IA Solutions</div>
        </div>
        <div style={{ display: 'flex', fontSize: 76, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1 }}>
          Domina la IA en español
        </div>
        <div style={{ display: 'flex', fontSize: 34, marginTop: 28, color: '#e0e7ff' }}>
          Guías de ChatGPT y Claude, comparativas y prompts listos para copiar
        </div>
      </div>
    ),
    size
  );
}
