import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    width: '100%',
    position: 'absolute',
    bottom: 48,
    paddingHorizontal: 48,
    alignItems: 'center',
  },
  gradientBackground: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 120,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  controlButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlButtonUnfocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
  },
  controlButtonFocused: {
    backgroundColor: 'rgba(255, 255, 255, 0.4)',
    transform: [{ scale: 1.15 }],
  },
  playButton: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  playButtonFocused: {
    backgroundColor: '#ffffff',
    transform: [{ scale: 1.15 }],
  },
});
