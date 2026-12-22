import { cache } from 'react';

import type { TArticle, TTag } from '@/models/article.model';
import type { TCtaBlock } from '@/models/ctaBlock.model';
import type { TGalleryBlock } from '@/models/galleryBlock.model';
import type { TGlobal } from '@/models/global.model';
import type { TPage } from '@/models/page.model';
import type { TShelterType } from '@/models/shelterType.model';
import type { TStrapiCollectionResponse, TStrapiPaginationMeta, TStrapiSingleResponse } from '@/models/strapi.model';
import type { TNullable } from '@/types/utility.type';

import { strapiFetch } from './strapi.client';
import { STRAPI_CACHE_TAG } from './strapi.constants';
import {
  articleDetailPopulate,
  articleListPopulate,
  galleryBlockPopulate,
  globalPopulate,
  homePagePopulate,
  shelterTypeComparisonPopulate,
  shelterTypeDetailPopulate,
  shelterTypeListPopulate,
} from './strapi.populate';

type TFetchByLocale = { locale: string };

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

// Lightweight lookup for the language switcher: pulls only the fields needed to
// map a slug across locales. Shares cache tags with the full queries, so the
// webhook still invalidates it.
type TLocalizedCollection = 'pages' | 'shelter-types' | 'articles';

type TEntryLocalizations = Pick<TPage, 'slug' | 'locale' | 'localizations'>;

const COLLECTION_CACHE_TAG: Record<TLocalizedCollection, string> = {
  pages: STRAPI_CACHE_TAG.Page,
  'shelter-types': STRAPI_CACHE_TAG.ShelterType,
  articles: STRAPI_CACHE_TAG.Article,
};

const getLocalizationsBySlug = async ({
  collection,
  slug,
  locale,
}: {
  collection: TLocalizedCollection;
  slug: string;
  locale: string;
}): Promise<TNullable<TEntryLocalizations>> => {
  const tag = COLLECTION_CACHE_TAG[collection];
  const response = await strapiFetch<TStrapiCollectionResponse<TEntryLocalizations>>(`/${collection}`, {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      fields: ['slug', 'locale'],
      populate: { localizations: { fields: ['slug', 'locale'] } },
      pagination: { pageSize: 1 },
    },
    tags: [tag, `${tag}:${slug}:${locale}`],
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

const getHomePage = async ({ locale }: TFetchByLocale): Promise<TNullable<TPage>> => {
  const global = await getGlobal({ locale });
  const homeSlug = global.homeSlug;

  if (!homeSlug) return null;

  return getPageBySlug({ slug: homeSlug, locale });
};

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
      fields: ['slug'],
      pagination: { pageSize: 100 },
    },
    tags: [STRAPI_CACHE_TAG.Page],
  });

  return response.data;
};

type TGetArticlesParams = TFetchByLocale & {
  search?: string;
  tags?: string[];
  page?: number;
  pageSize?: number;
};

type TGetArticlesResult = {
  data: TArticle[];
  meta: { pagination: TStrapiPaginationMeta };
};

const getArticles = async ({
  locale,
  search,
  tags = [],
  page = 1,
  pageSize = 6,
}: TGetArticlesParams): Promise<TGetArticlesResult> => {
  const filters: Record<string, unknown> = {};

  if (search && tags.length > 0) {
    filters.$and = [
      { $or: [{ title: { $containsi: search } }, { excerpt: { $containsi: search } }] },
      { tags: { slug: { $in: tags } } },
    ];
  } else if (search) {
    filters.$or = [{ title: { $containsi: search } }, { excerpt: { $containsi: search } }];
  } else if (tags.length > 0) {
    filters.tags = { slug: { $in: tags } };
  }

  const response = await strapiFetch<TStrapiCollectionResponse<TArticle>>('/articles', {
    query: {
      locale,
      filters,
      populate: articleListPopulate,
      sort: 'publishedAt:desc',
      pagination: { page, pageSize },
    },
    tags: [STRAPI_CACHE_TAG.Article],
  });

  return response;
};

const getTags = async ({ locale }: TFetchByLocale): Promise<TTag[]> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TTag>>('/tags', {
    query: { locale, pagination: { pageSize: 100 } },
    tags: [STRAPI_CACHE_TAG.Tag],
  });

  return response.data;
};

