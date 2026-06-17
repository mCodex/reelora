import { useNavigation } from '@react-navigation/native';
import { useState } from 'react';
import { TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';
import videoDb from '../../db/video';
import { HeaderContainer, HeaderTitle, Video, VideoContainer } from './styles';

const Home = () => {
  const navigation = useNavigation();

  const [videos] = useState(videoDb);

  const handleVideoPress = ({ title, uri }) => {
    navigation.navigate('FullScreenVideo', {
      videoTitle: title,
      videoUri: uri,
    });
  };

  const renderFlatListItem = ({ item }) => {
    return (
      <VideoContainer>
        <TouchableOpacity onPress={() => handleVideoPress(item)}>
          <Video source={{ uri: item.uri }} />
        </TouchableOpacity>
      </VideoContainer>
    );
  };

  return (
    <>
      <HeaderContainer>
        <HeaderTitle>Reelora</HeaderTitle>
      </HeaderContainer>

      <Animated.FlatList
        data={videos}
        horizontal
        renderItem={renderFlatListItem}
        contentContainerStyle={{ flexGrow: 1, justifyContent: 'center' }}
        keyExtractor={(item) => item.id.toString()}
      />
    </>
  );
};

export default Home;
