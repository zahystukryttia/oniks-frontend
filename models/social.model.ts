import type { TStrapiMedia } from './media.model';

type TStrapiSocialLink = {
  id: number;
  documentId: string;
  name: string;
  icon: TStrapiMedia;
  url: string;
  isActive: boolean;
};

export type { TStrapiSocialLink };
