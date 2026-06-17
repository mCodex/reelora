import { useRoute } from '@react-navigation/native';
import Video from 'react-native-video';

const FullScreenVideo = () => {
  const route = useRoute();

  const { videoUri } = route.params as {
    videoUri: string;
  };

  return <Video source={{ uri: videoUri }} controls fullscreen />;
};

export default FullScreenVideo;
