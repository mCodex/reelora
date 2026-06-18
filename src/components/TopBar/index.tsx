import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { Pressable, View } from 'react-native';
import { Container, GradientBackground, Title } from './styles';

interface TopBarProps {
  title: string;
  onBackPress: () => void;
}

/**
 * Top navigation bar overlaid on the video.
 *
 * The back button is the first focusable element in the overlay.
 * The TVFocusGuideView's autoFocus prop ensures it receives focus
 * when controls appear.  The title is rendered as plain text (not focusable).
 */
export default function TopBar({ title, onBackPress }: TopBarProps) {
  return (
    <Container>
      <GradientBackground />
      <Pressable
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
