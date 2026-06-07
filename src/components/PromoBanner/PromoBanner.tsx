import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import * as S from './PromoBanner.styles'

export function PromoBanner({
  headline,
  image,
  onPlay,
}: {
  headline: string
  image: { uri: string }
  onPlay: () => void
}) {
  return (
    <S.Card>
      <S.Left>
        <S.Headline>{headline}</S.Headline>
      </S.Left>
      <S.Right>
        <S.Photo source={image} contentFit="cover" />
        <S.Play onPress={onPlay} accessibilityRole="button" accessibilityLabel="Play video">
          <Ionicons name="play" size={16} color="#0A0A0A" />
        </S.Play>
      </S.Right>
    </S.Card>
  )
}
