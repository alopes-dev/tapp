import React from 'react'
import { View, Text } from 'react-native'
import { useTheme } from '../theme/ThemeProvider'
import { PillButton } from './PillButton'

export function EmptyState({
  icon,
  title,
  subtitle,
  ctaLabel,
  onCtaPress,
}: {
  icon: string
  title: string
  subtitle?: string
  ctaLabel?: string
  onCtaPress?: () => void
}) {
  const t = useTheme()
  return (
    <View style={{ alignItems: 'center', paddingVertical: 32, paddingHorizontal: 24 }}>
      <Text style={{ fontSize: 40, marginBottom: 12 }}>{icon}</Text>
      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: 16, color: t.textPrimary, marginBottom: 4 }}>
        {title}
      </Text>
      {subtitle ? (
        <Text
          style={{
            fontFamily: 'Poppins_400Regular',
            fontSize: 13,
            color: t.textSecondary,
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          {subtitle}
        </Text>
      ) : null}
      {ctaLabel && onCtaPress ? <PillButton label={ctaLabel} variant="accent" onPress={onCtaPress} /> : null}
    </View>
  )
}
