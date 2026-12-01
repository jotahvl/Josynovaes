"use client";

import { useEffect, useRef, useState } from "react";

const MOBILE_PORTRAIT_QUERY = "(max-width: 767px) and (orientation: portrait)";

type VideoVariant = "desktop" | "mobile";

interface HeroVideoBackgroundProps {
  desktopSrc: string;
  mobileSrc: string;
  desktopPosterSrc: string;
  mobilePosterSrc: string;
  posterAlt: string;
}

/** Fundo de vídeo nativo do Hero em loop contínuo (desktop paisagem e mobile retrato), com pôster imediato e pausa fora da tela. */
export function HeroVideoBackground({
  desktopSrc,
  mobileSrc,
  desktopPosterSrc,
  mobilePosterSrc,
  posterAlt,
}: HeroVideoBackgroundProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const inViewRef = useRef(true);

  const [activeVariant, setActiveVariant] = useState<VideoVariant | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches) {
      setActiveVariant(null);
      return;
    }

    const mql = window.matchMedia(MOBILE_PORTRAIT_QUERY);
    const syncVariant = () => {
      const next: VideoVariant = mql.matches ? "mobile" : "desktop";
      setActiveVariant((prev) => {
        if (prev !== next) {
          setIsPlaying(false);
        }
        return next;
      });
    };

    syncVariant();
    mql.addEventListener("change", syncVariant);
    return () => {
      mql.removeEventListener("change", syncVariant);
    };
  }, []);

  const activeSrc =
    activeVariant === "mobile"
      ? mobileSrc
      : activeVariant === "desktop"
        ? desktopSrc
        : undefined;

  useEffect(() => {
    const video = videoRef.current;
    const root = rootRef.current;
    if (!video || !root || !activeSrc) return;

    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;

    const tryPlay = () => {
      if (!inViewRef.current) return;
      video.muted = true;
      const playPromise = video.play();
      if (playPromise) {
        playPromise.catch(() => {
          setIsPlaying(false);
        });
      }
    };

    const handleCanPlay = () => {
      if (video.paused && inViewRef.current) {
        tryPlay();
      }
    };

    video.addEventListener("canplay", handleCanPlay);
    tryPlay();

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nowInView = Boolean(entry?.isIntersecting);
        inViewRef.current = nowInView;
        if (!nowInView) {
          video.pause();
        } else if (video.paused) {
          tryPlay();
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(root);

    return () => {
      video.removeEventListener("canplay", handleCanPlay);
      observer.disconnect();
    };
  }, [activeSrc]);

  const activePoster =
    activeVariant === "mobile" ? mobilePosterSrc : desktopPosterSrc;

  return (
    <div
      ref={rootRef}
      className="pointer-events-none absolute inset-0 overflow-hidden"
      data-video-ready={isPlaying ? "true" : "false"}
      data-video-variant={activeVariant ?? "static"}
    >
      <picture>
        <source media={MOBILE_PORTRAIT_QUERY} srcSet={mobilePosterSrc} />
        <img
          src={desktopPosterSrc}
          alt={posterAlt}
          width={1920}
          height={840}
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />
      </picture>

      <video
        ref={videoRef}
        src={activeSrc}
        poster={activePoster}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        disablePictureInPicture
        disableRemotePlayback
        tabIndex={-1}
        aria-hidden="true"
        onPlaying={() => setIsPlaying(true)}
        onError={() => setIsPlaying(false)}
        className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
          isPlaying ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
