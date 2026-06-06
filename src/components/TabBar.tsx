import React from 'react'
import { View, Pressable, Text } from 'react-native'
import { useRouter } from 'expo-router'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useTheme } from '../theme/ThemeProvider'

const ICON: Record<string, string> = {
  index: '🏠',
  discover: '🔳',
  analytics: '📊',
  settings: '⚙️',
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const t = useTheme()
  const router = useRouter()
  const routes = state.routes
  const mid = Math.ceil(routes.length / 2)
  const left = routes.slice(0, mid)
  const right = routes.slice(mid)

  const renderTab = (route: { key: string; name: string }) => {
    const isActive = state.routes[state.index].key === route.key
    return (
      <Pressable
        key={route.key}
        testID={`tab-${route.name}`}
        onPress={() => navigation.navigate(route.name)}
        style={{ flex: 1, alignItems: 'center' }}
      >
        <Text style={{ fontSize: 18, opacity: isActive ? 1 : 0.4 }}>{ICON[route.name] ?? '•'}</Text>
      </Pressable>
    )
  }

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: t.surface,
        marginHorizontal: 16,
        marginBottom: 24,
        borderRadius: 28,
        height: 60,
        paddingHorizontal: 8,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 6 },
        elevation: 4,
      }}
    >
      {left.map(renderTab)}
      <Pressable
        testID="tab-fab"
        onPress={() => router.push('/link/add')}
        style={{
          width: 52,
          height: 52,
          borderRadius: 26,
          backgroundColor: t.buttonBg,
          alignItems: 'center',
          justifyContent: 'center',
          marginHorizontal: 4,
        }}
      >
        <Text style={{ color: t.accent, fontSize: 26, fontFamily: 'Poppins_600SemiBold', lineHeight: 30 }}>+</Text>
      </Pressable>
      {right.map(renderTab)}
    </View>
  )
}
