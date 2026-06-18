import { faBackward } from '@fortawesome/free-solid-svg-icons/faBackward';
import { faBackwardStep } from '@fortawesome/free-solid-svg-icons/faBackwardStep';
import { faForward } from '@fortawesome/free-solid-svg-icons/faForward';
import { faForwardStep } from '@fortawesome/free-solid-svg-icons/faForwardStep';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faRotate } from '@fortawesome/free-solid-svg-icons/faRotate';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import type { ReactNode } from 'react';
import { useCallback, useState } from 'react';
import SeekBar from './SeekBar';
import {
  ButtonRow,
  Container,
  ControlButton,
  GradientBackground,
  PlayButton,
} from './styles';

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
  /** Ref to the TopBar back button — used for nextFocusUp on all BottomBar buttons */
  topBarBackRef?: any;
  /** Should the PlayButton claim initial focus? */
  hasTVPreferredFocus?: boolean;
  /** Callback to provide the PlayButton ref to the parent */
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
  const [focusedId, setFocusedId] = useState<string | null>(null);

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
    <Container>
      <GradientBackground />
      <ButtonRow>
        <ControlButton
          ref={capturePrev}
          testID="bottombar-prev"
          onPress={onPrev}
          focused={focusedId === 'bottombar-prev'}
          onFocus={() => setFocusedId('bottombar-prev')}
          onBlur={() => setFocusedId(null)}
          nextFocusRight={skipBackRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Previous video"
        >
          <FontAwesomeIcon icon={faBackwardStep} size={20} color="#fff" />
        </ControlButton>

        <ControlButton
          ref={captureSkipBack}
          testID="bottombar-skipback"
          onPress={onSkipBackward}
          focused={focusedId === 'bottombar-skipback'}
          onFocus={() => setFocusedId('bottombar-skipback')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={prevRef}
          nextFocusRight={playRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Skip back 10 seconds"
        >
          <FontAwesomeIcon icon={faBackward} size={20} color="#fff" />
        </ControlButton>

        <PlayButton
          ref={capturePlay}
          testID="bottombar-play"
          hasTVPreferredFocus={hasTVPreferredFocus}
          onPress={onTogglePlay}
          focused={focusedId === 'bottombar-play'}
          onFocus={() => setFocusedId('bottombar-play')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={skipBackRef}
          nextFocusRight={skipFwdRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel={playState === 'playing' ? 'Pause' : 'Play'}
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
        </PlayButton>

        <ControlButton
          ref={captureSkipFwd}
          testID="bottombar-skipfwd"
          onPress={onSkipForward}
          focused={focusedId === 'bottombar-skipfwd'}
          onFocus={() => setFocusedId('bottombar-skipfwd')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={playRef}
          nextFocusRight={nextRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Skip forward 10 seconds"
        >
          <FontAwesomeIcon icon={faForward} size={20} color="#fff" />
        </ControlButton>

        <ControlButton
          ref={captureNext}
          testID="bottombar-next"
          onPress={onNext}
          focused={focusedId === 'bottombar-next'}
          onFocus={() => setFocusedId('bottombar-next')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={skipFwdRef}
          nextFocusUp={topBarBackRef}
          accessibilityLabel="Next video"
        >
          <FontAwesomeIcon icon={faForwardStep} size={20} color="#fff" />
        </ControlButton>
      </ButtonRow>

      <SeekBar
        currentTime={currentTime}
        duration={duration}
        buffered={buffered}
        onSeek={onSeek}
        seekBarRef={playRef}
        topBarBackRef={topBarBackRef}
      />
    </Container>
  );
}
