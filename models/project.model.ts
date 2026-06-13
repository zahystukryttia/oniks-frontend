import type { TRichTextContent } from '@/components/RichText/RichText.types';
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
  summary: TNullable<TRichTextContent>;
  gallery: TGalleryItem[];
  tags: TStrapiProjectTag[];
  shelterType: TNullable<TStrapiProjectShelterType>;
};

export type { TStrapiProjectItem, TStrapiProjectTag, TStrapiProjectShelterType };
