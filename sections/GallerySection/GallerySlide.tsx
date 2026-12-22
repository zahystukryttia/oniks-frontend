import Image from 'next/image';

import PlayIcon from '@/components/icons/PlayIcon';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';
import type { TGalleryItem } from '@/models/galleryItem.model';
import { cn } from '@/utils/cn.util';

import {
  SLIDE_BUTTON_BASE_CLASS,
  SLIDE_FILE_BG_CLASS,
  SLIDE_IMAGE_OVERLAY_CLASS,
  SLIDE_PLAY_ICON_WRAPPER_CLASS,
  SLIDE_PLAY_OVERLAY_BASE_CLASS,
  SLIDE_VIDEO_COVER_PLACEHOLDER_CLASS,
  SLIDE_VIDEO_PLAY_OVERLAY_CLASS,
  SLIDE_YOUTUBE_BG_CLASS,
} from './GallerySection.styles';

type TGallerySlideProps = {
  item: TGalleryItem;
  fallbackAlt: string;
  onClick: () => void;
};

const GallerySlide = ({ item, fallbackAlt, onClick }: TGallerySlideProps) => {
  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    const coverSrc = item.cover ? resolveStrapiMediaUrl(item.cover.url) : getYouTubeThumbnail(item.videoUrl);
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="Play YouTube video"
        className={cn(SLIDE_BUTTON_BASE_CLASS, SLIDE_YOUTUBE_BG_CLASS)}
      >
        {coverSrc && (
          <Image
            src={coverSrc}
            alt={fallbackAlt}
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            draggable={false}
          />
        )}
        <span className={SLIDE_PLAY_OVERLAY_BASE_CLASS}>
          <span className={SLIDE_PLAY_ICON_WRAPPER_CLASS}>
            <PlayIcon />
          </span>
        </span>
      </button>
    );
  }

  const file = item.file;
  if (!file) return null;

  const isVideo = isStrapiVideo(file);
  const url = resolveStrapiMediaUrl(file.url)!;

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={file.alternativeText ?? (isVideo ? 'Play video' : 'Open photo')}
      className={cn(SLIDE_BUTTON_BASE_CLASS, SLIDE_FILE_BG_CLASS)}
    >
      {isVideo ? (
        <>
          {item.cover ? (
            <Image
              src={resolveStrapiMediaUrl(item.cover.url)!}
              alt={fallbackAlt}
              fill
              sizes="(min-width: 1024px) 590px, 100vw"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              draggable={false}
            />
          ) : (
            <div className={SLIDE_VIDEO_COVER_PLACEHOLDER_CLASS} />
          )}
          <span className={SLIDE_VIDEO_PLAY_OVERLAY_CLASS}>
            <PlayIcon />
          </span>
        </>
      ) : (
        <>
          <Image
            src={url}
            alt={file.alternativeText || fallbackAlt}
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            draggable={false}
          />
          <span className={SLIDE_IMAGE_OVERLAY_CLASS} />
        </>
      )}
    </button>
  );
};

export default GallerySlide;
