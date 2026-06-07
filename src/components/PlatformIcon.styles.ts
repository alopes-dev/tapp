import { View } from 'react-native'
import styled from 'styled-components/native'

export const Circle = styled(View)<{ $size: number; $bg: string }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $size }) => $size / 2}px;
  background-color: ${({ $bg }) => $bg};
  align-items: center;
  justify-content: center;
`
