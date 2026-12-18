/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server Actions are enabled by default in Next.js 14
  async headers() {
    return ['/pedido', '/descarga', '/api/descarga'].map(source => ({
      source,
      headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }],
    }));
  },
  experimental: {
    // El contenido cifrado de los productos se lee con fs en la página de descarga
    outputFileTracingIncludes: {
      '/descarga': ['./content/productos/*.enc'],
      '/api/descarga': ['./content/productos/*.enc'],
      '/api/checkout': ['./content/productos/*.enc'],
      '/api/health/productos': ['./content/productos/*.enc'],
      '/api/suscribir': ['./content/productos/kit-gratis.md.enc'],
      '/kit-gratis': ['./content/productos/kit-gratis.md.enc'],
    },
  },
  // Páginas HTML antiguas: las de venta de productos retirados y las legales
  // obsoletas se redirigen a sus equivalentes actuales
  async redirects() {
    return [
      { source: '/tienda/accesorios/:path*', destination: '/tienda', permanent: true },
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/privacy-policy.html', destination: '/legal/privacidad', permanent: true },
      { source: '/faq.html', destination: '/faq', permanent: true },
      { source: '/mega-bundle.html', destination: '/tienda', permanent: true },
      { source: '/bundle-premium.html', destination: '/tienda/producto/150-prompts-premium', permanent: true },
      { source: '/cursos/:path*', destination: '/tienda', permanent: true },
      { source: '/ofertas/:path*', destination: '/tienda', permanent: true },
      { source: '/gracias-compra.html', destination: '/tienda', permanent: true },
      { source: '/gracias-bundle.html', destination: '/tienda', permanent: true },
      { source: '/gracias-curso.html', destination: '/tienda', permanent: true },
      { source: '/gracias-megabundle.html', destination: '/tienda', permanent: true },
      { source: '/casos-exito.html', destination: '/tienda', permanent: true },
      { source: '/referidos.html', destination: '/tienda', permanent: true },
      { source: '/sobre-nosotros.html', destination: '/', permanent: true },
      // Blog antiguo en HTML → artículos del blog nuevo (mismo contenido, actualizado)
      { source: '/blog/index.html', destination: '/blog', permanent: true },
      { source: '/blog/tutorial-claude-espanol.html', destination: '/blog/tutorial-claude-espanol-guia-completa-2026', permanent: true },
      { source: '/blog/:slug(automatizar-emails-chatgpt-2026|automatizar-negocio-chatgpt-2026|chatgpt-para-marketing-2026|chatgpt-para-programadores-2026|crear-contenido-ia-2026|ganar-dinero-con-ia-2026|mejores-prompts-chatgpt-2026|mejores-prompts-negocios-2026).html', destination: '/blog/:slug', permanent: true },
      // Páginas duplicadas o fuera de tema → su equivalente actual (evita canibalizar keywords)
      { source: '/comparadores/chatgpt-vs-claude-2026.html', destination: '/blog/chatgpt-vs-claude-comparativa-2026', permanent: true },
      { source: '/recursos/comparativa-ias-2026.html', destination: '/blog/chatgpt-vs-claude-comparativa-2026', permanent: true },
      { source: '/herramientas/mejores-ia-gratis-2026.html', destination: '/blog/mejores-herramientas-ia-gratis-2026', permanent: true },
      { source: '/herramientas-ia.html', destination: '/blog/mejores-herramientas-ia-gratis-2026', permanent: true },
      { source: '/tutoriales/claude-programacion-2026.html', destination: '/blog/claude-programacion-tutorial-2026', permanent: true },
      { source: '/comparadores/:path*', destination: '/blog', permanent: true },
      { source: '/recursos/guia-prompts-basicos.html', destination: '/kit-gratis', permanent: true },
      { source: '/recursos/:path*', destination: '/kit-gratis', permanent: true },
      { source: '/recursos.html', destination: '/kit-gratis', permanent: true },
      // Enlaces internos rotos de las páginas antiguas
      { source: '/affiliate-disclosure', destination: '/affiliate-disclosure.html', permanent: true },
      { source: '/privacy-policy', destination: '/legal/privacidad', permanent: true },
      { source: '/terminos', destination: '/legal/condiciones', permanent: true },
      { source: '/comparadores', destination: '/blog', permanent: true },
      { source: '/herramientas', destination: '/blog', permanent: true },
      { source: '/tutoriales', destination: '/blog', permanent: true },
      { source: '/productos/:slug(50-prompts|50-prompts-chatgpt)', destination: '/tienda/producto/50-prompts-chatgpt-basicos', permanent: true },
      { source: '/productos/:path*', destination: '/tienda', permanent: true },
    ];
  },
}

module.exports = nextConfig
