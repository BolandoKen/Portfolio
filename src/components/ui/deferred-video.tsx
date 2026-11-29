"use client";

import { useEffect, useRef, useState } from "react";

interface DeferredVideoProps {
  src: string;
  ariaLabel?: string;
  className?: string;
}

/**
 * Defers video network loading until near the viewport and toggles playback
 * based on visibility, respecting reduced-motion preferences.
 */
export function DeferredVideo({
  src,
  ariaLabel,
  className,
}: DeferredVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    const loadObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldLoad(true);
          loadObserver.disconnect();
        }
      },
      { rootMargin: "200px 0px" },
    );

    loadObserver.observe(el);
    return () => loadObserver.disconnect();
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !shouldLoad) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }

    const playObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          void el.play().catch(() => {
            // Ignore autoplay blocks; muted inline videos resume on interaction.
          });
        } else {
          el.pause();
        }
      },
      { threshold: 0.15 },
    );

    playObserver.observe(el);
    return () => playObserver.disconnect();
  }, [shouldLoad]);

  return (
    <video
      ref={videoRef}
      src={shouldLoad ? src : undefined}
      aria-label={ariaLabel}
      preload="none"
      loop
      muted
      playsInline
      className={className}
    />
  );
}
