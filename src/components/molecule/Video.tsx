import VideoPlayer from 'react-native-video';

const Video = ({ source }: { source: { uri: string } }) => {
  return (
    <VideoPlayer source={source} style={{ width: 300, height: 200 }} repeat />
  );
};

export default Video;
