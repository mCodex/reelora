import styled from '@emotion/native';

export const HeaderContainer = styled.View({
  width: '100%',
  zIndex: 999,
  position: 'absolute',
  top: 0,
  padding: 24,
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  flexDirection: 'row',
  alignItems: 'center',
  justifyContent: 'space-between',
});

export const HeaderTitle = styled.Text({
  color: 'rgba(255, 255, 255, 0.9)',
  fontSize: 24,
  fontWeight: 'bold',
});
