import { cache } from 'react';

import type { TCtaBlock } from '@/models/ctaBlock.model';
import type { TGalleryBlock } from '@/models/galleryBlock.model';
import type { TGlobal } from '@/models/global.model';
import type { TPage } from '@/models/page.model';
import type { TShelterType } from '@/models/shelterType.model';
import type { TStrapiCollectionResponse, TStrapiSingleResponse } from '@/models/strapi.model';
import type { TNullable } from '@/types/utility.type';

import { strapiFetch } from './strapi.client';
import { STRAPI_CACHE_TAG } from './strapi.constants';
import {
  galleryBlockPopulate,
  globalPopulate,
  homePagePopulate,
  shelterTypeComparisonPopulate,
  shelterTypeDetailPopulate,
  shelterTypeListPopulate,
} from './strapi.populate';

type TFetchByLocale = { locale: string };

const getHomePage = async ({ locale }: TFetchByLocale): Promise<TNullable<TPage>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TPage>>('/pages', {
    query: {
      locale,
      filters: { isHome: { $eq: true } },
      populate: homePagePopulate,
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.Page, `${STRAPI_CACHE_TAG.Page}:home:${locale}`],
  });

  return response.data[0] ?? null;
};

const getPageBySlug = async ({ slug, locale }: { slug: string; locale: string }): Promise<TNullable<TPage>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TPage>>('/pages', {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      populate: homePagePopulate,
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.Page, `${STRAPI_CACHE_TAG.Page}:${slug}:${locale}`],
  });

  return response.data[0] ?? null;
};

const getGlobal = cache(async ({ locale }: TFetchByLocale): Promise<TGlobal> => {
  const response = await strapiFetch<TStrapiSingleResponse<TGlobal>>('/global', {
    query: { locale, populate: globalPopulate },
    tags: [STRAPI_CACHE_TAG.Global, `${STRAPI_CACHE_TAG.Global}:${locale}`],
  });

  return response.data;
});

type TGetShelterTypesParams = TFetchByLocale & {
  featured?: boolean;
  limit?: number;
};

const getShelterTypes = async ({ locale, featured, limit }: TGetShelterTypesParams): Promise<TShelterType[]> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TShelterType>>('/shelter-types', {
    query: {
      locale,
      filters: featured ? { featured: { $eq: true } } : undefined,
      populate: shelterTypeListPopulate,
      sort: 'order:asc',
      pagination: limit ? { pageSize: limit } : undefined,
    },
    tags: [STRAPI_CACHE_TAG.ShelterType, `${STRAPI_CACHE_TAG.ShelterType}:list:${locale}`],
  });

  return response.data;
};

const getShelterTypesForComparison = async ({ locale }: TFetchByLocale): Promise<TShelterType[]> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TShelterType>>('/shelter-types', {
    query: {
      locale,
      populate: shelterTypeComparisonPopulate,
      sort: 'order:asc',
    },
    tags: [STRAPI_CACHE_TAG.ShelterType, `${STRAPI_CACHE_TAG.ShelterType}:comparison:${locale}`],
  });

  return response.data;
};

const getShelterTypeBySlug = async ({
  slug,
  locale,
}: {
  slug: string;
  locale: string;
}): Promise<TNullable<TShelterType>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TShelterType>>('/shelter-types', {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      populate: shelterTypeDetailPopulate,
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.ShelterType, `${STRAPI_CACHE_TAG.ShelterType}:${slug}:${locale}`],
  });

  return response.data[0] ?? null;
};

const getCtaBlockBySlug = async ({ slug, locale }: { slug: string; locale: string }): Promise<TNullable<TCtaBlock>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TCtaBlock>>('/cta-blocks', {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      populate: {
        primaryCta: true,
        secondaryCta: true,
        backgroundImage: true,
        contacts: { populate: '*' },
      },
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.CtaBlock, `${STRAPI_CACHE_TAG.CtaBlock}:${slug}:${locale}`],
  });

  return response.data[0] ?? null;
};

const getGalleryBlockBySlug = async ({
  slug,
  locale,
}: {
  slug: string;
  locale: string;
}): Promise<TNullable<TGalleryBlock>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TGalleryBlock>>('/gallery-blocks', {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      populate: galleryBlockPopulate,
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.GalleryBlock, `${STRAPI_CACHE_TAG.GalleryBlock}:${slug}:${locale}`],
  });

  return response.data[0] ?? null;
};

const getPageSlugs = async ({ locale }: TFetchByLocale): Promise<{ slug: string }[]> => {
  const response = await strapiFetch<TStrapiCollectionResponse<{ slug: string }>>('/pages', {
    query: {
      locale,
      filters: { isHome: { $eq: false } },
      fields: ['slug'],
      pagination: { pageSize: 100 },
    },
    tags: [STRAPI_CACHE_TAG.Page],
  });

  return response.data;
};

export {
  getHomePage,
  getPageBySlug,
  getPageSlugs,
  getGlobal,
  getShelterTypes,
  getShelterTypesForComparison,
  getShelterTypeBySlug,
  getCtaBlockBySlug,
  getGalleryBlockBySlug,
};
