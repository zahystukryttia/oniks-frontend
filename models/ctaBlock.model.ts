import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';
import type { TSharedButton, TStrapiContacts } from './shared.model';

type TCtaBlock = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  title: string;
  subtitle: TNullable<string>;
  primaryCta: TNullable<TSharedButton>;
  secondaryCta: TNullable<TSharedButton>;
  backgroundImage: TNullable<TStrapiMedia>;
  contacts: TNullable<TStrapiContacts>;
  locale: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
};

export type { TCtaBlock };
