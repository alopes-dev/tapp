import React from 'react'
import { AvatarShape } from '../types'
import * as S from './Avatar.styles'

const RADIUS: Record<AvatarShape, (s: number) => number> = {
  circle: (s) => s / 2,
  rounded: () => 16,
  square: () => 6,
}

export function Avatar({
  uri,
  name = '',
  size = 56,
  shape = 'circle',
}: {
  uri?: string
  name?: string
  size?: number
  shape?: AvatarShape
}) {
  const radius = RADIUS[shape](size)
  if (uri) {
    return <S.ImageAvatar source={{ uri }} $size={size} $radius={radius} />
  }
  const initials = name.trim().slice(0, 1).toUpperCase() || '?'
  return (
    <S.Initials $size={size} $radius={radius}>
      <S.InitialsText $fontSize={size * 0.4}>{initials}</S.InitialsText>
    </S.Initials>
  )
}
