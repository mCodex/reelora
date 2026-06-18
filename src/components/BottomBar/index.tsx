import { faBackward } from '@fortawesome/free-solid-svg-icons/faBackward';
import { faBackwardStep } from '@fortawesome/free-solid-svg-icons/faBackwardStep';
import { faForward } from '@fortawesome/free-solid-svg-icons/faForward';
import { faForwardStep } from '@fortawesome/free-solid-svg-icons/faForwardStep';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faRotate } from '@fortawesome/free-solid-svg-icons/faRotate';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useState } from 'react';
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
  /** testID of the TopBar back button — used for nextFocusUp on PlayButton */
  focusUpTarget?: string;
  /** Should the PlayButton claim initial focus? */
  hasTVPreferredFocus?: boolean;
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
  focusUpTarget,
  hasTVPreferredFocus = false,
}: BottomBarProps) {
  const isEnded = playState === 'ended';
  const showPlayButton = !isEnded;
  const [focusedId, setFocusedId] = useState<string | null>(null);

  return (
    <Container>
      <GradientBackground />
      <ButtonRow>
        <ControlButton
          testID="bottombar-prev"
          onPress={onPrev}
          focused={focusedId === 'bottombar-prev'}
          onFocus={() => setFocusedId('bottombar-prev')}
          onBlur={() => setFocusedId(null)}
          nextFocusRight={'bottombar-skipback' as unknown as number | undefined}
          nextFocusUp={focusUpTarget as unknown as number | undefined}
          accessibilityLabel="Previous video"
        >
          <FontAwesomeIcon icon={faBackwardStep} size={20} color="#fff" />
        </ControlButton>

        <ControlButton
          testID="bottombar-skipback"
          onPress={onSkipBackward}
          focused={focusedId === 'bottombar-skipback'}
          onFocus={() => setFocusedId('bottombar-skipback')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={'bottombar-prev' as unknown as number | undefined}
          nextFocusRight={'bottombar-play' as unknown as number | undefined}
          nextFocusUp={focusUpTarget as unknown as number | undefined}
          accessibilityLabel="Skip back 10 seconds"
        >
          <FontAwesomeIcon icon={faBackward} size={20} color="#fff" />
        </ControlButton>

        <PlayButton
          testID="bottombar-play"
          hasTVPreferredFocus={hasTVPreferredFocus}
          onPress={onTogglePlay}
          focused={focusedId === 'bottombar-play'}
          onFocus={() => setFocusedId('bottombar-play')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={'bottombar-skipback' as unknown as number | undefined}
          nextFocusRight={'bottombar-skipfwd' as unknown as number | undefined}
          nextFocusUp={focusUpTarget as unknown as number | undefined}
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
          testID="bottombar-skipfwd"
          onPress={onSkipForward}
          focused={focusedId === 'bottombar-skipfwd'}
          onFocus={() => setFocusedId('bottombar-skipfwd')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={'bottombar-play' as unknown as number | undefined}
          nextFocusRight={'bottombar-next' as unknown as number | undefined}
          nextFocusUp={focusUpTarget as unknown as number | undefined}
          accessibilityLabel="Skip forward 10 seconds"
        >
          <FontAwesomeIcon icon={faForward} size={20} color="#fff" />
        </ControlButton>

        <ControlButton
          testID="bottombar-next"
          onPress={onNext}
          focused={focusedId === 'bottombar-next'}
          onFocus={() => setFocusedId('bottombar-next')}
          onBlur={() => setFocusedId(null)}
          nextFocusLeft={'bottombar-skipfwd' as unknown as number | undefined}
          nextFocusUp={focusUpTarget as unknown as number | undefined}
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
        focusUpTarget="bottombar-play"
        focusDownTarget={focusUpTarget}
      />
    </Container>
  );
}
