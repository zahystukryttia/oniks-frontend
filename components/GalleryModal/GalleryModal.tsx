'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

import ArrowIcon from '@/components/ArrowIcon/ArrowIcon';
import CloseIcon from '@/components/icons/CloseIcon';
import PlayIcon from '@/components/icons/PlayIcon';
import { isStrapiVideo, resolveStrapiMediaUrl } from '@/lib/strapi/strapi.media';
import { getYouTubeEmbedUrl, getYouTubeThumbnail, isYouTubeUrl } from '@/lib/youtube.util';
import type { TGalleryItem } from '@/models/galleryItem.model';
import { cn } from '@/utils/cn.util';

import {
  CLOSE_BTN_CLASS,
  CONTENT_CLASS,
  DIALOG_INNER_CLASS,
  MEDIA_ITEM_IFRAME_CLASS,
  MEDIA_ITEM_VIDEO_CLASS,
  MEDIA_WRAPPER_CLASS,
  META_TAGS_CLASS,
  META_TITLE_CLASS,
  META_WRAPPER_CLASS,
  NAV_BTN_CLASS,
  OVERLAY_CLASS,
  TAG_CLASS,
  THUMBNAIL_ACTIVE_CLASS,
  THUMBNAIL_BASE_CLASS,
  THUMBNAIL_FALLBACK_CLASS,
  THUMBNAIL_INACTIVE_CLASS,
  THUMBNAIL_LIST_CLASS,
  THUMBNAIL_PLAY_OVERLAY_CLASS,
  THUMBNAIL_STRIP_CLASS,
} from './GalleryModal.styles';
import type { TGalleryModalProps, TModalTag } from './GalleryModal.types';

const GalleryModal = ({
  items,
  children,
  initialIndex = 0,
  ariaLabel = 'Gallery',
  isOpen,
  onClose,
  title,
  tags,
}: TGalleryModalProps) => {
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const isControlled = isOpen !== undefined;

  const handleOpenChange = (open: boolean) => {
    if (open) {
      setActiveIndex(initialIndex);
    } else if (isControlled) {
      onClose?.();
    }
  };

  const prev = () => setActiveIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setActiveIndex((i) => (i + 1) % items.length);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!(isControlled ? isOpen : true)) return;
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, isControlled, items.length]);

  const activeItem = items[activeIndex];
  const hasMeta = title || (tags && tags.length > 0);

  const prevIndex = (activeIndex - 1 + items.length) % items.length;
  const nextIndex = (activeIndex + 1) % items.length;
  const adjacentImageUrls =
    items.length > 1
      ? ([...new Set([items[prevIndex], items[nextIndex]])]
          .filter((item) => item?.file && !isStrapiVideo(item.file) && !item.videoUrl)
          .map((item) => resolveStrapiMediaUrl(item.file!.url))
          .filter(Boolean) as string[])
      : [];

  return (
    <Dialog.Root open={isControlled ? isOpen : undefined} onOpenChange={handleOpenChange}>
      {!isControlled && children && <Dialog.Trigger asChild>{children}</Dialog.Trigger>}

      <Dialog.Portal>
        <Dialog.Overlay className={OVERLAY_CLASS} />

        <Dialog.Content
          aria-label={ariaLabel}
          aria-describedby={undefined}
          onPointerDownOutside={(e) => e.preventDefault()}
          className={CONTENT_CLASS}
        >
          <Dialog.Title className="sr-only">{ariaLabel}</Dialog.Title>

          <div className={DIALOG_INNER_CLASS}>
            <Dialog.Close className={CLOSE_BTN_CLASS} aria-label="Close">
              <CloseIcon size={21} />
            </Dialog.Close>

            {hasMeta && (
              <div className={META_WRAPPER_CLASS}>
                {tags && tags.length > 0 && (
                  <div className={META_TAGS_CLASS}>
                    {tags.map((tag) => (
                      <span key={tag.id} className={TAG_CLASS}>
                        {tag.label}
                      </span>
                    ))}
                  </div>
                )}
                {title && <p className={META_TITLE_CLASS}>{title}</p>}
              </div>
            )}

            <div className={MEDIA_WRAPPER_CLASS}>
              {activeItem && <ModalMediaItem item={activeItem} />}
              {adjacentImageUrls.map((url) => (
                <Image
                  key={url}
                  src={url}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 900px, 100vw"
                  priority
                  aria-hidden
                  className="invisible"
                />
              ))}
            </div>

            {items.length > 1 && (
              <div className={THUMBNAIL_STRIP_CLASS}>
                <button type="button" onClick={prev} className={NAV_BTN_CLASS} aria-label="Previous">
                  <ArrowIcon direction="left" />
                </button>

                <div className={THUMBNAIL_LIST_CLASS}>
                  {items.map((item, index) => (
                    <ModalThumbnail
                      key={item.id}
                      item={item}
                      isActive={index === activeIndex}
                      onClick={() => setActiveIndex(index)}
                    />
                  ))}
                </div>

                <button type="button" onClick={next} className={NAV_BTN_CLASS} aria-label="Next">
                  <ArrowIcon direction="right" />
                </button>
              </div>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

const YoutubeEmbed = ({ src }: { src: string }) => {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="relative h-full w-full bg-black">
      {!loaded && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-white/20 border-t-white" />
        </div>
      )}
      <iframe
        key={src}
        src={src}
        className={MEDIA_ITEM_IFRAME_CLASS}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        title="YouTube video"
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
};

const ModalMediaItem = ({ item }: { item: TGalleryItem }) => {
  if (item.videoUrl && isYouTubeUrl(item.videoUrl)) {
    const embedUrl = getYouTubeEmbedUrl(item.videoUrl);
    return <YoutubeEmbed src={embedUrl ?? ''} />;
  }

  const file = item.file;
  if (!file) return null;

  const isVideo = isStrapiVideo(file);
  const url = resolveStrapiMediaUrl(file.url)!;

  if (isVideo) {
    return (
      <video
        key={file.id}
        src={url}
        controls
        playsInline
        preload="metadata"
        controlsList="nodownload nofullscreen noplaybackrate noremoteplayback"
        disablePictureInPicture
        className={MEDIA_ITEM_VIDEO_CLASS}
      />
    );
  }

  return (
    <Image
      key={file.id}
      src={url}
      alt={file.alternativeText ?? ''}
      fill
      sizes="(min-width: 1024px) 900px, 100vw"
      className="object-cover"
      draggable={false}
    />
  );
};

const ModalThumbnail = ({
  item,
  isActive,
  onClick,
}: {
  item: TGalleryItem;
  isActive: boolean;
  onClick: () => void;
}) => {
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

  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (isActive && ref.current) {
      ref.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [isActive]);

  return (
    <button
      ref={ref}
      type="button"
      onClick={onClick}
      style={{ width: 190, height: 130 }}
      className={cn(THUMBNAIL_BASE_CLASS, isActive ? THUMBNAIL_ACTIVE_CLASS : THUMBNAIL_INACTIVE_CLASS)}
      aria-label={item.file?.alternativeText ?? `Media ${item.id}`}
    >
      {thumbSrc ? (
        <Image src={thumbSrc} alt="" fill sizes="190px" className="object-cover" draggable={false} />
      ) : (
        <div className={THUMBNAIL_FALLBACK_CLASS} />
      )}
      {isVideo && (
        <span className={THUMBNAIL_PLAY_OVERLAY_CLASS}>
          <PlayIcon size={28} />
        </span>
      )}
    </button>
  );
};

export default GalleryModal;
export type { TModalTag };
