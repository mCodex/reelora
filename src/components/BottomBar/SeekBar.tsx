import styled from '@emotion/native';
import { useCallback, useState } from 'react';
import { Pressable, View } from 'react-native';

/** Formats a time in seconds to "M:SS" or "-M:SS". */
function formatTime(totalSeconds: number, withSign: boolean = false): string {
  const abs = Math.abs(Math.floor(totalSeconds));
  const m = Math.floor(abs / 60);
  const s = abs % 60;
  const sign = withSign && totalSeconds < 0 ? '-' : '';
  return `${sign}${m}:${s.toString().padStart(2, '0')}`;
}

const Track = styled.View({
  width: '100%',
  height: 6,
  backgroundColor: 'rgba(255, 255, 255, 0.2)',
  borderRadius: 3,
  overflow: 'hidden',
});

const ProgressFill = styled.View({
  height: '100%',
  backgroundColor: '#fff',
  borderRadius: 3,
});

const BufferedFill = styled.View({
  height: '100%',
  backgroundColor: 'rgba(255, 255, 255, 0.3)',
  borderRadius: 3,
  position: 'absolute',
  top: 0,
  left: 0,
});

const TimeRow = styled.View({
  flexDirection: 'row',
  justifyContent: 'space-between',
  width: '100%',
  marginTop: 8,
});

const TimeLabel = styled.Text({
  color: 'rgba(255, 255, 255, 0.8)',
  fontSize: 14,
  fontVariant: ['tabular-nums'],
});

interface SeekBarProps {
  currentTime: number;
  duration: number;
  /** 0-1 fraction of the video buffered */
  buffered: number;
  /** Called when the user taps a position on the bar */
  onSeek: (seconds: number) => void;
}

/**
 * Horizontal seek / progress bar with elapsed and remaining time labels.
 *
 * Tapping anywhere on the bar jumps the video to that position. The elapsed
 * label uses tabular-nums so digits do not shift as time changes.
 */
export default function SeekBar({
  currentTime,
  duration,
  buffered,
  onSeek,
}: SeekBarProps) {
  const [trackWidth, setTrackWidth] = useState(600);
  const progress = duration > 0 ? currentTime / duration : 0;
  const bufferedProgress = duration > 0 ? buffered / duration : 0;
  const remaining = currentTime - duration;

  const handlePress = useCallback(
    (e: { nativeEvent: { locationX: number } }) => {
      const ratio = Math.min(
        Math.max(e.nativeEvent.locationX / trackWidth, 0),
        1,
      );
      onSeek(ratio * duration);
    },
    [trackWidth, duration, onSeek],
  );

  return (
    <View style={{ width: '100%', maxWidth: 600, marginTop: 12 }}>
      <Pressable
        onLayout={(e) => setTrackWidth(e.nativeEvent.layout.width)}
        onPress={handlePress}
        accessibilityRole="adjustable"
        accessibilityLabel="Video seek bar"
        accessibilityValue={{
          min: 0,
          max: duration,
          now: currentTime,
        }}
      >
        <Track>
          <BufferedFill style={{ width: `${bufferedProgress * 100}%` }} />
          <ProgressFill style={{ width: `${progress * 100}%` }} />
        </Track>
      </Pressable>
      <TimeRow>
        <TimeLabel>{formatTime(currentTime)}</TimeLabel>
        <TimeLabel>{formatTime(remaining, true)}</TimeLabel>
      </TimeRow>
    </View>
  );
}

export { formatTime };
