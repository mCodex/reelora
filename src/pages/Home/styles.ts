import styled from '@emotion/native';
import Animated from 'react-native-reanimated';

import RNVideo from 'react-native-video';

export const HeaderContainer = styled(Animated.View)({
  backgroundColor: '#333',
  justifyContent: 'center',
  alignItems: 'center',
  paddingVertical: 20,
  marginBottom: 40,
});

export const HeaderTitle = styled(Animated.Text)({
  color: '#fff',
  fontSize: 30,
  fontWeight: 'bold',
});

export const Video = styled(RNVideo)({
  width: 500,
  height: 200,
});

export const VideoContainer = styled(Animated.View)({
  marginHorizontal: 10,
});
