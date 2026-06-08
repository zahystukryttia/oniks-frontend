import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';

type TStrapiMetaSocialNetwork = 'Facebook' | 'Twitter' | 'LinkedIn';

type TStrapiMetaSocial = {
  id: number;
  socialNetwork: TStrapiMetaSocialNetwork;
  title: string;
  description: TNullable<string>;
  image: TNullable<TStrapiMedia>;
};

type TStrapiSeo = {
  id: number;
  metaTitle: string;
  metaDescription: string;
  keywords: TNullable<string>;
  metaImage: TNullable<TStrapiMedia>;
  metaSocial: TStrapiMetaSocial[];
  canonicalURL: TNullable<string>;
  metaRobots: string;
  structuredData: TNullable<Record<string, unknown>>;
  preventIndexing: boolean;
};

export type { TStrapiSeo, TStrapiMetaSocial, TStrapiMetaSocialNetwork };
