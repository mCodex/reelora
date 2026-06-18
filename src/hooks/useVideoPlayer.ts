import { useCallback, useEffect, useRef, useState } from 'react';
import type { OnLoadData, OnProgressData, VideoRef } from 'react-native-video';

const AUTO_HIDE_DELAY_MS = 4000;
const SKIP_DURATION_SEC = 10;

type PlayState = 'playing' | 'paused' | 'buffering' | 'ended';

export interface UseVideoPlayerOptions {
  onNext?: () => void;
  onPrev?: () => void;
}

export interface UseVideoPlayerReturn {
  videoRef: React.RefObject<VideoRef | null>;
  paused: boolean;
  playState: PlayState;
  currentTime: number;
  duration: number;
  buffered: number;
  showControls: boolean;
  togglePlay: () => void;
  seekTo: (seconds: number) => void;
  skipForward: () => void;
  skipBackward: () => void;
  goToNext: () => void;
  goToPrev: () => void;
  showControlsManually: () => void;
  onProgress: (data: OnProgressData) => void;
  onLoad: (data: OnLoadData) => void;
  onBuffer: (data: { isBuffering: boolean }) => void;
  onPlaybackRateChange: (data: { playbackRate: number }) => void;
  onEnd: () => void;
}

/**
 * Central video-player state and imperative controls.
 *
 * Manages play/pause, current position, duration, and an auto-hiding controls
 * overlay.  Designed to be consumed by `ControlsOverlay` and its children.
 */
export default function useVideoPlayer(
  options: UseVideoPlayerOptions = {},
): UseVideoPlayerReturn {
  const { onNext, onPrev } = options;

  const videoRef = useRef<VideoRef | null>(null);

  const [paused, setPaused] = useState(false);
  const [playState, setPlayState] = useState<PlayState>('playing');
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);

  const [showControls, setShowControls] = useState(true);
  const autoHideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const scheduleAutoHide = useCallback(() => {
    if (autoHideTimer.current) clearTimeout(autoHideTimer.current);
    autoHideTimer.current = setTimeout(() => {
      setShowControls(false);
    }, AUTO_HIDE_DELAY_MS);
  }, []);

  const showControlsManually = useCallback(() => {
    setShowControls(true);
    scheduleAutoHide();
  }, [scheduleAutoHide]);

  useEffect(() => {
    scheduleAutoHide();
    return () => {
      if (autoHideTimer.current) clearTimeout(autoHideTimer.current);
    };
  }, [scheduleAutoHide]);

  const togglePlay = useCallback(() => {
    setPaused((prev) => {
      const next = !prev;
      if (next) {
        setPlayState('paused');
      } else {
        setPlayState('playing');
      }
      return next;
    });
    showControlsManually();
  }, [showControlsManually]);

  const seekTo = useCallback(
    (seconds: number) => {
      videoRef.current?.seek(seconds);
      showControlsManually();
    },
    [showControlsManually],
  );

  const skipForward = useCallback(() => {
    const target = Math.min(currentTime + SKIP_DURATION_SEC, duration);
    videoRef.current?.seek(target);
    showControlsManually();
  }, [currentTime, duration, showControlsManually]);

  const skipBackward = useCallback(() => {
    const target = Math.max(currentTime - SKIP_DURATION_SEC, 0);
    videoRef.current?.seek(target);
    showControlsManually();
  }, [currentTime, showControlsManually]);

  const goToNext = useCallback(() => {
    onNext?.();
  }, [onNext]);

  const goToPrev = useCallback(() => {
    onPrev?.();
  }, [onPrev]);

  const onProgress = useCallback((data: OnProgressData) => {
    setCurrentTime(data.currentTime);
    setBuffered(data.playableDuration);
  }, []);

  const onLoad = useCallback((data: OnLoadData) => {
    setDuration(data.duration);
  }, []);

  const onBuffer = useCallback((data: { isBuffering: boolean }) => {
    if (data.isBuffering) {
      setPlayState('buffering');
    } else {
      setPlayState((prev) => (prev === 'buffering' ? 'playing' : prev));
    }
  }, []);

  const onPlaybackRateChange = useCallback(
    (data: { playbackRate: number }) => {
      if (!paused) {
        setPlayState(data.playbackRate > 0 ? 'playing' : 'paused');
      }
    },
    [paused],
  );

  const onEnd = useCallback(() => {
    setPlayState('ended');
    setShowControls(true);
    if (autoHideTimer.current) clearTimeout(autoHideTimer.current);
  }, []);

  return {
    videoRef,
    paused,
    playState,
    currentTime,
    duration,
    buffered,
    showControls,
    togglePlay,
    seekTo,
    skipForward,
    skipBackward,
    goToNext,
    goToPrev,
    showControlsManually,
    onProgress,
    onLoad,
    onBuffer,
    onPlaybackRateChange,
    onEnd,
  };
}
