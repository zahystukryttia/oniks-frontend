'use client';

import { useEffect, useId, useRef, useState } from 'react';

import { getYouTubeId } from '@/lib/youtube.util';

const ACCENT = '#ffbb27';
const TRACK_BG = 'rgba(255,255,255,0.25)';

const TOOLBAR_STYLE = {
  background: 'rgba(40,40,40,0.55)',
  backdropFilter: 'blur(8px)',
  border: '1px solid rgba(255,255,255,0.12)',
};

type TYTPlayerState = { PLAYING: number; PAUSED: number; ENDED: number };
type TYTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (value: number) => void;
  destroy: () => void;
  getIframe: () => HTMLIFrameElement;
};
type TYTPlayerOptions = {
  videoId: string;
  playerVars?: Record<string, number | string>;
  events?: {
    onReady?: (e: { target: TYTPlayer }) => void;
    onStateChange?: (e: { data: number }) => void;
  };
};
type TYT = {
  Player: new (el: string | HTMLElement, opts: TYTPlayerOptions) => TYTPlayer;
  PlayerState: TYTPlayerState;
};

declare global {
  interface Window {
    YT: TYT;
    onYouTubeIframeAPIReady: () => void;
  }
}

type TYoutubeBackgroundProps = {
  youtubeUrl: string;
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

const YoutubeBackground = ({ youtubeUrl }: TYoutubeBackgroundProps) => {
  const reactId = useId();
  const iframeId = `yt-bg-${reactId.replace(/:/g, '')}`;

  const containerRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<TYTPlayer | null>(null);
  const userPausedRef = useRef(false);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(1);
  const [isReady, setIsReady] = useState(false);

  const videoId = getYouTubeId(youtubeUrl);

  useEffect(() => {
    if (!videoId) return;

    const initPlayer = () => {
      playerRef.current = new window.YT.Player(iframeId, {
        videoId,
        playerVars: {
          autoplay: 1,
          mute: 1,
          loop: 1,
          playlist: videoId,
          controls: 0,
          rel: 0,
          modestbranding: 1,
          playsinline: 1,
          iv_load_policy: 3,
          disablekb: 1,
        },
        events: {
          onReady: (e) => {
            setIsReady(true);
            e.target.setVolume(100);
            setVolume(1);
            setIsMuted(true);
          },
          onStateChange: (e) => {
            setIsPlaying(e.data === window.YT?.PlayerState?.PLAYING);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        initPlayer();
      };

      if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        document.head.appendChild(script);
      }
    }

    return () => {
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, [videoId, iframeId]);

  // IntersectionObserver — пауза когда вне экрана
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !playerRef.current || !isReady) return;
        if (entry.isIntersecting && !userPausedRef.current) {
          playerRef.current.playVideo();
        } else if (!entry.isIntersecting) {
          playerRef.current.pauseVideo();
        }
      },
      { rootMargin: '400px 0px', threshold: 0 }
    );
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, [isReady]);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    if (isPlaying) {
      userPausedRef.current = true;
      p.pauseVideo();
    } else {
      userPausedRef.current = false;
      p.playVideo();
    }
  };

  const toggleMute = () => {
    const p = playerRef.current;
    if (!p) return;
    if (isMuted) {
      p.unMute();
      setIsMuted(false);
    } else {
      p.mute();
      setIsMuted(true);
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const p = playerRef.current;
    if (!p) return;
    const val = Number(e.target.value);
    p.setVolume(val * 100);
    setVolume(val);
    if (val === 0) {
      p.mute();
      setIsMuted(true);
    } else {
      p.unMute();
      setIsMuted(false);
    }
  };

  const handleFullscreen = () => {
    const iframe = playerRef.current?.getIframe();
    if (!iframe) return;

    type TFullscreenEl = HTMLElement & {
      webkitRequestFullscreen?: () => void;
      webkitEnterFullscreen?: () => void;
    };

    const iframeEl = iframe as TFullscreenEl;
    const containerEl = containerRef.current as TFullscreenEl | null;

    // iOS: try iframe first, then container
    if (iframeEl.webkitEnterFullscreen) {
      iframeEl.webkitEnterFullscreen();
      return;
    }
    if (iframeEl.webkitRequestFullscreen) {
      iframeEl.webkitRequestFullscreen();
      return;
    }

    // Android / desktop
    const el = containerEl ?? iframeEl;
    if (el.requestFullscreen) {
      void el.requestFullscreen().then(() => {
        const orientation = screen.orientation as ScreenOrientation & { lock?: (o: string) => Promise<void> };
        void orientation?.lock?.('landscape').catch(() => {});
      });

      const onFsChange = () => {
        if (!document.fullscreenElement) {
          const orientation = screen.orientation as ScreenOrientation & { unlock?: () => void };
          orientation?.unlock?.();
          document.removeEventListener('fullscreenchange', onFsChange);
        }
      };
      document.addEventListener('fullscreenchange', onFsChange);
    }
  };

  if (!videoId) return null;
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
      <div
        ref={containerRef}
        className="relative aspect-video w-full cursor-pointer overflow-hidden bg-black"
        onClick={togglePlay}
      >
        {/* YouTube iframe — oversized to clip title/controls bars */}
        <div
          id={iframeId}
          className="pointer-events-none absolute"
          suppressHydrationWarning
          style={{
            top: '50%',
            left: '50%',
            width: 'calc(100% + 4px)',
            height: 'calc(100% + 160px)',
            transform: 'translate(-50%, -50%)',
          }}
        />

        {/* Desktop toolbar */}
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

      {/* Mobile toolbar */}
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

export default YoutubeBackground;
