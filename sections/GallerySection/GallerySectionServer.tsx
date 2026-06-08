import { getLocale } from 'next-intl/server';

import { getGalleryBlockBySlug } from '@/lib/strapi/strapi.api';

import GallerySection from './GallerySection';
import type { TGallerySectionServerProps } from './GallerySection.types';

const GallerySectionServer = async ({ data }: TGallerySectionServerProps) => {
  if ((data.items ?? []).length > 0) {
    return <GallerySection data={{ ...data, galleryBlock: null }} />;
  }

  const slug = data.galleryBlock?.slug;

  if (!slug) {
    return null;
  }

  const locale = await getLocale();
  const galleryBlock = await getGalleryBlockBySlug({ slug, locale });

  if (!galleryBlock) {
    return null;
  }

  return <GallerySection data={{ ...data, galleryBlock }} />;
};

export default GallerySectionServer;
