import type { TNullable } from '@/types/utility.type';

type TStrapiMediaFormat = {
  ext: string;
  url: string;
  hash: string;
  mime: string;
  name: string;
  size: number;
  width: number;
  height: number;
};

type TStrapiMedia = {
  id: number;
  documentId: string;
  name: string;
  alternativeText: TNullable<string>;
  caption: TNullable<string>;
  width: TNullable<number>;
  height: TNullable<number>;
  url: string;
  mime: string;
  size: number;
  ext: string;
  hash: string;
  formats: TNullable<{
    thumbnail?: TStrapiMediaFormat;
    small?: TStrapiMediaFormat;
    medium?: TStrapiMediaFormat;
    large?: TStrapiMediaFormat;
  }>;
  provider: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type { TStrapiMedia, TStrapiMediaFormat };
