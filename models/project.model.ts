import type { TNullable } from '@/types/utility.type';

import type { TGalleryItem } from './galleryItem.model';

type TStrapiProjectTag = {
  id: number;
  label: string;
};

type TStrapiProjectShelterType = {
  id: number;
  documentId: string;
  name: string;
  slug: string;
};

type TStrapiProjectItem = {
  id: number;
  title: string;
  summary: TNullable<unknown>;
  gallery: TGalleryItem[];
  tags: TStrapiProjectTag[];
  shelterType: TNullable<TStrapiProjectShelterType>;
};

export type { TStrapiProjectItem, TStrapiProjectTag, TStrapiProjectShelterType };
