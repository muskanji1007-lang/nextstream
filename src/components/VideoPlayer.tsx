"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Minimize2,
  NotebookPen,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { Video } from "@/types/video";
import {
  PlaylistDropdown,
  type PlaylistEpisodeItem,
} from "@/components/PlaylistDropdown";

interface VideoPlayerProps {
  video: Video;
  seekTarget: { seconds: number; token: number } | null;
  onTimeUpdate: (seconds: number) => void;
  notesOpen: boolean;
  onToggleNotes: () => void;
}

const SPEED_OPTIONS = [1, 1.25, 1.5, 2] as const;

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  previousVideo: () => void;
  nextVideo: () => void;
  playVideoAt: (index: number) => void;
  seekTo: (seconds: number, allowSeekAhead: boolean) => void;
  setVolume: (volume: number) => void;
  mute: () => void;
  unMute: () => void;
  setPlaybackRate: (suggestedRate: number) => void;
  getCurrentTime: () => number;
  getDuration: () => number;
  getPlaylist: () => string[] | null;
  getPlaylistIndex: () => number;
  destroy: () => void;
}

interface YTNamespace {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId?: string;
      width?: string | number;
      height?: string | number;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: {
          data: number;
          target: YTPlayerInstance;
        }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTNamespace> | null = null;

function loadYouTubeIframeAPI(): Promise<YTNamespace> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("YouTube API requires a browser"));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTNamespace>((resolve, reject) => {
    const existingScript = document.querySelector(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (prevReady) prevReady();
      if (window.YT?.Player) {
        resolve(window.YT);
      } else {
        reject(new Error("YouTube Player failed to initialize"));
      }
    };

    if (!existingScript) {
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => {
        ytApiPromise = null;
        reject(new Error("Could not load YouTube IFrame API"));
      };
      document.head.appendChild(script);
    }
  });

  return ytApiPromise;
}

