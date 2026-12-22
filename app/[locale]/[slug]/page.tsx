import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { routing } from '@/lib/i18n/routing';
import { buildAlternates, toPathByLocale } from '@/lib/seo/buildAlternates';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getGlobal, getPageBySlug, getPageSlugs } from '@/lib/strapi/strapi.api';
import { renderBlock } from '@/sections/sectionRegistry';

type TDynamicPageProps = Readonly<{
  params: Promise<{ locale: string; slug: string }>;
}>;

export const generateStaticParams = async () => {
  const params: { locale: string; slug: string }[] = [];

  for (const locale of routing.locales) {
    const pages = await getPageSlugs({ locale });
    for (const page of pages) {
      if (page.slug === 'blog') continue;
      params.push({ locale, slug: page.slug });
    }
  }

  return params;
};

export const generateMetadata = async ({ params }: TDynamicPageProps): Promise<Metadata> => {
  const { locale, slug } = await params;
  const [page, global] = await Promise.all([getPageBySlug({ slug, locale }), getGlobal({ locale })]);

  if (!page) {
    return {};
  }

  return buildMetadata({
    seo: page.seo,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: global.defaultOgImage,
    favicon: global.favicon,
    locale,
    alternates: buildAlternates(
      locale,
      // The home page is also reachable by its slug; point that copy to the root.
      toPathByLocale(page, (pageSlug) => (slug === global.homeSlug ? '' : pageSlug))
    ),
  });
};

const DynamicPage = async ({ params }: TDynamicPageProps) => {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const page = await getPageBySlug({ slug, locale });

  if (!page) {
    notFound();
  }

  return <main className="flex flex-1 flex-col">{page.blocks.map((block) => renderBlock(block))}</main>;
};

export default DynamicPage;
