import { View } from 'react-native'
import styled from 'styled-components/native'

export const Container = styled(View)`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.cardRadius}px;
  padding: 16px;
  shadow-color: #000;
  shadow-opacity: 0.05;
  shadow-radius: 12px;
  shadow-offset: 0px 6px;
  elevation: 2;
`
