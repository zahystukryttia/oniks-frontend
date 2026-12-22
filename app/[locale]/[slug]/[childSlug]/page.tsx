import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { getPathname } from '@/lib/i18n/navigation';
import { routing } from '@/lib/i18n/routing';
import { buildAlternates, toPathByLocale } from '@/lib/seo/buildAlternates';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getGlobal, getLocalizationsBySlug, getShelterTypeBySlug, getShelterTypes } from '@/lib/strapi/strapi.api';
import { renderBlock } from '@/sections/sectionRegistry';

type TShelterDetailPageProps = Readonly<{
  params: Promise<{ locale: string; slug: string; childSlug: string }>;
}>;

export const generateStaticParams = async () => {
  const params: { locale: string; slug: string; childSlug: string }[] = [];

  for (const locale of routing.locales) {
    const [global, shelters] = await Promise.all([
      getGlobal({ locale }).catch(() => null),
      getShelterTypes({ locale }),
    ]);

    const slug = global?.shelterListingSlug;

    if (!slug) {
      continue;
    }

    for (const shelter of shelters) {
      params.push({ locale, slug, childSlug: shelter.slug });
    }
  }

  return params;
};

export const generateMetadata = async ({ params }: TShelterDetailPageProps): Promise<Metadata> => {
  const { locale, childSlug } = await params;
  const [shelter, global, localized] = await Promise.all([
    getShelterTypeBySlug({ slug: childSlug, locale }),
    getGlobal({ locale }).catch(() => null),
    getLocalizationsBySlug({ collection: 'shelter-types', slug: childSlug, locale }),
  ]);

  if (!shelter) {
    return {};
  }

  // Every locale has its own listing slug (/ukryttia, /en/shelters).
  const listingSlugs = new Map<string, string | null>(
    await Promise.all(
      routing.locales.map(
        async (item) =>
          [item, (await getGlobal({ locale: item }).catch(() => null))?.shelterListingSlug ?? null] as const
      )
    )
  );

  return buildMetadata({
    seo: shelter.seo,
    fallbackSeo: global?.defaultSeo ?? null,
    fallbackOgImage: global?.defaultOgImage ?? null,
    favicon: global?.favicon ?? null,
    locale,
    alternates: localized
      ? buildAlternates(
          locale,
          toPathByLocale(localized, (shelterSlug, shelterLocale) => {
            const listingSlug = listingSlugs.get(shelterLocale);

            return listingSlug ? `${listingSlug}/${shelterSlug}` : null;
          })
        )
      : undefined,
  });
};

// Only the current locale's listing slug is a valid parent. Another locale's slug
// redirects to the right URL, anything else is a 404, so no duplicates are served.
const ensureListingSlug = async (slug: string, childSlug: string, locale: string) => {
  const listingSlug = (await getGlobal({ locale }).catch(() => null))?.shelterListingSlug;

  if (!listingSlug || slug === listingSlug) return;

  const others = await Promise.all(routing.locales.map((item) => getGlobal({ locale: item }).catch(() => null)));

  if (others.some((global) => global?.shelterListingSlug === slug)) {
    permanentRedirect(getPathname({ href: `/${listingSlug}/${childSlug}`, locale }));
  }

  notFound();
};

const ShelterDetailPage = async ({ params }: TShelterDetailPageProps) => {
  const { locale, slug, childSlug } = await params;
  setRequestLocale(locale);
  await ensureListingSlug(slug, childSlug, locale);

  const shelter = await getShelterTypeBySlug({ slug: childSlug, locale });

  if (!shelter) {
    notFound();
  }

  return <main className="flex flex-1 flex-col">{shelter.blocks.map(renderBlock)}</main>;
};

export default ShelterDetailPage;
