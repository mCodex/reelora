import styled from '@emotion/native';

export const Container = styled.View({
  width: '100%',
  position: 'absolute',
  top: 0,
  padding: 24,
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const GradientBackground = styled.View({
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  height: 100,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
});

export const Title = styled.Text({
  color: 'rgba(255, 255, 255, 0.9)',
  fontSize: 24,
  fontWeight: 'bold',
});
