import type { TNullable } from '@/types/utility.type';

import type { TGalleryItem } from './galleryItem.model';
import type { TSharedButton, TStrapiLink } from './shared.model';

type TGalleryBlock = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
  title: string;
  subtitle: TNullable<string>;
  items: TGalleryItem[];
  viewAllCtaRef: TNullable<TSharedButton>;
  viewAllCta: TNullable<TStrapiLink>;
};

export type { TGalleryBlock };