const getArticleBySlug = async ({ slug, locale }: { slug: string; locale: string }): Promise<TNullable<TArticle>> => {
  const response = await strapiFetch<TStrapiCollectionResponse<TArticle>>('/articles', {
    query: {
      locale,
      filters: { slug: { $eq: slug } },
      populate: articleDetailPopulate,
      pagination: { pageSize: 1 },
    },
    tags: [STRAPI_CACHE_TAG.Article, `${STRAPI_CACHE_TAG.Article}:${slug}:${locale}`],
  });

  return response.data[0] ?? null;
};

const getArticleSlugs = async ({ locale }: TFetchByLocale): Promise<{ slug: string }[]> => {
  const response = await strapiFetch<TStrapiCollectionResponse<{ slug: string }>>('/articles', {
    query: {
      locale,
      fields: ['slug'],
      pagination: { pageSize: 200 },
    },
    tags: [STRAPI_CACHE_TAG.Article],
  });

  return response.data;
};

type TAdjacentArticle = Pick<TArticle, 'id' | 'slug' | 'title' | 'coverImage'>;

const getAdjacentArticles = async ({
  locale,
  slug,
  publishedAt,
}: {
  locale: string;
  slug: string;
  publishedAt: string;
}): Promise<{ prev: TNullable<TAdjacentArticle>; next: TNullable<TAdjacentArticle> }> => {
  const [prevResponse, nextResponse] = await Promise.all([
    strapiFetch<TStrapiCollectionResponse<TAdjacentArticle>>('/articles', {
      query: {
        locale,
        fields: ['slug', 'title'],
        populate: { coverImage: true },
        filters: { $and: [{ publishedAt: { $gt: publishedAt } }, { slug: { $ne: slug } }] },
        sort: 'publishedAt:asc',
        pagination: { pageSize: 1 },
      },
      tags: [STRAPI_CACHE_TAG.Article],
    }),
    strapiFetch<TStrapiCollectionResponse<TAdjacentArticle>>('/articles', {
      query: {
        locale,
        fields: ['slug', 'title'],
        populate: { coverImage: true },
        filters: { $and: [{ publishedAt: { $lt: publishedAt } }, { slug: { $ne: slug } }] },
        sort: 'publishedAt:desc',
        pagination: { pageSize: 1 },
      },
      tags: [STRAPI_CACHE_TAG.Article],
    }),
  ]);

  return {
    prev: prevResponse.data[0] ?? null,
    next: nextResponse.data[0] ?? null,
  };
};

type TSitemapEntry = {
  documentId: string;
  slug: string;
  updatedAt: string;
  seo: TNullable<{ preventIndexing: TNullable<boolean> }>;
};

const getSitemapEntries = async ({
  collection,
  locale,
}: {
  collection: TLocalizedCollection;
  locale: string;
}): Promise<TSitemapEntry[]> => {
  const entries: TSitemapEntry[] = [];
  let page = 1;
  let pageCount = 1;

  do {
    const response = await strapiFetch<TStrapiCollectionResponse<TSitemapEntry>>(`/${collection}`, {
      query: {
        locale,
        fields: ['slug', 'updatedAt'],
        populate: { seo: { fields: ['preventIndexing'] } },
        pagination: { page, pageSize: 100 },
      },
      tags: [COLLECTION_CACHE_TAG[collection]],
      // Matches the hourly rebuild of app/sitemap.ts, which would otherwise reuse the cached data.
      revalidate: 3600,
    });

    entries.push(...response.data);
    pageCount = response.meta.pagination.pageCount;
    page += 1;
  } while (page <= pageCount);

  return entries;
};

export {
  getHomePage,
  getPageBySlug,
  getLocalizationsBySlug,
  getPageSlugs,
  getGlobal,
  getShelterTypes,
  getShelterTypesForComparison,
  getShelterTypeBySlug,
  getCtaBlockBySlug,
  getGalleryBlockBySlug,
  getArticles,
  getTags,
  getArticleBySlug,
  getArticleSlugs,
  getAdjacentArticles,
  getSitemapEntries,
};
