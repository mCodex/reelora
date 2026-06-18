import { faBackward } from '@fortawesome/free-solid-svg-icons/faBackward';
import { faBackwardStep } from '@fortawesome/free-solid-svg-icons/faBackwardStep';
import { faForward } from '@fortawesome/free-solid-svg-icons/faForward';
import { faForwardStep } from '@fortawesome/free-solid-svg-icons/faForwardStep';
import { faPause } from '@fortawesome/free-solid-svg-icons/faPause';
import { faPlay } from '@fortawesome/free-solid-svg-icons/faPlay';
import { faRotate } from '@fortawesome/free-solid-svg-icons/faRotate';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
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
}

/**
 * Bottom control bar overlaid on the video.
 *
 * Each button is a `Pressable` (auto-focusable on tvOS).  The play/pause
 * button switches to a replay icon once the video ends.  The seek bar
 * sits below the button row.
 */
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
}: BottomBarProps) {
  const isEnded = playState === 'ended';
  const showPlayButton = !isEnded;

  return (
    <Container>
      <GradientBackground />
      <ButtonRow>
        <ControlButton onPress={onPrev} accessibilityLabel="Previous video">
          <FontAwesomeIcon icon={faBackwardStep} size={20} color="#fff" />
        </ControlButton>

        <ControlButton
          onPress={onSkipBackward}
          accessibilityLabel="Skip back 10 seconds"
        >
          <FontAwesomeIcon icon={faBackward} size={20} color="#fff" />
        </ControlButton>

        <PlayButton
          onPress={onTogglePlay}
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
          onPress={onSkipForward}
          accessibilityLabel="Skip forward 10 seconds"
        >
          <FontAwesomeIcon icon={faForward} size={20} color="#fff" />
        </ControlButton>

        <ControlButton onPress={onNext} accessibilityLabel="Next video">
          <FontAwesomeIcon icon={faForwardStep} size={20} color="#fff" />
        </ControlButton>
      </ButtonRow>

      <SeekBar
        currentTime={currentTime}
        duration={duration}
        buffered={buffered}
        onSeek={onSeek}
      />
    </Container>
  );
}
