/** @type {import('next').NextConfig} */
const nextConfig = {
  // Remove ignoreBuildErrors for production safety
  // typescript: {
  //   ignoreBuildErrors: true,
  // },
  images: {
    qualities: [75, 85, 90],
    deviceSizes: [390, 640, 768, 1024, 1280, 1440, 1680, 1920],
  },
  
  // Security Headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on'
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload'
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN'
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff'
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block'
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin'
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()'
          },
          {
            key: 'Content-Security-Policy',
            value: [
              "default-src 'self'",
              "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://va.vercel-scripts.com",
              "style-src 'self' 'unsafe-inline'",
              "img-src 'self' data: blob: https:",
              "media-src 'self'",
              "font-src 'self' data:",
              "connect-src 'self' https://vitals.vercel-insights.com https://va.vercel-scripts.com",
              "frame-ancestors 'self'",
              "base-uri 'self'",
              "form-action 'self'",
            ].join('; ')
          }
        ]
      }
    ]
  },

  // Redirect HTTP to HTTPS
  async redirects() {
    return [
      { source: '/about', destination: '/studio', permanent: true },
      { source: '/services', destination: '/studio', permanent: true },
      { source: '/projects', destination: '/works', permanent: true },
    ]
  },
}

export default nextConfig
