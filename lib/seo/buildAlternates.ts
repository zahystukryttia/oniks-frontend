import type { Metadata } from 'next';

import type { TLocale } from '@/lib/i18n/i18n.types';
import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';

type TLocalizedEntry = { locale: string; slug: string; localizations?: { locale: string; slug: string }[] | null };

// Path of every published translation, without the locale prefix.
const toPathByLocale = (
  entry: TLocalizedEntry,
  getPath: (slug: string, locale: string) => string | null
): Record<string, string> =>
  Object.fromEntries(
    [entry, ...(entry.localizations ?? [])].flatMap(({ locale, slug }) => {
      const path = getPath(slug, locale);

      return path === null ? [] : [[locale, path]];
    })
  );

// Self-referencing canonical plus reciprocal hreflang links. Relative URLs are
// resolved against `metadataBase` from the locale layout.
const buildAlternates = (locale: string, pathByLocale: Record<string, string>): NonNullable<Metadata['alternates']> => {
  const languages: Record<string, string> = {};

  for (const item of routing.locales) {
    const path = pathByLocale[item];

    if (path !== undefined) {
      languages[item] = getPathname({ href: `/${path}`, locale: item });
    }
  }

  return { canonical: languages[locale as TLocale], languages };
};

export { buildAlternates, toPathByLocale };
