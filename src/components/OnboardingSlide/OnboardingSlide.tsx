import React from 'react'
import type { ImageSource } from 'expo-image'
import * as S from './OnboardingSlide.styles'

export function OnboardingSlide({
  image,
  width,
  height,
}: {
  image: ImageSource | number
  width: number
  height: number
}) {
  return <S.Slide source={image} $w={width} $h={height} contentFit="cover" accessibilityRole="none" />
}
