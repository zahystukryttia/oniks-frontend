'use client';

import PlayIcon from '@/components/icons/PlayIcon';
import VideoModal from '@/components/VideoModal/VideoModal';
import { cn } from '@/utils/cn.util';

import { PLAY_ICON_WRAPPER_CLASS, POSTER_OVERLAY_CLASS, ROOT_CLASS, VIDEO_CLASS } from './Video.styles';
import type { TVideoProps } from './Video.types';

const Video = ({ ariaLabel, className, loop = false, posterUrl, src }: TVideoProps) => {
  return (
    <div className={cn(ROOT_CLASS, className)}>
      <video src={src} poster={posterUrl} muted playsInline preload="metadata" tabIndex={-1} className={VIDEO_CLASS} />

      <VideoModal src={src} posterUrl={posterUrl} ariaLabel={ariaLabel} loop={loop}>
        <button type="button" aria-label={`Play: ${ariaLabel}`} className={POSTER_OVERLAY_CLASS}>
          <span className={PLAY_ICON_WRAPPER_CLASS}>
            <PlayIcon />
          </span>
        </button>
      </VideoModal>
    </div>
  );
};

export default Video;
