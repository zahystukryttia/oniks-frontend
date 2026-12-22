import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';

import { buildAlternates, toPathByLocale } from '@/lib/seo/buildAlternates';
import { buildMetadata } from '@/lib/seo/buildMetadata';
import { getGlobal, getHomePage } from '@/lib/strapi/strapi.api';
import { renderBlock } from '@/sections/sectionRegistry';

type THomePageProps = Readonly<{
  params: Promise<{ locale: string }>;
}>;

export const generateMetadata = async ({ params }: THomePageProps): Promise<Metadata> => {
  const { locale } = await params;
  const [page, global] = await Promise.all([getHomePage({ locale }), getGlobal({ locale })]);

  if (!page) {
    return {};
  }

  const metadata = buildMetadata({
    seo: page.seo,
    fallbackSeo: global.defaultSeo,
    fallbackOgImage: global.defaultOgImage,
    favicon: global.favicon,
    locale,
    alternates: buildAlternates(
      locale,
      toPathByLocale(page, () => '')
    ),
  });

  const rawTitle = page.seo?.metaTitle ?? global.defaultSeo?.metaTitle;

  return {
    ...metadata,
    title: rawTitle ? `${rawTitle} | ${global.siteName}` : global.siteName,
  };
};

const HomePage = async ({ params }: THomePageProps) => {
  const { locale } = await params;
  setRequestLocale(locale);

  const page = await getHomePage({ locale });

  if (!page) {
    notFound();
  }

  return <main className="flex flex-1 flex-col">{page.blocks.map((block) => renderBlock(block))}</main>;
};

export default HomePage;
