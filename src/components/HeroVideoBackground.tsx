"use client";

import { useEffect, useRef, useState } from "react";

interface YTPlayer {
  mute: () => void;
  playVideo: () => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlayerState: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      host?: string;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayer }) => void;
        onStateChange?: (event: { target: YTPlayer; data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayer;
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeApi(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires browser environment"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof prevReady === "function") prevReady();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("YT.Player unavailable after iframe API load"));
    };

    const existing = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );
    if (!existing) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error("Failed to load YouTube iframe_api"));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

interface HeroVideoBackgroundProps {
  videoId: string;
  posterSrc: string;
  posterAlt: string;
  startSeconds: number;
  endSeconds?: number;
}

/** Fundo de video do Hero via YouTube IFrame API com corte de fade-in/out e fallback para imagem estatica. */
export function HeroVideoBackground({
  videoId,
  posterSrc,
  posterAlt,
  startSeconds,
  endSeconds,
}: HeroVideoBackgroundProps) {
  const hostRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [errorCode, setErrorCode] = useState<number | null>(null);

  useEffect(() => {
    const container = hostRef.current;
    if (!container) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    let cancelled = false;
    let player: YTPlayer | null = null;
    let pollId: ReturnType<typeof setInterval> | null = null;
    let revealTimer: ReturnType<typeof setTimeout> | null = null;
    let revealed = false;
    let revealScheduled = false;

    const scheduleReveal = () => {
      if (revealed || revealScheduled) return;
      revealScheduled = true;
      revealTimer = setTimeout(() => {
        if (!cancelled) {
          revealed = true;
          setIsVisible(true);
        }
      }, 350);
    };

    loadYouTubeApi()
      .then((YT) => {
        if (cancelled || !hostRef.current) return;

        hostRef.current.innerHTML = "";
        const mountNode = document.createElement("div");
        hostRef.current.appendChild(mountNode);

        player = new YT.Player(mountNode, {
          host: "https://www.youtube-nocookie.com",
          videoId,
          playerVars: {
            autoplay: 1,
            mute: 1,
            controls: 0,
            playsinline: 1,
            rel: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            start: Math.floor(startSeconds),
            origin: window.location.origin,
          },
          events: {
            onReady: ({ target }) => {
              if (cancelled) return;
              target.mute();
              target.seekTo(startSeconds, true);
              target.playVideo();
            },
            onStateChange: ({ target, data }) => {
              if (cancelled) return;
              if (data === 1) {
                const t = target.getCurrentTime();
                if (t < startSeconds - 0.5) {
                  target.seekTo(startSeconds, true);
                } else {
                  scheduleReveal();
                }
              } else if (data === 0) {
                target.seekTo(startSeconds, true);
                target.playVideo();
              }
            },
            onError: ({ data }) => {
              if (cancelled) return;
              setErrorCode(data);
              setIsVisible(false);
            },
          },
        });

        pollId = setInterval(() => {
          if (cancelled || !player) return;
          try {
            if (player.getPlayerState() !== 1) return;
            const t = player.getCurrentTime();
            const dur = player.getDuration();
            const loopEnd = endSeconds ?? (dur > startSeconds + 6 ? dur - 4 : 0);
            if (t < startSeconds - 0.5 || (loopEnd > 0 && t >= loopEnd)) {
              player.seekTo(startSeconds, true);
            } else if (!revealed && t >= startSeconds - 0.4) {
              scheduleReveal();
            }
          } catch {
            // Ignore transient player polling errors while mounting/unmounting
          }
        }, 200);
      })
      .catch(() => {
        if (!cancelled) setIsVisible(false);
      });

    return () => {
      cancelled = true;
      if (pollId) clearInterval(pollId);
      if (revealTimer) clearTimeout(revealTimer);
      if (player) {
        try {
          player.destroy();
        } catch {}
      }
      if (container) {
        container.innerHTML = "";
      }
    };
  }, [videoId, startSeconds, endSeconds]);

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      data-video-ready={isVisible ? "true" : "false"}
      data-video-error={errorCode !== null ? String(errorCode) : ""}
    >
      <img
        src={posterSrc}
        alt={posterAlt}
        className="absolute inset-0 h-full w-full object-cover"
      />

      <div
        aria-hidden="true"
        className={`absolute inset-0 overflow-hidden transition-opacity duration-500 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
        style={{ containerType: "size" }}
      >
        <div
          ref={hostRef}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 [&_iframe]:h-full [&_iframe]:w-full [&_iframe]:border-0"
          style={{
            width: "max(128cqw, calc(128cqh * 16 / 9))",
            height: "max(128cqh, calc(128cqw * 9 / 16))",
          }}
        />
      </div>
    </div>
  );
}
