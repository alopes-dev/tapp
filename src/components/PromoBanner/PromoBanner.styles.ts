import { View, Text, Pressable } from 'react-native'
import { Image } from 'expo-image'
import styled from 'styled-components/native'

export const Card = styled(View)`
  height: 140px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 20px;
  overflow: hidden;
  flex-direction: row;
`
export const Left = styled(View)`
  flex: 0.6;
  padding: 20px;
  justify-content: center;
`
export const Headline = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 18px;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.text};
`
export const Right = styled(View)`
  flex: 0.4;
`
export const Photo = styled(Image)`
  width: 100%;
  height: 100%;
`
export const Play = styled(Pressable)`
  position: absolute;
  bottom: 12px;
  right: 12px;
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: #ffffff;
  align-items: center;
  justify-content: center;
`
