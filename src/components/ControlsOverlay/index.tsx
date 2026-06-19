import type { ReactNode } from 'react';
import { useState } from 'react';
import { StyleSheet, TVFocusGuideView } from 'react-native';
import Animated, {
  useAnimatedStyle,
  withTiming,
} from 'react-native-reanimated';
import BottomBar from '../BottomBar';
import TopBar from '../TopBar';
import useFocusManagement from '../../hooks/useFocusManagement';

interface ControlsOverlayProps {
  show: boolean;
  playState: 'playing' | 'paused' | 'buffering' | 'ended';
  currentTime: number;
  duration: number;
  buffered: number;
  videoTitle: string;
  onBackPress: () => void;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
  onSkipForward: () => void;
  onSkipBackward: () => void;
  onNext: () => void;
  onPrev: () => void;
  children?: ReactNode;
}

/**
 * Full-screen overlay that wraps the top bar and bottom bar.
 *
 * Always rendered — never unmounts. Opacity animates via Reanimated so the
 * tvOS focus engine always finds the focusable children underneath.  When
 * hidden the overlay ignores pointer events entirely.
 */
export default function ControlsOverlay({
  show,
  playState,
  currentTime,
  duration,
  buffered,
  videoTitle,
  onBackPress,
  onTogglePlay,
  onSeek,
  onSkipForward,
  onSkipBackward,
  onNext,
  onPrev,
}: ControlsOverlayProps) {
  const rContainerStyle = useAnimatedStyle(() => ({
    opacity: withTiming(show ? 1 : 0, { duration: 200 }),
  }));

  const { isFirstFocus } = useFocusManagement(show);

  const [topBarBackRef, setTopBarBackRef] = useState<any>(null);
  const [playButtonRef, setPlayButtonRef] = useState<any>(null);

  return (
    <Animated.View
      style={[StyleSheet.absoluteFill, rContainerStyle]}
      pointerEvents={show ? 'auto' : 'none'}
    >
      <TVFocusGuideView style={StyleSheet.absoluteFill} autoFocus>
        <TopBar
          title={videoTitle}
          onBackPress={onBackPress}
          playButtonRef={playButtonRef}
          onBackRef={setTopBarBackRef}
        />

        <BottomBar
          playState={playState}
          currentTime={currentTime}
          duration={duration}
          buffered={buffered}
          onTogglePlay={onTogglePlay}
          onSeek={onSeek}
          onSkipForward={onSkipForward}
          onSkipBackward={onSkipBackward}
          onNext={onNext}
          onPrev={onPrev}
          topBarBackRef={topBarBackRef}
          hasTVPreferredFocus={isFirstFocus}
          onPlayButtonRef={setPlayButtonRef}
        />
      </TVFocusGuideView>
    </Animated.View>
  );
}
