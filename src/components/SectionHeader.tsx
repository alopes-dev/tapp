import React from 'react'
import { Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'

export function SectionHeader({ title }: { title: string }) {
  const t = useTheme()
  return (
    <Text
      style={{
        fontFamily: 'Poppins_600SemiBold',
        fontSize: 12,
        color: t.textSecondary,
        textTransform: 'uppercase',
        letterSpacing: 0.5,
        marginTop: 12,
        marginBottom: 6,
      }}
    >
      {title}
    </Text>
  )
}
