import React from 'react'
import { ViewStyle, StyleProp } from 'react-native'
import * as S from './PillButton.styles'

type Props = {
  label: string
  onPress?: () => void
  variant?: 'primary' | 'accent'
  disabled?: boolean
  style?: StyleProp<ViewStyle>
}

export function PillButton({ label, onPress, variant = 'primary', disabled = false, style }: Props) {
  return (
    <S.Button
      $variant={variant}
      $disabled={disabled}
      style={style}
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={() => {
        if (!disabled && onPress) onPress()
      }}
    >
      <S.Label $variant={variant}>{label}</S.Label>
    </S.Button>
  )
}
