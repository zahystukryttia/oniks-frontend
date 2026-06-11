'use client';

import * as Dialog from '@radix-ui/react-dialog';
import Image from 'next/image';

import CloseIcon from '@/components/icons/CloseIcon';
import PlayIcon from '@/components/icons/PlayIcon';
import YoutubeEmbed from '@/components/YoutubeEmbed/YoutubeEmbed';
import { getYouTubeEmbedUrl, getYouTubeThumbnail } from '@/lib/youtube.util';
import { cn } from '@/utils/cn.util';

import { CLOSE_CLASS, CONTENT_CLASS, OVERLAY_CLASS } from './YoutubeVideo.styles';

type TYoutubeVideoProps = {
  videoUrl: string;
  posterUrl?: string;
  ariaLabel?: string;
  className?: string;
};

const YoutubeVideo = ({ videoUrl, posterUrl, ariaLabel = 'YouTube video', className }: TYoutubeVideoProps) => {
  const embedUrl = getYouTubeEmbedUrl(videoUrl);
  const thumbUrl = posterUrl ?? getYouTubeThumbnail(videoUrl) ?? undefined;

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label={`Play: ${ariaLabel}`}
          className={cn(
            'group bg-primary-main relative h-full w-full cursor-pointer overflow-hidden rounded-lg',
            className
          )}
        >
          {thumbUrl && <Image src={thumbUrl} alt="" fill className="object-cover" />}
          <span className="focus-visible:ring-accent-lemon absolute inset-0 flex items-center justify-center rounded-lg bg-black/20 transition-colors hover:bg-black/30 focus-visible:ring-2 focus-visible:outline-none focus-visible:ring-inset">
            <span className="rounded-full transition-transform group-hover:scale-110">
              <PlayIcon />
            </span>
          </span>
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={OVERLAY_CLASS} />
        <Dialog.Content
          className={CONTENT_CLASS}
          aria-label={ariaLabel}
          aria-describedby={undefined}
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <Dialog.Title className="sr-only">{ariaLabel}</Dialog.Title>
          <Dialog.Close className={CLOSE_CLASS} aria-label="Close video">
            <CloseIcon />
          </Dialog.Close>
          {embedUrl && <YoutubeEmbed src={embedUrl} />}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default YoutubeVideo;
