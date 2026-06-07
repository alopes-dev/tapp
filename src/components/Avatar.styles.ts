import { View, Image, Text } from 'react-native'
import styled from 'styled-components/native'

export const ImageAvatar = styled(Image)<{ $size: number; $radius: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $radius }) => $radius}px;
`

export const Initials = styled(View)<{ $size: number; $radius: number }>`
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: ${({ $radius }) => $radius}px;
  background-color: ${({ theme }) => theme.colors.border};
  align-items: center;
  justify-content: center;
`

export const InitialsText = styled(Text)<{ $fontSize: number }>`
  font-family: Poppins_700Bold;
  font-size: ${({ $fontSize }) => $fontSize}px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
