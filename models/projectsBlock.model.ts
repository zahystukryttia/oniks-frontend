import type { TNullable } from '@/types/utility.type';

import type { TStrapiProjectItem } from './project.model';
import type { TStrapiLink } from './shared.model';

type TProjectsBlock = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  title: string;
  subtitle: TNullable<string>;
  items: TStrapiProjectItem[];
  viewAllCta: TNullable<TStrapiLink>;
};

export type { TProjectsBlock };
