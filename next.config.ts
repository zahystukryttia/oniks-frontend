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
    // Cap the largest generated image variant at 1920px. The default includes
    // 2048 and 3840, which made full-bleed images (e.g. the priority Hero
    // background) download multi-MB 4K assets and hurt LCP. 1920 is plenty for
    // full-screen retina layouts at q65–75.
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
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
