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
    ];
  },
};

export default withNextIntl(nextConfig);
