import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { routing } from '@/lib/i18n/routing';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getGlobal, getShelterTypeBySlug, getShelterTypes } from '@/lib/strapi/strapi.api';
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
  const [shelter, global] = await Promise.all([
    getShelterTypeBySlug({ slug: childSlug, locale }),
    getGlobal({ locale }).catch(() => null),
  ]);

  if (!shelter) {
    return {};
  }

  return buildMetadata({
    seo: shelter.seo,
    fallbackSeo: global?.defaultSeo ?? null,
    fallbackOgImage: global?.defaultOgImage ?? null,
    favicon: global?.favicon ?? null,
    locale,
  });
};

const ShelterDetailPage = async ({ params }: TShelterDetailPageProps) => {
  const { locale, childSlug } = await params;
  setRequestLocale(locale);

  const shelter = await getShelterTypeBySlug({ slug: childSlug, locale });

  if (!shelter) {
    notFound();
  }

  return <main className="flex flex-1 flex-col">{shelter.blocks.map(renderBlock)}</main>;
};

export default ShelterDetailPage;
