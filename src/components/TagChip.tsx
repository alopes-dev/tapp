import React from 'react'
import { Pressable, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

type Props = {
  label: string
  selected?: boolean
  onPress?: (label: string) => void
}

export function TagChip({ label, selected = false, onPress }: Props) {
  const t = useTheme()
  return (
    <Pressable
      onPress={onPress ? () => onPress(label) : undefined}
      style={{
        backgroundColor: selected ? t.accent : t.border,
        borderRadius: 20,
        paddingHorizontal: 12,
        paddingVertical: 6,
        marginRight: 8,
        marginBottom: 8,
      }}
    >
      <Text
        style={{
          color: selected ? '#1A1A1A' : t.textSecondary,
          fontFamily: 'Poppins_500Medium',
          fontSize: 12,
        }}
      >
        #{label}
      </Text>
    </Pressable>
  )
}
