import type { TNullable } from '@/types/utility.type';

import type { TPageBlock } from './section.model';
import type { TStrapiSeo } from './seo.model';

type TStrapiPageLocalization = {
  id: number;
  documentId: string;
  slug: string;
  locale: string;
};

type TPage = {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  isHome: boolean;
  locale: string;
  seo: TNullable<TStrapiSeo>;
  blocks: TPageBlock[];
  localizations: TStrapiPageLocalization[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type { TPage, TStrapiPageLocalization };
