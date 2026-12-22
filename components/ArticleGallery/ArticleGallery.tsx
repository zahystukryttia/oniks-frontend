'use client';

import Image from 'next/image';
import { useState } from 'react';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import GalleryModal, { ModalThumbnail } from '@/components/GalleryModal/GalleryModal';
import PlayIcon from '@/components/icons/PlayIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';
import { resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';
import type { TGalleryItem } from '@/models/galleryItem.model';

import {
  MAIN_PREVIEW_BTN_CLASS,
  MAIN_PREVIEW_OVERLAY_CLASS,
  NAV_BTN_CLASS,
  ROOT_CLASS,
  THUMB_LIST_CLASS,
  THUMBS_WRAPPER_CLASS,
  ZOOM_ICON_CLASS,
} from './ArticleGallery.styles';
import type { TArticleGalleryProps } from './ArticleGallery.types';

const THUMBS_VISIBLE = 4;

const getItemThumbnail = (item: TGalleryItem): { url: string | null; isVideo: boolean } => {
  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    const url = item.cover ? (resolveStrapiMediaUrl(item.cover.url) ?? null) : getYouTubeThumbnail(item.videoUrl);
    return { url, isVideo: true };
  }
  if (item.file) {
    const url = item.cover
      ? (resolveStrapiMediaUrl(item.cover.url) ?? null)
      : (resolveStrapiMediaUrl(item.file.url) ?? null);
    return { url, isVideo: false };
  }
  return { url: null, isVideo: false };
};

const ArticleGallery = ({ items, title }: TArticleGalleryProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbStart, setThumbStart] = useState(0);

  if (items.length === 0) return null;

  const activeItem = items[activeIndex] ?? null;
  const showThumbs = items.length >= 2;
  const showThumbScroll = items.length > THUMBS_VISIBLE;
  const visibleThumbs = showThumbScroll ? items.slice(thumbStart, thumbStart + THUMBS_VISIBLE) : items;

  const goTo = (index: number) => {
    const wrapped = (index + items.length) % items.length;
    setActiveIndex(wrapped);
    if (showThumbScroll) {
      if (wrapped < thumbStart) {
        setThumbStart(wrapped);
      } else if (wrapped >= thumbStart + THUMBS_VISIBLE) {
        setThumbStart(wrapped - THUMBS_VISIBLE + 1);
      }
    }
  };

  const { url: mainUrl, isVideo: mainIsVideo } = activeItem
    ? getItemThumbnail(activeItem)
    : { url: null, isVideo: false };

  return (
    <div className={ROOT_CLASS}>
      <GalleryModal items={items} initialIndex={activeIndex} ariaLabel={title}>
        <button type="button" className={MAIN_PREVIEW_BTN_CLASS} aria-label="Open gallery">
          {mainUrl ? (
            <Image
              src={mainUrl}
              alt={activeItem?.file?.alternativeText || `${title} (${activeIndex + 1})`}
              fill
              sizes="(min-width: 1024px) 680px, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="absolute inset-0 bg-neutral-300" />
          )}
          {mainIsVideo && (
            <span className="absolute inset-0 flex items-center justify-center">
              <PlayIcon size={48} />
            </span>
          )}
          <span className={MAIN_PREVIEW_OVERLAY_CLASS}>
            <ZoomIcon className={ZOOM_ICON_CLASS} />
          </span>
        </button>
      </GalleryModal>

      {showThumbs && (
        <div className={THUMBS_WRAPPER_CLASS}>
          <button type="button" onClick={() => goTo(activeIndex - 1)} className={NAV_BTN_CLASS} aria-label="Previous">
            <ArrowIcon direction="left" />
          </button>

          <div className={THUMB_LIST_CLASS}>
            {visibleThumbs.map((item, slotIndex) => {
              const realIndex = showThumbScroll ? thumbStart + slotIndex : slotIndex;
              return (
                <ModalThumbnail
                  key={item.id}
                  item={item}
                  isActive={activeIndex === realIndex}
                  onClick={() => goTo(realIndex)}
                />
              );
            })}
          </div>

          <button type="button" onClick={() => goTo(activeIndex + 1)} className={NAV_BTN_CLASS} aria-label="Next">
            <ArrowIcon direction="right" />
          </button>
        </div>
      )}
    </div>
  );
};

export default ArticleGallery;
