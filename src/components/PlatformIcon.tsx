import React from 'react'
import { View, Text } from 'react-native'
import { getPlatform } from '../theme/platforms'

export function PlatformIcon({ platform, size = 40 }: { platform: string; size?: number }) {
  const def = getPlatform(platform)
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: def.color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ fontSize: size * 0.45 }}>{def.icon}</Text>
    </View>
  )
}
