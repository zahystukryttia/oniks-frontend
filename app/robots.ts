import type { MetadataRoute } from 'next';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://structurasafe.com').replace(/\/$/, '');

// Query-string URLs must stay crawlable: optimized images are served from
// /_next/image?url=…. Filtered/paginated blog variants are already kept out of the
// index by `noindex` and a canonical in the blog page metadata.
const robots = (): MetadataRoute.Robots => ({
  rules: {
    userAgent: '*',
    allow: '/',
  },
  sitemap: `${SITE_URL}/sitemap.xml`,
});

export default robots;
