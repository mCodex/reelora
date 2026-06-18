import { useNavigation, useRoute } from '@react-navigation/native';
import { StyleSheet, useTVEventHandler } from 'react-native';
import Video from 'react-native-video';
import ControlsOverlay from '../../components/ControlsOverlay';
import useVideoPlayer from '../../hooks/useVideoPlayer';

/**
 * Full-screen video player page with custom tvOS controls.
 *
 * The overlay stays mounted at all times so the tvOS focus engine can
 * always find the buttons.  A `useTVEventHandler` catches any remote
 * tap / keyboard press and re-shows the controls when they were hidden.
 */
const FullScreenVideo = () => {
  const route = useRoute();
  const navigation = useNavigation();

  const { videoTitle, videoUri } = route.params as {
    videoTitle: string;
    videoUri: string;
  };

  const {
    videoRef,
    paused,
    playState,
    currentTime,
    duration,
    buffered,
    showControls,
    togglePlay,
    seekTo,
    skipForward,
    skipBackward,
    goToNext,
    goToPrev,
    showControlsManually,
    onProgress,
    onLoad,
    onBuffer,
    onPlaybackRateChange,
    onEnd,
  } = useVideoPlayer();

  /**
   * Any remote event (tap on touch surface, play/pause button, keyboard
   * enter) re-shows the controls when they were auto-hidden.
   */
  useTVEventHandler(() => {
    showControlsManually();
  });

  const handleBackPress = () => {
    navigation.goBack();
  };

  return (
    <>
      <Video
        ref={videoRef}
        source={{ uri: videoUri }}
        paused={paused}
        style={StyleSheet.absoluteFill}
        controls={false}
        focusable={false}
        onProgress={onProgress}
        onLoad={onLoad}
        onBuffer={onBuffer}
        onPlaybackRateChange={onPlaybackRateChange}
        onEnd={onEnd}
        resizeMode="contain"
      />

      <ControlsOverlay
        show={showControls}
        playState={playState}
        currentTime={currentTime}
        duration={duration}
        buffered={buffered}
        videoTitle={videoTitle}
        onBackPress={handleBackPress}
        onTogglePlay={togglePlay}
        onSeek={seekTo}
        onSkipForward={skipForward}
        onSkipBackward={skipBackward}
        onNext={goToNext}
        onPrev={goToPrev}
      />
    </>
  );
};

export default FullScreenVideo;
