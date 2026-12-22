import { useEffect, useRef } from 'react';
import landingVideo from '../vid/landingpage.mp4';

const VIDEO_URL = landingVideo;

const FADE_DURATION = 0.5;
const RESTART_DELAY_MS = 100;

export function VideoBackground() {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let rafId: number | null = null;
    let restartTimeout: ReturnType<typeof setTimeout> | null = null;
    let isResetting = false;
    let isUnmounted = false;

    video.style.opacity = '0';

    const updateOpacity = () => {
      if (isUnmounted) return;

      if (!isResetting && video.duration && Number.isFinite(video.duration)) {
        const { currentTime, duration } = video;
        let opacity = 1;

        if (currentTime < FADE_DURATION) {
          opacity = Math.max(0, Math.min(1, currentTime / FADE_DURATION));
        } else if (duration - currentTime < FADE_DURATION) {
          opacity = Math.max(0, Math.min(1, (duration - currentTime) / FADE_DURATION));
        }

        video.style.opacity = String(opacity);
      }

      rafId = requestAnimationFrame(updateOpacity);
    };

    const handleEnded = () => {
      isResetting = true;
      video.style.opacity = '0';

      if (restartTimeout !== null) {
        clearTimeout(restartTimeout);
      }

      restartTimeout = setTimeout(() => {
        if (isUnmounted) return;
        video.currentTime = 0;

        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise
            .then(() => {
              isResetting = false;
            })
            .catch(() => {
              isResetting = false;
            });
        } else {
          isResetting = false;
        }
      }, RESTART_DELAY_MS);
    };

    video.addEventListener('ended', handleEnded);
    video.play().catch(() => {});
    rafId = requestAnimationFrame(updateOpacity);

    return () => {
      isUnmounted = true;
      video.removeEventListener('ended', handleEnded);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
      if (restartTimeout !== null) {
        clearTimeout(restartTimeout);
      }
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      <video
        ref={videoRef}
        src={VIDEO_URL}
        autoPlay
        muted
        playsInline
        preload="auto"
        className="h-full w-full object-cover transition-none will-change-[opacity]"
        style={{ opacity: 0 }}
      />
      {/* Bottom-to-top fade starting at 50% of the screen */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0) 50%, rgba(255, 255, 255, 1) 100%)',
        }}
      />
    </div>
  );
}
