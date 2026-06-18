import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { Pressable, View } from 'react-native';
import { Container, GradientBackground, Title } from './styles';

interface TopBarProps {
  title: string;
  onBackPress: () => void;
  /** Passed as nextFocusDown so the user can arrow-down to BottomBar */
  focusDownTarget?: string;
}

/**
 * Top navigation bar overlaid on the video.
 *
 * The back button uses nextFocusDown to enable arrow-key navigation
 * to the BottomBar's PlayButton.
 */
export default function TopBar({
  title,
  onBackPress,
  focusDownTarget,
}: TopBarProps) {
  return (
    <Container>
      <GradientBackground />
      <Pressable
        testID="topbar-back"
        nextFocusDown={focusDownTarget as unknown as number | undefined}
        onPress={onBackPress}
        accessibilityRole="button"
        accessibilityLabel="Go back"
      >
        <FontAwesomeIcon icon={faArrowLeft} size={24} color="#fff" />
      </Pressable>
      <Title>{title}</Title>
      <View style={{ width: 40 }} />
    </Container>
  );
}
