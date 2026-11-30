/** @type {import('next').NextConfig} */
const nextConfig = {
  async rewrites() {
    return [
      // Serve static HTML landing page at root
      {
        source: '/',
        destination: '/index.html',
      },
      // Serve static HTML articles
      {
        source: '/comparadores/:path*',
        destination: '/comparadores/:path*',
      },
      {
        source: '/tutoriales/:path*',
        destination: '/tutoriales/:path*',
      },
      {
        source: '/herramientas/:path*',
        destination: '/herramientas/:path*',
      },
      {
        source: '/blog/:path*.html',
        destination: '/blog/:path*.html',
      },
    ]
  },
}

module.exports = nextConfig
