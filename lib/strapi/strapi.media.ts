import type { TStrapiMedia, TStrapiMediaFormat } from '@/models/media.model';

import { strapiConfig } from './strapi.config';

const VIDEO_MIME_PREFIX = 'video/';

const resolveStrapiMediaUrl = (url: string | null | undefined): string | null => {
  if (!url) return null;

  if (url.startsWith('http://') || url.startsWith('https://')) {
    return url;
  }

  return `${strapiConfig.url}${url}`;
};

type TStrapiMediaSize = keyof NonNullable<TStrapiMedia['formats']>;

const getStrapiMediaFormat = (media: TStrapiMedia, size: TStrapiMediaSize): TStrapiMediaFormat | undefined => {
  return media.formats?.[size];
};

const isStrapiVideo = (media: TStrapiMedia): boolean => {
  return media.mime.startsWith(VIDEO_MIME_PREFIX);
};

export { resolveStrapiMediaUrl, getStrapiMediaFormat, isStrapiVideo };
export type { TStrapiMediaSize };
