import React from 'react'
import * as S from './TagChip.styles'

type Props = {
  label: string
  selected?: boolean
  onPress?: (label: string) => void
}

export function TagChip({ label, selected = false, onPress }: Props) {
  return (
    <S.Chip
      $selected={selected}
      onPress={onPress ? () => onPress(label) : undefined}
    >
      <S.Label $selected={selected}>#{label}</S.Label>
    </S.Chip>
  )
}
