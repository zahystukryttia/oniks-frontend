import { getLocalizationsBySlug } from '@/lib/strapi/strapi.api';

const BLOG_SLUG = 'blog';

// Maps every locale to the path of the current URL's translation, without the
// locale prefix: { uk: 'kontakty', en: 'contacts' } or { uk: 'blog/a', en: 'blog/b' }.
type TPathByLocale = Record<string, string>;

type TLookup = Parameters<typeof getLocalizationsBySlug>[0];

const getSlugsByLocale = async (lookup: TLookup): Promise<TPathByLocale | null> => {
  const entry = await getLocalizationsBySlug(lookup);

  if (!entry) {
    return null;
  }

  return Object.fromEntries(
    [entry, ...(entry.localizations ?? [])].map((localization) => [localization.locale, localization.slug])
  );
};

const buildSlugByLocale = async (
  pathname: string,
  currentLocale: string,
  locales: readonly string[]
): Promise<TPathByLocale | null> => {
  const segments = pathname.split('/').filter(Boolean);

  if (segments[0] !== undefined && locales.includes(segments[0])) {
    segments.shift();
  }

  const [slug, childSlug] = segments;

  if (slug === undefined) {
    return null;
  }

  const parents = await getSlugsByLocale({ collection: 'pages', slug, locale: currentLocale });

  if (!parents || childSlug === undefined) {
    return parents;
  }

  // Child routes are either blog articles or shelter types, each with its own slugs.
  const children = await getSlugsByLocale({
    collection: slug === BLOG_SLUG ? 'articles' : 'shelter-types',
    slug: childSlug,
    locale: currentLocale,
  });

  return Object.fromEntries(
    Object.entries(parents).map(([locale, parent]) => {
      const child = children?.[locale];

      // Without a translation, fall back to the listing page instead of a 404.
      return [locale, child ? `${parent}/${child}` : parent];
    })
  );
};

export { buildSlugByLocale };