function formatSeconds(totalSeconds: number): string {
  if (!Number.isFinite(totalSeconds) || totalSeconds < 0) return "00:00";
  const clamped = Math.floor(totalSeconds);
  const hrs = Math.floor(clamped / 3600);
  const mins = Math.floor((clamped % 3600) / 60);
  const secs = clamped % 60;
  if (hrs > 0) {
    return `${hrs}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function mapYouTubeError(code: number): string {
  switch (code) {
    case 2:
      return "Invalid video ID or request parameter.";
    case 5:
      return "HTML5 video playback error in this browser.";
    case 100:
      return "This video was removed or marked private.";
    case 101:
    case 150:
      return "Embedding has been disabled by the video owner.";
    default:
      return "Unable to load this video right now.";
  }
}

export function VideoPlayer({
  video,
  seekTarget,
  onTimeUpdate,
  notesOpen,
  onToggleNotes,
}: VideoPlayerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const ytHostRef = useRef<HTMLDivElement>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const htmlVideoRef = useRef<HTMLVideoElement | null>(null);

  const hasYouTubeSource = Boolean(video.youtubeId || video.playlistId);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(80);
  const [isMuted, setIsMuted] = useState(false);
  const [playbackRate, setPlaybackRate] =
    useState<(typeof SPEED_OPTIONS)[number]>(1);
  const [playlistIds, setPlaylistIds] = useState<string[]>([]);
  const [currentEpisodeIndex, setCurrentEpisodeIndex] = useState(0);
  const [episodeTitles, setEpisodeTitles] = useState<Record<string, string>>(
    {}
  );
  const fetchedPlaylistKeyRef = useRef<string | null>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(
    !hasYouTubeSource && !video.videoUrl
      ? "No playable video source configured for this lesson."
      : null
  );
  const [reloadNonce, setReloadNonce] = useState(0);

  const onTimeUpdateRef = useRef(onTimeUpdate);
  useEffect(() => {
    onTimeUpdateRef.current = onTimeUpdate;
  }, [onTimeUpdate]);

  const updateTime = useCallback((seconds: number) => {
    const safe = Number.isFinite(seconds) && seconds >= 0 ? seconds : 0;
    setCurrentTime(safe);
    onTimeUpdateRef.current(safe);
  }, []);

  const syncPlaylistMeta = useCallback(
    (target: YTPlayerInstance) => {
      if (!video.playlistId) return;
      try {
        const list = target.getPlaylist();
        const index = target.getPlaylistIndex();
        if (Array.isArray(list) && list.length > 0) {
          setPlaylistIds(list);
          setCurrentEpisodeIndex(Math.max(0, index));

          const fetchKey = `${video.playlistId}:${list.length}`;
          if (fetchedPlaylistKeyRef.current !== fetchKey) {
            fetchedPlaylistKeyRef.current = fetchKey;
            const extraIds = list.slice(15, 40).join(",");
            const query = new URLSearchParams({ list: video.playlistId });
            if (extraIds) query.set("extraIds", extraIds);

            fetch(`/api/youtube-playlist?${query.toString()}`)
              .then((res) => (res.ok ? res.json() : null))
              .then(
                (
                  data: {
                    items?: Array<{ videoId: string; title: string }>;
                  } | null
                ) => {
                  if (!data?.items) return;
                  const nextMap: Record<string, string> = {};
                  for (const item of data.items) {
                    nextMap[item.videoId] = item.title;
                  }
                  setEpisodeTitles((prev) => ({ ...prev, ...nextMap }));
                }
              )
              .catch(() => {
                // Keep fallback Lecture N labels if title fetch fails
              });
          }
        }
      } catch {
        // Ignore playlist inspection errors
      }
    },
    [video.playlistId]
  );

  const episodes: PlaylistEpisodeItem[] = useMemo(() => {
    return playlistIds.map((id, idx) => ({
      index: idx,
      videoId: id,
      title: episodeTitles[id] ?? `Lecture ${idx + 1}`,
    }));
  }, [playlistIds, episodeTitles]);

  // Initialize YouTube IFrame Player for single videos and playlists
  useEffect(() => {
    if (!hasYouTubeSource) return;

    let cancelled = false;
    const hostEl = ytHostRef.current;
    if (!hostEl) return;

    hostEl.innerHTML = "";
    const mountDiv = document.createElement("div");
    mountDiv.className = "h-full w-full";
    hostEl.appendChild(mountDiv);

    loadYouTubeIframeAPI()
      .then((YT) => {
        if (cancelled) return;

        const playerVars: Record<string, string | number> = {
          controls: 0,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
          enablejsapi: 1,
          origin: window.location.origin,
        };

        if (video.playlistId) {
          playerVars.listType = "playlist";
          playerVars.list = video.playlistId;
        }

        const player = new YT.Player(mountDiv, {
          ...(video.youtubeId ? { videoId: video.youtubeId } : {}),
          width: "100%",
          height: "100%",
          playerVars,
          events: {
            onReady: ({ target }) => {
              if (cancelled) return;
              ytPlayerRef.current = target;
              setIsReady(true);
              setErrorMessage(null);
              target.setVolume(volume);
              if (isMuted) target.mute();
              const realDuration = target.getDuration();
              if (Number.isFinite(realDuration) && realDuration > 0) {
                setDuration(realDuration);
              }
              syncPlaylistMeta(target);
            },
            onStateChange: ({ data, target }) => {
              if (cancelled) return;
              const realDuration = target.getDuration();
              if (Number.isFinite(realDuration) && realDuration > 0) {
                setDuration(realDuration);
              }
              syncPlaylistMeta(target);
              if (data === YT.PlayerState.PLAYING) {
                setIsPlaying(true);
              } else if (
                data === YT.PlayerState.PAUSED ||
                data === YT.PlayerState.ENDED
              ) {
                setIsPlaying(false);
                updateTime(target.getCurrentTime());
              }
            },
            onError: ({ data }) => {
              if (cancelled) return;
              setIsPlaying(false);
              setIsReady(false);
              setErrorMessage(mapYouTubeError(data));
            },
          },
        });

        ytPlayerRef.current = player;
      })
      .catch((err: unknown) => {
        if (cancelled) return;
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Could not initialize video player."
        );
      });

    return () => {
      cancelled = true;
      try {
        ytPlayerRef.current?.destroy();
      } catch {
        // Ignore cleanup errors if iframe already detached
      }
      ytPlayerRef.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [video.youtubeId, video.playlistId, hasYouTubeSource, reloadNonce]);

  // Poll real current time from YouTube player ONLY while playing (never fake progress)
  useEffect(() => {
    if (!hasYouTubeSource || !isPlaying || errorMessage) return;

    const timer = setInterval(() => {
      const player = ytPlayerRef.current;
      if (!player) return;
      try {
        const time = player.getCurrentTime();
        const total = player.getDuration();
        if (Number.isFinite(total) && total > 0) {
          setDuration(total);
        }
        if (Number.isFinite(time)) {
          updateTime(time);
        }
      } catch {
        // Ignore transient read errors while player transitions
      }
    }, 250);

    return () => clearInterval(timer);
  }, [hasYouTubeSource, isPlaying, errorMessage, updateTime]);

  // Sync fullscreen state
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", handleFsChange);
    return () => document.removeEventListener("fullscreenchange", handleFsChange);
  }, []);

  const seekTo = useCallback(
    (seconds: number) => {
      if (errorMessage) return;
      const maxTime = duration > 0 ? duration : Number.MAX_SAFE_INTEGER;
      const clamped = Math.max(0, Math.min(seconds, maxTime));

      if (hasYouTubeSource && ytPlayerRef.current && isReady) {
        ytPlayerRef.current.seekTo(clamped, true);
        updateTime(clamped);
      } else if (htmlVideoRef.current) {
        htmlVideoRef.current.currentTime = clamped;
        updateTime(clamped);
      }
    },
    [errorMessage, duration, hasYouTubeSource, isReady, updateTime]
  );

  // Handle external seek requests (Chapters or pinned Notes)
  useEffect(() => {
    if (!seekTarget) return;
    seekTo(seekTarget.seconds);
    if (hasYouTubeSource && ytPlayerRef.current && isReady) {
      ytPlayerRef.current.playVideo();
    } else if (htmlVideoRef.current) {
      void htmlVideoRef.current.play();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [seekTarget]);

  const togglePlay = () => {
    if (errorMessage) return;

    if (hasYouTubeSource) {
      const player = ytPlayerRef.current;
      if (!player || !isReady) return;
      if (isPlaying) {
        player.pauseVideo();
      } else {
        player.playVideo();
      }
      return;
    }

    const el = htmlVideoRef.current;
    if (!el) return;
    if (el.paused) {
      void el.play().catch(() => {
        setErrorMessage("Playback was blocked or the video source failed.");
      });
    } else {
      el.pause();
    }
  };

  const handleEpisodeStep = (direction: "prev" | "next") => {
    if (!video.playlistId || !ytPlayerRef.current || !isReady) return;
    if (direction === "prev") {
      ytPlayerRef.current.previousVideo();
    } else {
      ytPlayerRef.current.nextVideo();
    }
  };

  const handleSelectEpisode = (index: number) => {
    if (!video.playlistId || !ytPlayerRef.current || !isReady) return;
    setCurrentEpisodeIndex(index);
    ytPlayerRef.current.playVideoAt(index);
  };

  const handleVolumeChange = (nextVolume: number) => {
    const clamped = Math.max(0, Math.min(100, nextVolume));
    setVolume(clamped);
    const shouldMute = clamped === 0;
    setIsMuted(shouldMute);

    if (hasYouTubeSource && ytPlayerRef.current && isReady) {
      ytPlayerRef.current.setVolume(clamped);
      if (shouldMute) {
        ytPlayerRef.current.mute();
      } else {
        ytPlayerRef.current.unMute();
      }
    } else if (htmlVideoRef.current) {
      htmlVideoRef.current.volume = clamped / 100;
      htmlVideoRef.current.muted = shouldMute;
    }
  };

  const toggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);

    if (hasYouTubeSource && ytPlayerRef.current && isReady) {
      if (nextMuted) {
        ytPlayerRef.current.mute();
      } else {
        ytPlayerRef.current.unMute();
        if (volume === 0) {
          setVolume(50);
          ytPlayerRef.current.setVolume(50);
        }
      }
    } else if (htmlVideoRef.current) {
      htmlVideoRef.current.muted = nextMuted;
    }
  };

  const handleSpeedSelect = (rate: (typeof SPEED_OPTIONS)[number]) => {
    setPlaybackRate(rate);
    if (hasYouTubeSource && ytPlayerRef.current && isReady) {
      ytPlayerRef.current.setPlaybackRate(rate);
    } else if (htmlVideoRef.current) {
      htmlVideoRef.current.playbackRate = rate;
    }
  };

  const toggleFullscreen = async () => {
    const container = containerRef.current;
    if (!container) return;
    try {
      if (document.fullscreenElement) {
        await document.exitFullscreen();
      } else {
        await container.requestFullscreen();
      }
    } catch {
      // Ignore fullscreen denial from browser policy
    }
  };

  const handleRetry = () => {
    setErrorMessage(null);
    setIsReady(false);
    setIsPlaying(false);
    updateTime(0);
    setReloadNonce((n) => n + 1);
  };

  const youtubeWatchUrl = video.playlistId
    ? `https://www.youtube.com/playlist?list=${video.playlistId}`
    : video.youtubeId
      ? `https://www.youtube.com/watch?v=${video.youtubeId}`
      : null;

  const progressPercent =
    duration > 0 ? Math.min(100, (currentTime / duration) * 100) : 0;

  return (
    <div
      ref={containerRef}
      className="flex flex-col rounded-xl border border-[#262a34] bg-[#111318]"
    >
      {/* Video viewport */}
      <div className="relative aspect-video w-full overflow-hidden rounded-t-xl bg-[#0a0c10]">
        {errorMessage ? (
          <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d94848]/40 bg-[#d94848]/15 text-[#d94848]">
              <AlertTriangle className="h-6 w-6" />
            </span>
            <h2 className="mt-3 text-base font-semibold text-[#f1f2f4]">
              Video unavailable
            </h2>
            <p className="mt-1 max-w-md text-sm text-[#9298a5]">
              {errorMessage}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={handleRetry}
                className="rounded-lg bg-[#d94848] px-4 py-2 text-xs font-semibold text-[#f1f2f4] transition-colors hover:bg-[#c53b3b]"
              >
                Retry playback
              </button>
              {youtubeWatchUrl && (
                <a
                  href={youtubeWatchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#262a34] bg-[#161920] px-4 py-2 text-xs font-medium text-[#f1f2f4] transition-colors hover:border-[#3b4252]"
                >
                  Open on YouTube
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        ) : hasYouTubeSource ? (
          <>
            <div ref={ytHostRef} className="h-full w-full" />
            {!isReady && (
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#0f1115]/80">
                <span className="text-xs font-medium text-[#9298a5]">
                  {video.playlistId
                    ? "Loading playlist player..."
                    : "Loading video player..."}
                </span>
              </div>
            )}
          </>
        ) : (
          <video
            key={`${video.id}-${reloadNonce}`}
            ref={htmlVideoRef}
            src={video.videoUrl}
            poster={video.thumbnail}
            playsInline
            onClick={togglePlay}
            onLoadedMetadata={(e) => {
              const el = e.currentTarget;
              setIsReady(true);
              if (Number.isFinite(el.duration) && el.duration > 0) {
                setDuration(el.duration);
              }
              el.volume = volume / 100;
              el.muted = isMuted;
              el.playbackRate = playbackRate;
            }}
            onTimeUpdate={(e) => updateTime(e.currentTarget.currentTime)}
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            onError={() => {
              setIsPlaying(false);
              setIsReady(false);
              setErrorMessage(
                "Could not play this video URL. Check that the source file exists and is supported."
              );
            }}
            className="h-full w-full cursor-pointer object-contain"
          />
        )}
      </div>

      {/* Playlist Episode Bar */}
      {video.playlistId && !errorMessage && (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#262a34] bg-[#12151b] px-4 py-2">
          <PlaylistDropdown
            episodes={episodes}
            currentIndex={currentEpisodeIndex}
            disabled={!isReady}
            onSelectEpisode={handleSelectEpisode}
          />

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={!isReady}
              onClick={() => handleEpisodeStep("prev")}
              className="inline-flex items-center gap-1 rounded-md border border-[#262a34] bg-[#161920] px-2.5 py-1.5 text-xs font-medium text-[#f1f2f4] transition-colors hover:border-[#3b4252] disabled:opacity-50"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              Prev
            </button>
            <button
              type="button"
              disabled={!isReady}
              onClick={() => handleEpisodeStep("next")}
              className="inline-flex items-center gap-1 rounded-md border border-[#262a34] bg-[#161920] px-2.5 py-1.5 text-xs font-medium text-[#f1f2f4] transition-colors hover:border-[#3b4252] disabled:opacity-50"
            >
              Next
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Controls bar */}
      <div className="rounded-b-xl border-t border-[#262a34] bg-[#161920] px-4 py-3">
        {/* Progress scrubber */}
        <div className="mb-2.5 flex items-center gap-3">
          <input
            type="range"
            min={0}
            max={duration > 0 ? duration : 0}
            step={1}
            value={Math.min(currentTime, duration > 0 ? duration : 0)}
            disabled={!isReady || Boolean(errorMessage) || duration <= 0}
            onChange={(e) => seekTo(Number(e.target.value))}
            aria-label="Seek video timeline"
            style={{
              background: `linear-gradient(to right, #d94848 ${progressPercent}%, #262a34 ${progressPercent}%)`,
            }}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-full accent-[#d94848] disabled:cursor-not-allowed disabled:opacity-50"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          {/* Left controls */}
          <div className="flex flex-wrap items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={togglePlay}
              disabled={!isReady || Boolean(errorMessage)}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#d94848] text-[#f1f2f4] transition-colors hover:bg-[#c53b3b] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4" />
              ) : (
                <Play className="ml-0.5 h-4 w-4 fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={() => seekTo(currentTime - 10)}
              disabled={!isReady || Boolean(errorMessage)}
              aria-label="Seek backward 10 seconds"
              title="Back 10s"
              className="flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#9298a5] transition-colors hover:bg-[#1d212a] hover:text-[#f1f2f4] disabled:opacity-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>10s</span>
            </button>

            <button
              type="button"
              onClick={() => seekTo(currentTime + 10)}
              disabled={!isReady || Boolean(errorMessage)}
              aria-label="Seek forward 10 seconds"
              title="Forward 10s"
              className="flex h-8 items-center gap-1 rounded-lg px-2 text-xs font-medium text-[#9298a5] transition-colors hover:bg-[#1d212a] hover:text-[#f1f2f4] disabled:opacity-50"
            >
              <span>10s</span>
              <RotateCw className="h-3.5 w-3.5" />
            </button>

            {/* Volume */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={toggleMute}
                disabled={!isReady || Boolean(errorMessage)}
                aria-label={isMuted ? "Unmute" : "Mute"}
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#9298a5] transition-colors hover:bg-[#1d212a] hover:text-[#f1f2f4] disabled:opacity-50"
              >
                {isMuted || volume === 0 ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </button>

              <input
                type="range"
                min={0}
                max={100}
                value={isMuted ? 0 : volume}
                disabled={!isReady || Boolean(errorMessage)}
                onChange={(e) => handleVolumeChange(Number(e.target.value))}
                aria-label="Volume"
                className="hidden h-1 w-16 cursor-pointer accent-[#d94848] sm:block"
              />
            </div>

            <span className="font-mono text-xs text-[#9298a5]">
              {formatSeconds(currentTime)} /{" "}
              {duration > 0 ? formatSeconds(duration) : "--:--"}
            </span>
          </div>

          {/* Right controls */}
          <div className="flex items-center gap-1.5">
            <div
              className="flex items-center rounded-lg border border-[#262a34] bg-[#0f1115] p-0.5"
              role="group"
              aria-label="Playback speed"
            >
              {SPEED_OPTIONS.map((rate) => {
                const active = playbackRate === rate;
                return (
                  <button
                    key={rate}
                    type="button"
                    disabled={!isReady || Boolean(errorMessage)}
                    onClick={() => handleSpeedSelect(rate)}
                    className={`rounded-md px-2 py-1 font-mono text-[11px] font-medium transition-colors ${
                      active
                        ? "bg-[#d94848] text-[#f1f2f4]"
                        : "text-[#9298a5] hover:text-[#f1f2f4]"
                    }`}
                  >
                    {rate}x
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onToggleNotes}
              aria-label="Toggle lesson notes"
              className={`flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
                notesOpen
                  ? "border-[#d94848] bg-[#d94848]/15 text-[#f1f2f4]"
                  : "border-[#262a34] bg-[#0f1115] text-[#9298a5] hover:text-[#f1f2f4]"
              }`}
            >
              <NotebookPen className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Notes</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#262a34] bg-[#0f1115] text-[#9298a5] transition-colors hover:text-[#f1f2f4]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-4 w-4" />
              ) : (
                <Maximize2 className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
