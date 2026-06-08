'use client';

import { useEffect, useRef } from 'react';

import { VIDEO_PLAYER_VIDEO_CLASS, VIDEO_PLAYER_WRAPPER_CLASS } from './VideoSection.styles';
import type { TVideoPlayerProps } from './VideoSection.types';

const LOOP_START = 0.3;
const LOOP_END_OFFSET = 1.5;

const VideoPlayer = ({ src }: TVideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const skipToStart = () => {
      if (video.currentTime < LOOP_START) {
        video.currentTime = LOOP_START;
      }
    };

    const handleTimeUpdate = () => {
      if (video.duration && video.currentTime >= video.duration - LOOP_END_OFFSET) {
        video.currentTime = LOOP_START;
      }
    };

    const handleEnded = () => {
      video.currentTime = LOOP_START;
      void video.play().catch(() => {});
    };

    video.addEventListener('loadedmetadata', skipToStart, { once: true });
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;

        if (entry.isIntersecting) {
          void video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { rootMargin: '400px 0px', threshold: 0 }
    );

    observer.observe(video);
    return () => {
      video.removeEventListener('loadedmetadata', skipToStart);
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      observer.disconnect();
    };
  }, []);

  return (
    <div className={VIDEO_PLAYER_WRAPPER_CLASS}>
      <video ref={videoRef} src={src} muted playsInline preload="auto" className={VIDEO_PLAYER_VIDEO_CLASS} />
    </div>
  );
};

export default VideoPlayer;
