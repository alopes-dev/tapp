import React from 'react'
import { View, Image, Text } from 'react-native'
import { AvatarShape } from '../types'
import { useTheme } from '../theme/ThemeProvider'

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
  const t = useTheme()
  const radius = RADIUS[shape](size)
  if (uri) {
    return <Image source={{ uri }} style={{ width: size, height: size, borderRadius: radius }} />
  }
  const initials = name.trim().slice(0, 1).toUpperCase() || '?'
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        backgroundColor: t.border,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontFamily: 'Poppins_700Bold', fontSize: size * 0.4, color: t.textSecondary }}>
        {initials}
      </Text>
    </View>
  )
}
