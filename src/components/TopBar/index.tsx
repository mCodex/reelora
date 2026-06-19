import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useCallback } from 'react';
import { Pressable, View } from 'react-native';
import { Container, GradientBackground, Title } from './styles';

interface TopBarProps {
  title: string;
  onBackPress: () => void;
  /** Ref to BottomBar PlayButton — used for nextFocusDown on back button */
  playButtonRef?: any;
  /** Callback to provide the back button ref to the parent */
  onBackRef?: (ref: any) => void;
}

/**
 * Top navigation bar overlaid on the video.
 *
 * The back button stores its ref via onBackRef and uses playButtonRef
 * for nextFocusDown to enable arrow-key navigation to the PlayButton.
 */
export default function TopBar({
  title,
  onBackPress,
  playButtonRef,
  onBackRef,
}: TopBarProps) {
  const captureRef = useCallback(
    (ref: any) => onBackRef?.(ref),
    [onBackRef],
  );

  return (
    <Container>
      <GradientBackground />
      <Pressable
        ref={captureRef}
        testID="topbar-back"
        nextFocusDown={playButtonRef}
        onPress={onBackPress}
        accessibilityRole="button"
        accessibilityLabel="Go back"
        style={({ focused }) => [
          focused && { transform: [{ scale: 1.15 }] },
        ]}
      >
        <FontAwesomeIcon icon={faArrowLeft} size={24} color="#fff" />
      </Pressable>
      <Title>{title}</Title>
      <View style={{ width: 40 }} />
    </Container>
  );
}
