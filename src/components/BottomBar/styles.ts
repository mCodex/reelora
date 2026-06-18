import styled from '@emotion/native';

export const Container = styled.View({
  width: '100%',
  position: 'absolute',
  bottom: 48,
  paddingHorizontal: 48,
  alignItems: 'center',
});

export const GradientBackground = styled.View({
  position: 'absolute',
  bottom: 0,
  left: 0,
  right: 0,
  height: 120,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
});

export const ButtonRow = styled.View({
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 16,
});

export const ControlButton = styled.Pressable<{ focused?: boolean }>(
  {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  ({ focused }) =>
    focused
      ? {
          backgroundColor: 'rgba(255, 255, 255, 0.4)',
          transform: [{ scale: 1.15 }],
        }
      : {},
);

export const PlayButton = styled(ControlButton)({
  width: 64,
  height: 64,
  borderRadius: 32,
  backgroundColor: 'rgba(255, 255, 255, 0.95)',
});
