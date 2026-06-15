'use client';

import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';

import { VIDEO_PLAYER_VIDEO_CLASS, VIDEO_PLAYER_WRAPPER_CLASS } from './VideoSection.styles';
import type { TVideoPlayerProps } from './VideoSection.types';

const VOLUME_KEY = 'video-player-volume';
const MUTED_KEY = 'video-player-muted';

const LOOP_START = 1.0;
const LOOP_END_OFFSET = 1.5;
const ACCENT = '#ffbb27';
const TRACK_BG = 'rgba(255,255,255,0.25)';

const TOOLBAR_STYLE = {
  background: 'rgba(40,40,40,0.55)',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.12)',
};

const IconPlay = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const IconPause = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
  </svg>
);

const IconVolume = ({ muted, volume }: { muted: boolean; volume: number }) => {
  if (muted || volume === 0)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06a8.99 8.99 0 0 0 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
      </svg>
    );
  if (volume < 0.5)
    return (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.5 12A4.5 4.5 0 0 0 16 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM5 9v6h4l5 5V4L9 9H5z" />
      </svg>
    );
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
    </svg>
  );
};

const IconFullscreen = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
  </svg>
);

const VideoPlayer = ({ src }: TVideoPlayerProps) => {
  const t = useTranslations('videoPlayer');
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [showSoundHint, setShowSoundHint] = useState(false);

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

    const savedVolume = Number(localStorage.getItem(VOLUME_KEY) ?? 1);
    const savedMuted = localStorage.getItem(MUTED_KEY) !== 'false';
    video.volume = savedVolume;
    video.muted = savedMuted;
    setVolume(savedVolume);
    setIsMuted(savedMuted);

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    video.addEventListener('loadedmetadata', skipToStart, { once: true });
    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting && !userPausedRef.current) {
          void video.play().catch(() => {
            video.muted = true;
            setIsMuted(true);
            setShowSoundHint(true);
            void video.play().catch(() => {});
          });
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
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      observer.disconnect();
    };
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = !video.muted;
    setIsMuted(video.muted);
    setShowSoundHint(false);
    localStorage.setItem(MUTED_KEY, String(video.muted));
  };

  const handleSoundHintClick = () => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    setIsMuted(false);
    setShowSoundHint(false);
    localStorage.setItem(MUTED_KEY, 'false');
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const video = videoRef.current;
    if (!video) return;
    const val = Number(e.target.value);
    video.volume = val;
    video.muted = val === 0;
    setVolume(val);
    setIsMuted(val === 0);
    setShowSoundHint(false);
    localStorage.setItem(VOLUME_KEY, String(val));
    localStorage.setItem(MUTED_KEY, String(val === 0));
  };

  const handleFullscreen = () => {
    const video = videoRef.current;
    if (!video) return;

    const iosVideo = video as HTMLVideoElement & { webkitEnterFullscreen?: () => void };
    if (iosVideo.webkitEnterFullscreen) {
      // iOS: нативний плеєр сам повертає екран
      iosVideo.webkitEnterFullscreen();
    } else if (video.requestFullscreen) {
      void video.requestFullscreen().then(() => {
        // Android: запитуємо landscape після входу у fullscreen
        const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
        if (orientation?.lock) {
          void orientation.lock('landscape').catch(() => {});
        }
      });

      // Повертаємо орієнтацію при виході з fullscreen
      const handleFullscreenChange = () => {
        if (!document.fullscreenElement) {
          const orientation = screen.orientation as ScreenOrientation & { unlock?: () => void };
          orientation?.unlock?.();
          document.removeEventListener('fullscreenchange', handleFullscreenChange);
        }
      };
      document.addEventListener('fullscreenchange', handleFullscreenChange);
    }
  };

  const fillPct = (isMuted ? 0 : volume) * 100;
  const verticalSliderStyle = {
    background: `linear-gradient(to top, ${ACCENT} 0%, ${ACCENT} ${fillPct}%, ${TRACK_BG} ${fillPct}%, ${TRACK_BG} 100%)`,
    writingMode: 'vertical-lr' as React.CSSProperties['writingMode'],
    direction: 'rtl' as React.CSSProperties['direction'],
    width: '4px',
    height: '80px',
  };
  const horizontalSliderStyle = {
    background: `linear-gradient(to right, ${ACCENT} 0%, ${ACCENT} ${fillPct}%, ${TRACK_BG} ${fillPct}%, ${TRACK_BG} 100%)`,
    flex: '1',
    height: '4px',
  };

  return (
    <div className="flex flex-col">
      <div className={`${VIDEO_PLAYER_WRAPPER_CLASS} cursor-pointer`} onClick={!showSoundHint ? togglePlay : undefined}>
        <video
          ref={videoRef}
          src={src}
          muted
          playsInline
          preload="none"
          className={VIDEO_PLAYER_VIDEO_CLASS}
          suppressHydrationWarning
        />

        {/* Sound hint overlay */}
        {showSoundHint && (
          <button
            onClick={handleSoundHintClick}
            className="absolute inset-0 flex cursor-pointer items-center justify-center"
          >
            <div
              className="flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90"
              style={{
                background: 'rgba(26,26,26,0.7)',
                backdropFilter: 'blur(8px)',
                border: '1px solid rgba(255,255,255,0.15)',
              }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={ACCENT}>
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
              {t('clickForSound')}
            </div>
          </button>
        )}

        {/* Desktop toolbar — vertical, top right */}
        <div
          className="absolute top-4 right-4 hidden flex-col items-center gap-2 rounded-xl px-2 py-3 md:flex"
          style={TOOLBAR_STYLE}
          onClick={(e) => e.stopPropagation()}
        >
          <button
            onClick={togglePlay}
            aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-70"
            style={{ color: ACCENT }}
          >
            {isPlaying ? <IconPause /> : <IconPlay />}
          </button>

          <div className="h-px w-5 bg-white/20" />

          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={isMuted ? 0 : volume}
            onChange={handleVolumeChange}
            aria-label="Гучність"
            className="video-volume-slider cursor-pointer appearance-none rounded-full outline-none"
            style={verticalSliderStyle}
          />

          <button
            onClick={toggleMute}
            aria-label={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
          >
            <IconVolume muted={isMuted} volume={volume} />
          </button>

          <div className="h-px w-5 bg-white/20" />

          <button
            onClick={handleFullscreen}
            aria-label="На весь екран"
            className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
          >
            <IconFullscreen />
          </button>
        </div>

        <style>{`
        .video-volume-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 12px;
          height: 12px;
          border-radius: 50%;
          background: ${ACCENT};
          cursor: pointer;
          box-shadow: 0 0 0 3px rgba(255,187,39,0.25);
          transition: transform 0.15s ease, box-shadow 0.15s ease;
        }
        .video-volume-slider::-webkit-slider-thumb:hover {
          transform: scale(1.25);
          box-shadow: 0 0 0 4px rgba(255,187,39,0.35);
        }
        .video-volume-slider::-moz-range-thumb {
          width: 12px;
          height: 12px;
          border: none;
          border-radius: 50%;
          background: ${ACCENT};
          cursor: pointer;
        }
      `}</style>
      </div>

      {/* Mobile toolbar — below video */}
      <div
        className="flex items-center gap-3 px-4 py-1 md:hidden"
        style={{ background: 'rgba(26,26,26,0.65)', backdropFilter: 'blur(6px)', borderTop: `2px solid ${ACCENT}` }}
      >
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Пауза' : 'Відтворити'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center transition-opacity hover:opacity-70"
          style={{ color: ACCENT }}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            {isPlaying ? <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>

        <div className="h-5 w-px shrink-0 bg-white/20" />

        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Увімкнути звук' : 'Вимкнути звук'}
          className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
        >
          <IconVolume muted={isMuted} volume={volume} />
        </button>

        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={isMuted ? 0 : volume}
          onChange={handleVolumeChange}
          aria-label="Гучність"
          className="video-volume-slider cursor-pointer appearance-none rounded-full outline-none"
          style={horizontalSliderStyle}
        />

        <div className="ml-auto">
          <button
            onClick={handleFullscreen}
            aria-label="На весь екран"
            className="flex h-11 w-11 cursor-pointer items-center justify-center text-white/70 transition-colors hover:text-white"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
              <path d="M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
