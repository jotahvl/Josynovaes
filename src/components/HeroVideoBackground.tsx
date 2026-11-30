"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

interface YTPlayer {
  mute: () => void;
  playVideo: () => void;
  pauseVideo: () => void;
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

/** Fundo de video do Hero via YouTube IFrame API com controle visivel de pausa e fallback para imagem estatica. */
export function HeroVideoBackground({
  videoId,
  posterSrc,
  posterAlt,
  startSeconds,
  endSeconds,
}: HeroVideoBackgroundProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const revealTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const cancelledRef = useRef(false);
  const userPausedRef = useRef(false);
  const inViewRef = useRef(true);

  const [isVisible, setIsVisible] = useState(false);
  const [userPaused, setUserPaused] = useState(false);
  const [canControl, setCanControl] = useState(false);
  const [errorCode, setErrorCode] = useState<number | null>(null);

  function clearRevealTimer() {
    if (revealTimerRef.current) {
      clearTimeout(revealTimerRef.current);
      revealTimerRef.current = null;
    }
  }

  function revealAfterDelay(delayMs = 3200) {
    clearRevealTimer();
    if (cancelledRef.current || userPausedRef.current || !inViewRef.current) return;
    revealTimerRef.current = setTimeout(() => {
      revealTimerRef.current = null;
      if (cancelledRef.current || userPausedRef.current || !inViewRef.current) return;
      try {
        if (playerRef.current && playerRef.current.getPlayerState() === 1) {
          setIsVisible(true);
        }
      } catch {
        // Ignore transient state errors
      }
    }, delayMs);
  }

  useEffect(() => {
    const container = hostRef.current;
    const rootEl = rootRef.current;
    if (!container || !rootEl) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    cancelledRef.current = false;
    setCanControl(true);

    let player: YTPlayer | null = null;
    let pollId: ReturnType<typeof setInterval> | null = null;
    let observer: IntersectionObserver | null = null;

    observer = new IntersectionObserver(
      ([entry]) => {
        const nowInView = Boolean(entry?.isIntersecting);
        if (nowInView === inViewRef.current) return;
        inViewRef.current = nowInView;

        if (!player) return;
        try {
          if (!nowInView) {
            clearRevealTimer();
            setIsVisible(false);
            player.pauseVideo();
          } else if (!userPausedRef.current) {
            setIsVisible(false);
            player.playVideo();
            revealAfterDelay(3200);
          }
        } catch {
          // Ignore transient state errors during player lifecycle
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(rootEl);

    loadYouTubeApi()
      .then((YT) => {
        if (cancelledRef.current || !hostRef.current) return;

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
              if (cancelledRef.current) return;
              playerRef.current = target;
              target.mute();
              if (inViewRef.current && !userPausedRef.current) {
                if (target.getCurrentTime() < startSeconds - 0.5) {
                  target.seekTo(startSeconds, true);
                }
                target.playVideo();
              }
            },
            onStateChange: ({ target, data }) => {
              if (cancelledRef.current) return;
              if (data === 1) {
                const t = target.getCurrentTime();
                if (t < startSeconds - 0.5) {
                  clearRevealTimer();
                  setIsVisible(false);
                  target.seekTo(startSeconds, true);
                } else {
                  revealAfterDelay(3200);
                }
              } else if (data === 2 || data === 3) {
                clearRevealTimer();
                setIsVisible(false);
              } else if (data === 0) {
                if (inViewRef.current && !userPausedRef.current) {
                  clearRevealTimer();
                  setIsVisible(false);
                  target.seekTo(startSeconds, true);
                  target.playVideo();
                }
              }
            },
            onError: ({ data }) => {
              if (cancelledRef.current) return;
              clearRevealTimer();
              setErrorCode(data);
              setIsVisible(false);
            },
          },
        });

        pollId = setInterval(() => {
          if (cancelledRef.current || !player || userPausedRef.current || !inViewRef.current) return;
          try {
            if (player.getPlayerState() !== 1) return;
            const t = player.getCurrentTime();
            const dur = player.getDuration();
            const loopEnd = endSeconds ?? (dur > startSeconds + 6 ? dur - 4 : 0);
            if (t < startSeconds - 0.5 || (loopEnd > 0 && t >= loopEnd)) {
              clearRevealTimer();
              setIsVisible(false);
              player.seekTo(startSeconds, true);
              revealAfterDelay(1200);
            }
          } catch {
            // Ignore transient player polling errors while mounting/unmounting
          }
        }, 200);
      })
      .catch(() => {
        if (!cancelledRef.current) setIsVisible(false);
      });

    return () => {
      cancelledRef.current = true;
      playerRef.current = null;
      clearRevealTimer();
      if (observer) observer.disconnect();
      if (pollId) clearInterval(pollId);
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

  function handleTogglePause() {
    const nextPaused = !userPaused;
    userPausedRef.current = nextPaused;
    setUserPaused(nextPaused);

    const player = playerRef.current;
    if (!player) return;

    try {
      if (nextPaused) {
        clearRevealTimer();
        setIsVisible(false);
        player.pauseVideo();
      } else {
        setIsVisible(false);
        player.mute();
        player.playVideo();
        revealAfterDelay(3200);
      }
    } catch {
      // Fallback safely to static poster if player throws
    }
  }

  const showVideoLayer = isVisible && !userPaused;

  return (
    <div
      ref={rootRef}
      className="absolute inset-0 overflow-hidden"
      data-video-ready={showVideoLayer ? "true" : "false"}
      data-video-paused={userPaused ? "true" : "false"}
      data-video-error={errorCode !== null ? String(errorCode) : ""}
    >
      <img
        src={posterSrc}
        alt={posterAlt}
        width={1600}
        height={1067}
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover"
      />

      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-opacity duration-500 ${
          showVideoLayer ? "opacity-100" : "opacity-0"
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

      {canControl && errorCode === null && (
        <button
          type="button"
          onClick={handleTogglePause}
          aria-pressed={userPaused}
          aria-label={userPaused ? "Reproduzir vídeo de abertura" : "Pausar vídeo de abertura"}
          className="btn-nowrap absolute right-4 top-4 z-20 inline-flex min-h-11 cursor-pointer items-center gap-2 whitespace-nowrap rounded-[var(--radius-sm)] border border-[var(--color-rule-dark)] bg-[var(--color-field)] px-4 text-xs font-medium text-[var(--color-on-dark)] transition-colors duration-[var(--dur-micro)] hover:bg-[var(--color-accent)] md:right-8 md:top-6 lg:right-12"
        >
          {userPaused ? (
            <>
              <Play className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reproduzir</span>
            </>
          ) : (
            <>
              <Pause className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Pausar</span>
            </>
          )}
        </button>
      )}
    </div>
  );
}
