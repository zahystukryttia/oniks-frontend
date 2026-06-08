import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';
import type { TPageBlock } from './section.model';
import type { TStrapiSeo } from './seo.model';
import type { TComparisonSpec, TStrapiShortSpec } from './shared.model';

type TShelterTypeCard = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  shortDescription: TNullable<string>;
  image: TNullable<TStrapiMedia>;
  shortSpecs: TStrapiShortSpec[];
  shelterClassification: TStrapiShortSpec[];
  featuredLabel: TNullable<string>;
  featured: boolean;
};

type TShelterType = TShelterTypeCard & {
  comparisonSpecs: TComparisonSpec[];
  blocks: TPageBlock[];
  order: number;
  seo: TNullable<TStrapiSeo>;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type { TShelterTypeCard, TShelterType };
