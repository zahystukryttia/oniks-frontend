'use client';

import Image from 'next/image';
import { useState } from 'react';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import Badge from '@/components/Badge/Badge';
import Carousel from '@/components/Carousel/Carousel';
import GalleryModal from '@/components/GalleryModal/GalleryModal';
import PlayIcon from '@/components/icons/PlayIcon';
import ZoomIcon from '@/components/icons/ZoomIcon';
import RichText from '@/components/RichText/RichText';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';
import type { TGalleryItem } from '@/models/galleryItem.model';
import { cn } from '@/utils/cn.util';

import {
  ARTICLE_CLASS,
  DESKTOP_GALLERY_CLASS,
  DESKTOP_LAYOUT_BASE_CLASS,
  MAIN_PREVIEW_BTN_CLASS,
  MAIN_PREVIEW_OVERLAY_CLASS,
  MOBILE_GALLERY_CLASS,
  MOBILE_LAYOUT_CLASS,
  NAV_BTN_CLASS,
  SLIDE_PLAY_OVERLAY_CLASS,
  SLIDE_VIDEO_CLASS,
  SLIDE_WRAPPER_CLASS,
  SUMMARY_CLASS,
  TAGS_CLASS,
  THUMB_ACTIVE_CLASS,
  THUMB_BASE_CLASS,
  THUMB_FALLBACK_CLASS,
  THUMB_INACTIVE_CLASS,
  THUMB_LIST_CLASS,
  THUMBS_WRAPPER_CLASS,
  TITLE_CLASS,
  ZOOM_ICON_CLASS,
} from './ProjectListItem.styles';
import type { TProjectListItemProps } from './ProjectListItem.types';

const THUMBS_VISIBLE = 3;

const ProjectListItem = ({ item, isReversed = false }: TProjectListItemProps) => {
  const { gallery, title, summary, tags } = item;

  const [activeIndex, setActiveIndex] = useState(0);
  const [thumbStart, setThumbStart] = useState(0);
  const activeItem = gallery[activeIndex] ?? null;

  if (gallery.length === 0 && !title) {
    return null;
  }

  const showThumbs = gallery.length >= 2;
  const showCarouselNav = gallery.length >= THUMBS_VISIBLE;
  const visibleThumbs = showCarouselNav ? gallery.slice(thumbStart, thumbStart + THUMBS_VISIBLE) : gallery;

  const goTo = (index: number) => {
    const wrapped = (index + gallery.length) % gallery.length;
    setActiveIndex(wrapped);
    if (showCarouselNav) {
      if (wrapped < thumbStart) {
        setThumbStart(wrapped);
      } else if (wrapped >= thumbStart + THUMBS_VISIBLE) {
        setThumbStart(wrapped - THUMBS_VISIBLE + 1);
      }
    }
  };

  const { shelterType } = item;
  const allTags = [
    ...(shelterType ? [{ id: -item.id, label: shelterType.name, isHighlighted: true }] : []),
    ...tags.map((tag) => ({ ...tag, isHighlighted: false })),
  ];

  const textColumn = (
    <div className="flex flex-col gap-6">
      <h3 className={TITLE_CLASS}>{title}</h3>
      {allTags.length > 0 && (
        <div className={TAGS_CLASS}>
          {allTags.map((tag) => (
            <Badge key={tag.id} className={tag.isHighlighted ? 'border-accent-lemon bg-accent-lemon' : undefined}>
              {tag.label}
            </Badge>
          ))}
        </div>
      )}
      {summary != null && <RichText content={summary} className={SUMMARY_CLASS} />}
    </div>
  );

  const mobileGallery = gallery.length > 0 && (
    <div className={MOBILE_GALLERY_CLASS}>
      <Carousel ariaLabel={title} loop>
        {gallery.map((galleryItem, index) => (
          <div key={galleryItem.id} className={SLIDE_WRAPPER_CLASS}>
            <SlideMedia item={galleryItem} fallbackAlt={`${title} (${index + 1})`} />
          </div>
        ))}
      </Carousel>
    </div>
  );

  const desktopGallery = gallery.length > 0 && (
    <div className={DESKTOP_GALLERY_CLASS}>
      <GalleryModal items={gallery} initialIndex={activeIndex} ariaLabel={title}>
        <button type="button" className={MAIN_PREVIEW_BTN_CLASS} aria-label={`Open gallery: ${title}`}>
          {activeItem && <MainPreview item={activeItem} fallbackAlt={`${title} (${activeIndex + 1})`} />}
          <span className={MAIN_PREVIEW_OVERLAY_CLASS}>
            <ZoomIcon className={ZOOM_ICON_CLASS} />
          </span>
        </button>
      </GalleryModal>

      {showThumbs && (
        <div className={THUMBS_WRAPPER_CLASS}>
          {showCarouselNav && (
            <button type="button" onClick={() => goTo(activeIndex - 1)} className={NAV_BTN_CLASS} aria-label="Previous">
              <ArrowIcon direction="left" />
            </button>
          )}

          <div className={THUMB_LIST_CLASS}>
            {visibleThumbs.map((galleryItem, slotIndex) => {
              const realIndex = showCarouselNav ? thumbStart + slotIndex : slotIndex;
              return (
                <button
                  key={galleryItem.id}
                  type="button"
                  onClick={() => goTo(realIndex)}
                  style={{ width: 190, height: 130 }}
                  className={cn(
                    THUMB_BASE_CLASS,
                    activeIndex === realIndex ? THUMB_ACTIVE_CLASS : THUMB_INACTIVE_CLASS
                  )}
                  aria-label={galleryItem.file?.alternativeText ?? `Media ${realIndex + 1}`}
                >
                  <ThumbnailPreview item={galleryItem} />
                </button>
              );
            })}
          </div>

          {showCarouselNav && (
            <button type="button" onClick={() => goTo(activeIndex + 1)} className={NAV_BTN_CLASS} aria-label="Next">
              <ArrowIcon direction="right" />
            </button>
          )}
        </div>
      )}
    </div>
  );

  return (
    <article className={ARTICLE_CLASS}>
      <div className={MOBILE_LAYOUT_CLASS}>
        {textColumn}
        {mobileGallery}
      </div>

      <div className={cn(DESKTOP_LAYOUT_BASE_CLASS, isReversed ? 'xl:flex-row-reverse' : 'xl:flex-row')}>
        {desktopGallery}
        {textColumn}
      </div>
    </article>
  );
};

