import { faBackward } from '@fortawesome/free-solid-svg-icons/faBackward';
import { faBackwardStep } from '@fortawesome/free-solid-svg-icons/faBackwardStep';
import { faForward } from '@fortawesome/free-solid-svg-icons/faForward';
import { faForwardStep } from '@fortawesome/free-solid-svg-icons/faForwardStep';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faRotate } from '@fortawesome/free-solid-svg-icons/faRotate';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';
import SeekBar from './SeekBar';
import { styles } from './styles';

interface BottomBarProps {
  playState: 'playing' | 'paused' | 'buffering' | 'ended';
  currentTime: number;
  duration: number;
  buffered: number;
  onTogglePlay: () => void;
  onSeek: (seconds: number) => void;
  onSkipForward: () => void;
  onSkipBackward: () => void;
  onNext: () => void;
  onPrev: () => void;
  topBarBackRef?: any;
  hasTVPreferredFocus?: boolean;
  onPlayButtonRef?: (ref: any) => void;
}

export default function BottomBar({
  playState,
  currentTime,
  duration,
  buffered,
  onTogglePlay,
  onSeek,
  onSkipForward,
  onSkipBackward,
  onNext,
  onPrev,
  topBarBackRef,
  hasTVPreferredFocus = false,
  onPlayButtonRef,
}: BottomBarProps) {
  const isEnded = playState === 'ended';
  const showPlayButton = !isEnded;

  const [prevRef, setPrevRef] = useState<any>(null);
  const [skipBackRef, setSkipBackRef] = useState<any>(null);
  const [playRef, setPlayRef] = useState<any>(null);
  const [skipFwdRef, setSkipFwdRef] = useState<any>(null);
  const [nextRef, setNextRef] = useState<any>(null);

  const capturePrev = useCallback((r: any) => setPrevRef(r), []);
  const captureSkipBack = useCallback((r: any) => setSkipBackRef(r), []);
  const capturePlay = useCallback(
    (r: any) => {
      setPlayRef(r);
      onPlayButtonRef?.(r);
    },
    [onPlayButtonRef],
  );
  const captureSkipFwd = useCallback((r: any) => setSkipFwdRef(r), []);
  const captureNext = useCallback((r: any) => setNextRef(r), []);

  return (
    <View style={styles.container}>
      <View style={styles.gradientBackground} />
      <View style={styles.buttonRow}>
        <Pressable
          ref={capturePrev}
          testID="bottombar-prev"
          onPress={onPrev}
          nextFocusRight={skipBackRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Previous video"
          style={({ focused }) => [
            styles.controlButton,
            focused ? styles.controlButtonFocused : styles.controlButtonUnfocused,
          ]}
        >
          <FontAwesomeIcon icon={faBackwardStep} size={20} color="#fff" />
        </Pressable>

        <Pressable
          ref={captureSkipBack}
          testID="bottombar-skipback"
          onPress={onSkipBackward}
          nextFocusLeft={prevRef}
          nextFocusRight={playRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Skip back 10 seconds"
          style={({ focused }) => [
            styles.controlButton,
            focused ? styles.controlButtonFocused : styles.controlButtonUnfocused,
          ]}
        >
          <FontAwesomeIcon icon={faBackward} size={20} color="#fff" />
        </Pressable>

        <Pressable
          ref={capturePlay}
          testID="bottombar-play"
          hasTVPreferredFocus={hasTVPreferredFocus}
          onPress={onTogglePlay}
          nextFocusLeft={skipBackRef}
          nextFocusRight={skipFwdRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel={playState === 'playing' ? 'Pause' : 'Play'}
          style={({ focused }) => [
            styles.playButton,
            focused && styles.playButtonFocused,
          ]}
        >
          <FontAwesomeIcon
            icon={
              showPlayButton
                ? playState === 'playing'
                  ? faPause
                  : faPlay
                : faRotate
            }
            size={24}
            color="#000"
          />
        </Pressable>

        <Pressable
          ref={captureSkipFwd}
          testID="bottombar-skipfwd"
          onPress={onSkipForward}
          nextFocusLeft={playRef}
          nextFocusRight={nextRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Skip forward 10 seconds"
          style={({ focused }) => [
            styles.controlButton,
            focused ? styles.controlButtonFocused : styles.controlButtonUnfocused,
          ]}
        >
          <FontAwesomeIcon icon={faForward} size={20} color="#fff" />
        </Pressable>

        <Pressable
          ref={captureNext}
          testID="bottombar-next"
          onPress={onNext}
          nextFocusLeft={skipFwdRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Next video"
          style={({ focused }) => [
            styles.controlButton,
            focused ? styles.controlButtonFocused : styles.controlButtonUnfocused,
          ]}
        >
          <FontAwesomeIcon icon={faForwardStep} size={20} color="#fff" />
        </Pressable>
      </View>

      <SeekBar
        currentTime={currentTime}
        duration={duration}
        buffered={buffered}
        onSeek={onSeek}
        seekBarRef={playRef}
        topBarBackRef={topBarBackRef}
      />
    </View>
  );
}
