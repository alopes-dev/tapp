import React from 'react'
import { View, Pressable } from 'react-native'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import { useTheme } from '../theme/ThemeProvider'

type IoniconName = React.ComponentProps<typeof Ionicons>['name']

// Per route: filled glyph when active, outline when inactive (see https://icons.expo.fyi).
const ICONS: Record<string, { active: IoniconName; inactive: IoniconName }> = {
  index: { active: 'home', inactive: 'home-outline' },
  discover: { active: 'grid', inactive: 'grid-outline' },
  analytics: { active: 'stats-chart', inactive: 'stats-chart-outline' },
  settings: { active: 'settings', inactive: 'settings-outline' },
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
    const icons = ICONS[route.name]
    const name: IoniconName = icons ? (isActive ? icons.active : icons.inactive) : 'ellipse-outline'
    return (
      <Pressable
        key={route.key}
        testID={`tab-${route.name}`}
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
        onPress={() => navigation.navigate(route.name)}
        style={{ flex: 1, alignItems: 'center' }}
      >
        <Ionicons name={name} size={24} color={isActive ? t.accent : t.textSecondary} />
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
        accessibilityRole="button"
        accessibilityLabel="Add link"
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
        <Ionicons name="add" size={30} color={t.accent} />
      </Pressable>
      {right.map(renderTab)}
    </View>
  )
}
