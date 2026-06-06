import React from 'react'
import { Pressable, Text, ViewStyle } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = {
  label: string
  onPress?: () => void
  variant?: 'primary' | 'accent'
  disabled?: boolean
  style?: ViewStyle
}

export function PillButton({ label, onPress, variant = 'primary', disabled = false, style }: Props) {
  const t = useTheme()
  const bg = variant === 'accent' ? t.accent : t.buttonBg
  const fg = variant === 'accent' ? '#1A1A1A' : t.buttonText
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={() => { if (!disabled && onPress) onPress() }}
      style={[
        {
          backgroundColor: bg,
          borderRadius: 30,
          paddingVertical: 16,
          paddingHorizontal: 24,
          alignItems: 'center',
          justifyContent: 'center',
          opacity: disabled ? 0.4 : 1,
        },
        style,
      ]}
    >
      <Text style={{ color: fg, fontFamily: 'Poppins_600SemiBold', fontSize: 15 }}>{label}</Text>
    </Pressable>
  )
}
