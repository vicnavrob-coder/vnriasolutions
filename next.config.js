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
    },
  },
}

module.exports = nextConfig
