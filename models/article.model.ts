import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';
import type { TStrapiSeo } from './seo.model';

type TTag = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
};

type TArticle = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  excerpt: TNullable<string>;
  coverImage: TNullable<TStrapiMedia>;
  author: TNullable<string>;
  readingTime: TNullable<number>;
  body: unknown;
  tags: TTag[];
  seo: TNullable<TStrapiSeo>;
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type { TTag, TArticle };