type TMediaProps = { item: TGalleryItem; fallbackAlt: string };

const SlideMedia = ({ item, fallbackAlt }: TMediaProps) => {
  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    const thumbSrc = item.cover ? (resolveStrapiMediaUrl(item.cover.url) ?? null) : getYouTubeThumbnail(item.videoUrl);
    return (
      <>
        {thumbSrc && (
          <Image src={thumbSrc} alt={fallbackAlt} fill sizes="100vw" className="object-cover" draggable={false} />
        )}
        <span className={SLIDE_PLAY_OVERLAY_CLASS}>
          <PlayIcon />
        </span>
      </>
    );
  }

  const file = item.file;
  if (!file) return null;

  const isVideo = isStrapiVideo(file);
  const url = resolveStrapiMediaUrl(file.url)!;

  if (isVideo) {
    return <video src={url} muted playsInline preload="metadata" tabIndex={-1} className={SLIDE_VIDEO_CLASS} />;
  }

  return (
    <Image
      src={url}
      alt={file.alternativeText || fallbackAlt}
      fill
      sizes="100vw"
      className="object-cover"
      draggable={false}
    />
  );
};

const MainPreview = ({ item, fallbackAlt }: TMediaProps) => {
  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    const thumbSrc = item.cover ? (resolveStrapiMediaUrl(item.cover.url) ?? null) : getYouTubeThumbnail(item.videoUrl);
    return (
      <>
        {thumbSrc && (
          <Image src={thumbSrc} alt={fallbackAlt} fill sizes="662px" className="object-cover" draggable={false} />
        )}
        <span className={SLIDE_PLAY_OVERLAY_CLASS}>
          <PlayIcon size={40} />
        </span>
      </>
    );
  }

  const file = item.file;
  if (!file) return null;

  const isVideo = isStrapiVideo(file);
  const url = resolveStrapiMediaUrl(file.url)!;

  if (isVideo) {
    return (
      <>
        <video src={url} muted playsInline preload="metadata" tabIndex={-1} className={SLIDE_VIDEO_CLASS} />
        <span className={SLIDE_PLAY_OVERLAY_CLASS}>
          <PlayIcon size={40} />
        </span>
      </>
    );
  }

  return (
    <Image
      src={url}
      alt={file.alternativeText || fallbackAlt}
      fill
      sizes="662px"
      className="object-cover"
      draggable={false}
    />
  );
};

const ThumbnailPreview = ({ item }: { item: TGalleryItem }) => {
  let thumbSrc: string | null = null;
  let isVideo = false;

  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    thumbSrc = item.cover ? (resolveStrapiMediaUrl(item.cover.url) ?? null) : getYouTubeThumbnail(item.videoUrl);
    isVideo = true;
  } else if (item.file) {
    isVideo = isStrapiVideo(item.file);
    if (item.cover) {
      thumbSrc = resolveStrapiMediaUrl(item.cover.url) ?? null;
    } else if (!isVideo) {
      thumbSrc = resolveStrapiMediaUrl(item.file.url) ?? null;
    }
  }

  return (
    <>
      {thumbSrc ? (
        <Image src={thumbSrc} alt="" fill sizes="190px" className="object-cover" draggable={false} />
      ) : (
        <div className={THUMB_FALLBACK_CLASS} />
      )}
      {isVideo && (
        <span className={SLIDE_PLAY_OVERLAY_CLASS}>
          <PlayIcon size={28} />
        </span>
      )}
    </>
  );
};

export default ProjectListItem;
