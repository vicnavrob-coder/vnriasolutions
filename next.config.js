/** @type {import('next').NextConfig} */
const nextConfig = {
  // Server Actions are enabled by default in Next.js 14
  experimental: {
    // El contenido cifrado de los productos se lee con fs en la página de descarga
    outputFileTracingIncludes: {
      '/descarga': ['./content/productos/*.enc'],
      '/api/descarga': ['./content/productos/*.enc'],
      '/api/checkout': ['./content/productos/*.enc'],
      '/api/health/productos': ['./content/productos/*.enc'],
      '/kit-gratis': ['./content/productos/kit-gratis.md.enc'],
    },
  },
  // Páginas HTML antiguas: las de venta de productos retirados y las legales
  // obsoletas se redirigen a sus equivalentes actuales
  async redirects() {
    return [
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
