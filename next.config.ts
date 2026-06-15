import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./lib/i18n/request.ts');

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      // Local Strapi during development
      { protocol: 'http', hostname: 'localhost', port: '1337' },
      // Strapi Cloud — covers any project's media subdomain
      // (e.g. innovative-bear-01bb79eefb.media.strapiapp.com)
      { protocol: 'https', hostname: '**.media.strapiapp.com' },
      // Add other production Strapi hosts here if you self-host or use a custom domain
      // YouTube thumbnails
      { protocol: 'https', hostname: 'img.youtube.com' },
    ],
    // Allow SVGs (the brand logo is SVG). Safe because Strapi is our own trusted source.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    // Cache optimized images for 30 days (default is 60 seconds)
    minimumCacheTTL: 2592000,
    qualities: [65, 75],
  },

  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            // Allow the site to be embedded in iframes from any origin.
            // This is needed for Strapi's preview panel (which is behind auth).
            // X-Frame-Options is intentionally omitted — it only supports DENY/SAMEORIGIN,
            // and frame-ancestors in CSP fully supersedes it in all modern browsers.
            key: 'Content-Security-Policy',
            value: 'frame-ancestors *',
          },
        ],
      },
      {
        // Cache static Next.js assets (JS/CSS chunks) for 1 year — they have content hashes in filenames
        source: '/_next/static/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }],
      },
      {
        // Cache Next.js optimized images for 30 days
        source: '/_next/image/:path*',
        headers: [{ key: 'Cache-Control', value: 'public, max-age=2592000, stale-while-revalidate=86400' }],
      },
    ];
  },
};

export default withNextIntl(nextConfig);
