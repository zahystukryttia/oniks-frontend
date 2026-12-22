import type { MetadataRoute } from 'next';

import { routing } from '@/lib/i18n/routing';
import { getGlobal, getSitemapEntries } from '@/lib/strapi/strapi.api';

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://structurasafe.com').replace(/\/$/, '');
const BLOG_SLUG = 'blog';

// The webhook's tag revalidation did not refresh this prerendered route, so also rebuild it hourly.
export const revalidate = 3600;

type TLocalizedUrl = {
  // Strapi 5 keeps the same documentId across locales, so it pairs translations
  // even though their slugs differ (e.g. /kontakty ↔ /en/contacts).
  key: string;
  locale: string;
  url: string;
  lastModified: string;
};

const toAbsoluteUrl = (locale: string, path: string): string => {
  const prefix = locale === routing.defaultLocale ? '' : `/${locale}`;

  return `${SITE_URL}${prefix}${path}` || SITE_URL;
};

const getLocaleUrls = async (locale: string): Promise<TLocalizedUrl[]> => {
  const [global, pages, shelters, articles] = await Promise.all([
    getGlobal({ locale }),
    getSitemapEntries({ collection: 'pages', locale }),
    getSitemapEntries({ collection: 'shelter-types', locale }),
    getSitemapEntries({ collection: 'articles', locale }),
  ]);

  const toUrls = (entries: typeof pages, getPath: (slug: string) => string | null): TLocalizedUrl[] =>
    entries.flatMap(({ documentId, slug, updatedAt, seo }) => {
      const path = getPath(slug);

      if (path === null || seo?.preventIndexing) return [];

      return [{ key: documentId, locale, url: toAbsoluteUrl(locale, path), lastModified: updatedAt }];
    });

  return [
    // The home page is served from the locale root, not from its own slug.
    ...toUrls(pages, (slug) => (slug === global.homeSlug ? '' : `/${slug}`)),
    ...toUrls(shelters, (slug) => (global.shelterListingSlug ? `/${global.shelterListingSlug}/${slug}` : null)),
    ...toUrls(articles, (slug) => `/${BLOG_SLUG}/${slug}`),
  ];
};

const sitemap = async (): Promise<MetadataRoute.Sitemap> => {
  const urls = (await Promise.all(routing.locales.map(getLocaleUrls))).flat();

  const translations = new Map<string, Record<string, string>>();
  for (const { key, locale, url } of urls) {
    translations.set(key, { ...translations.get(key), [locale]: url });
  }

  return urls.map(({ key, url, lastModified }) => ({
    url,
    lastModified,
    alternates: { languages: translations.get(key) },
  }));
};

export default sitemap;
