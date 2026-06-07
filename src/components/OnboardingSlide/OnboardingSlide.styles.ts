import { Image } from 'expo-image'
import styled from 'styled-components/native'

export const Slide = styled(Image)<{ $w: number; $h: number }>`
  width: ${({ $w }) => $w}px;
  height: ${({ $h }) => $h}px;
`
