'use client';

import Image from 'next/image';
import { useState } from 'react';

import GalleryModal from '@/components/GalleryModal/GalleryModal';
import PlayIcon from '@/components/icons/PlayIcon';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';

import { ARTICLE_CLASS, PLAY_OVERLAY_CLASS } from './ProjectCard.styles';
import type { TProjectCardProps } from './ProjectCard.types';

const ProjectCard = ({ item }: TProjectCardProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const { gallery, title } = item;
  const cover = gallery[0] ?? null;

  const handleOpen = () => {
    if (gallery.length > 0) setIsOpen(true);
  };

  let coverIsVideo = false;
  let coverUrl: string | null = null;
  let coverAlt = title ?? '';

  if (cover) {
    if (cover.videoUrl && isYouTubeUrl(cover.videoUrl)) {
      coverUrl = cover.cover ? resolveStrapiMediaUrl(cover.cover.url) : getYouTubeThumbnail(cover.videoUrl);
      coverIsVideo = true;
    } else if (cover.file) {
      coverIsVideo = isStrapiVideo(cover.file);
      coverUrl = resolveStrapiMediaUrl(cover.file.url);
      coverAlt = cover.file.alternativeText ?? title ?? '';
    }
  }

  return (
    <>
      <article
        role={gallery.length > 0 ? 'button' : undefined}
        tabIndex={gallery.length > 0 ? 0 : undefined}
        aria-label={gallery.length > 0 ? `Open gallery for ${title}` : undefined}
        onClick={handleOpen}
        onKeyDown={(e) => e.key === 'Enter' && handleOpen()}
        className={ARTICLE_CLASS}
      >
        {coverUrl && !coverIsVideo && (
          <Image
            src={coverUrl}
            alt={coverAlt}
            fill
            sizes="(min-width: 1024px) 590px, 100vw"
            className="object-cover"
            draggable={false}
          />
        )}
        {coverUrl && coverIsVideo && (
          <>
            <Image
              src={coverUrl}
              alt={coverAlt}
              fill
              sizes="(min-width: 1024px) 590px, 100vw"
              className="object-cover"
              draggable={false}
            />
            <span className={PLAY_OVERLAY_CLASS}>
              <PlayIcon size={40} />
            </span>
          </>
        )}
      </article>

      {gallery.length > 0 && (
        <GalleryModal items={gallery} initialIndex={0} isOpen={isOpen} onClose={() => setIsOpen(false)} />
      )}
    </>
  );
};

export default ProjectCard;
