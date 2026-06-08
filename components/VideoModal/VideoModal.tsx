'use client';

import * as Dialog from '@radix-ui/react-dialog';
import { useEffect, useRef } from 'react';

import CloseIcon from '@/components/icons/CloseIcon';

import { CLOSE_CLASS, CONTENT_CLASS, OVERLAY_CLASS, VIDEO_CLASS } from './VideoModal.styles';
import type { TVideoModalProps } from './VideoModal.types';

const VideoModal = ({ src, posterUrl, ariaLabel, children, loop = false }: TVideoModalProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = videoRef.current;
    if (!node) {
      return;
    }
    void node.play().catch(() => {});
  }, []);

  const handleOpenAutoFocus = (event: Event) => {
    event.preventDefault();
    videoRef.current?.focus();
  };

  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>{children}</Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className={OVERLAY_CLASS} />
        <Dialog.Content
          className={CONTENT_CLASS}
          aria-label={ariaLabel}
          aria-describedby={undefined}
          onOpenAutoFocus={handleOpenAutoFocus}
          onPointerDownOutside={(e) => e.preventDefault()}
        >
          <Dialog.Title className="sr-only">{ariaLabel}</Dialog.Title>

          <Dialog.Close className={CLOSE_CLASS} aria-label="Close video">
            <CloseIcon />
          </Dialog.Close>

          <video
            ref={videoRef}
            src={src}
            poster={posterUrl}
            controls
            controlsList="nodownload nofullscreen noplaybackrate noremoteplayback"
            disablePictureInPicture
            loop={loop}
            playsInline
            preload="metadata"
            className={VIDEO_CLASS}
          />
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default VideoModal;
