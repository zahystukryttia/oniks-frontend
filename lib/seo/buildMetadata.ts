import type { Metadata } from 'next';

import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import type { TStrapiMedia } from '@/models/media.model';
import type { TStrapiSeo } from '@/models/seo.model';
import type { TNullable } from '@/types/utility.type';

type TBuildMetadataInput = {
  seo: TNullable<TStrapiSeo>;
  fallbackSeo: TNullable<TStrapiSeo>;
  fallbackOgImage: TNullable<TStrapiMedia>;
  favicon: TNullable<TStrapiMedia>;
  locale: string;
  alternates?: Metadata['alternates'];
};

const buildMetadata = ({
  alternates,
  favicon,
  fallbackOgImage,
  fallbackSeo,
  locale,
  seo,
}: TBuildMetadataInput): Metadata => {
  const title = seo?.metaTitle ?? fallbackSeo?.metaTitle;
  const description = seo?.metaDescription ?? fallbackSeo?.metaDescription;
  const keywords = seo?.keywords ?? fallbackSeo?.keywords ?? undefined;
  // A canonical set in the CMS wins over the generated one.
  const canonical = seo?.canonicalURL || alternates?.canonical;
  const preventIndexing = seo?.preventIndexing ?? false;

  const ogMedia = seo?.metaImage ?? fallbackOgImage;
  const ogImageUrl = ogMedia ? (resolveStrapiMediaUrl(ogMedia.url) ?? undefined) : undefined;
  const ogImage = ogImageUrl
    ? [
        {
          url: ogImageUrl,
          width: ogMedia?.width ?? undefined,
          height: ogMedia?.height ?? undefined,
          alt: ogMedia?.alternativeText ?? title,
        },
      ]
    : undefined;

  const faviconUrl = favicon ? (resolveStrapiMediaUrl(favicon.url) ?? undefined) : undefined;

  return {
    title,
    description,
    keywords,
    icons: faviconUrl ? { icon: faviconUrl } : undefined,
    robots: preventIndexing
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true },
    alternates: canonical ? { ...alternates, canonical } : undefined,
    openGraph: {
      title: title ?? undefined,
      description: description ?? undefined,
      locale,
      images: ogImage,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: title ?? undefined,
      description: description ?? undefined,
      images: ogImageUrl ? [ogImageUrl] : undefined,
    },
  };
};

export { buildMetadata };
