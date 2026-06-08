import type { TNullable } from '@/types/utility.type';

import type { TStrapiMedia } from './media.model';

type TGalleryItem = {
  id: number;
  label: string;
  file: TNullable<TStrapiMedia>;
  videoUrl: TNullable<string>;
  cover: TNullable<TStrapiMedia>;
};

export type { TGalleryItem };
