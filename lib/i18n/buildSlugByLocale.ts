import { getPageLocalizationsBySlug } from '@/lib/strapi/strapi.api';

const extractSlugFromPathname = (pathname: string, locales: readonly string[]): string | null => {
  const segments = pathname.split('/').filter(Boolean);

  const firstSegment = segments[0];
  const hasLocalePrefix = firstSegment !== undefined && locales.includes(firstSegment);
  const slugSegment = hasLocalePrefix ? segments[1] : segments[0];

  return slugSegment ?? null;
};

const buildSlugByLocale = async (
  pathname: string,
  currentLocale: string,
  locales: readonly string[]
): Promise<Record<string, string> | null> => {
  const slug = extractSlugFromPathname(pathname, locales);

  if (slug === null) {
    return null;
  }

  const page = await getPageLocalizationsBySlug({ slug, locale: currentLocale });

  if (!page) {
    return null;
  }

  const slugByLocale: Record<string, string> = { [page.locale]: page.slug };
  for (const localization of page.localizations ?? []) {
    slugByLocale[localization.locale] = localization.slug;
  }

  return slugByLocale;
};

export { buildSlugByLocale, extractSlugFromPathname };
