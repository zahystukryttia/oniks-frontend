import Image from 'next/image';

import PlayIcon from '@/components/icons/PlayIcon';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';
import type { TStrapiProjectItem } from '@/models/project.model';

import { SLIDE_BUTTON_CLASS, SLIDE_IMAGE_OVERLAY_CLASS, SLIDE_PLAY_OVERLAY_CLASS } from './ProjectsSection.styles';

type TGallerySlideProps = {
  item: TStrapiProjectItem;
  onClick: () => void;
};

const GallerySlide = ({ item, onClick }: TGallerySlideProps) => {
  const cover = item.gallery[0] ?? null;

  let isVideo = false;
  let url: string | null = null;
  let alt = item.title;

  if (cover) {
    if (cover.videoUrl && isYouTubeUrl(cover.videoUrl)) {
      url = cover.cover ? resolveStrapiMediaUrl(cover.cover.url) : getYouTubeThumbnail(cover.videoUrl);
      isVideo = true;
    } else if (cover.file) {
      isVideo = isStrapiVideo(cover.file);
      url = resolveStrapiMediaUrl(cover.file.url);
      alt = cover.file.alternativeText || item.title;
    }
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={alt ?? (isVideo ? 'Play video' : 'Open photo')}
      className={SLIDE_BUTTON_CLASS}
    >
      {isVideo && url ? (
        <>
          <Image
            src={url}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover"
            draggable={false}
          />
          <span className={SLIDE_PLAY_OVERLAY_CLASS}>
            <PlayIcon />
          </span>
        </>
      ) : url ? (
        <>
          <Image
            src={url}
            alt={alt}
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            draggable={false}
          />
          <span className={SLIDE_IMAGE_OVERLAY_CLASS} />
        </>
      ) : null}
    </button>
  );
};

export default GallerySlide;
