import React from 'react'
import { View, Text, Pressable } from 'react-native'
import { Link } from '../types'
import { useTheme } from '../theme/ThemeProvider'
import { PlatformIcon } from './PlatformIcon'

export function LinkRow({
  link,
  onPress,
  onAction,
}: {
  link: Link
  onPress: () => void
  onAction?: () => void
}) {
  const t = useTheme()
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 8 }}>
      <Pressable
        onPress={onPress}
        style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}
        accessibilityRole="button"
      >
        <PlatformIcon platform={link.platform} size={38} />
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={{ fontFamily: 'Poppins_600SemiBold', fontSize: 14, color: t.textPrimary }}>
            {link.label}
          </Text>
          <Text
            numberOfLines={1}
            style={{ fontFamily: 'Poppins_400Regular', fontSize: 11, color: t.textSecondary }}
          >
            {link.url}
          </Text>
        </View>
      </Pressable>
      <Text style={{ fontFamily: 'Poppins_500Medium', fontSize: 11, color: t.textSecondary, marginRight: 8 }}>
        {link.clicks} taps
      </Text>
      {onAction ? (
        <Pressable
          testID={`link-action-${link.id}`}
          onPress={onAction}
          accessibilityRole="button"
          hitSlop={8}
          style={{ paddingHorizontal: 4 }}
        >
          <Text style={{ fontSize: 18, color: t.textSecondary }}>⋮</Text>
        </Pressable>
      ) : null}
    </View>
  )
}
