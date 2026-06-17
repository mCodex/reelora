import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { FlatList, TouchableOpacity, useTVEventHandler } from 'react-native';
import Video from '../../components/molecule/Video';
import videoDb from '../../db/video';

const Home = () => {
  const navigation = useNavigation();

  const [videos] = useState(videoDb);

  const [_lastEventType, setLastEventType] = useState('');

  const myTVEventHandler = (evt) => {
    setLastEventType(evt.eventType);
  };

  const handleVideoPress = (videoUri: string) => {
    // Navigate to the video player screen and pass the video URI
    navigation.navigate('FullScreenVideo', { videoUri });
  };

  useTVEventHandler(myTVEventHandler);

  return (
    <FlatList
      data={videos}
      horizontal
      renderItem={({ item }) => (
        <TouchableOpacity onPress={() => handleVideoPress(item.uri)}>
          <Video source={{ uri: item.uri }} />
        </TouchableOpacity>
      )}
      keyExtractor={(item) => item.id.toString()}
    />
  );
};

export default Home;
