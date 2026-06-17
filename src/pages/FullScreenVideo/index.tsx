import { faArrowLeft } from '@fortawesome/free-solid-svg-icons/faArrowLeft';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { useNavigation, useRoute } from '@react-navigation/native';
import { Pressable, TVFocusGuideView, View } from 'react-native';
import Video from 'react-native-video';
import { HeaderContainer, HeaderTitle } from './styles';

const FullScreenVideo = () => {
  const route = useRoute();

  const navigation = useNavigation();

  const { videoTitle, videoUri } = route.params as {
    videoTitle: string;
    videoUri: string;
  };

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <>
      <HeaderContainer>
        <TVFocusGuideView>
          <Pressable
            hasTVPreferredFocus
            onPress={handleBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <FontAwesomeIcon icon={faArrowLeft} size={24} color="#fff" />
          </Pressable>
        </TVFocusGuideView>

        <HeaderTitle>{videoTitle}</HeaderTitle>

        <View style={{ width: 40 }} />
      </HeaderContainer>

      <Video source={{ uri: videoUri }} controls style={{ flex: 1 }} />
    </>
  );
};

export default FullScreenVideo;
