import React from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import * as S from './TabBar.styles'

type IoniconName = React.ComponentProps<typeof Ionicons>['name']

// Per route: filled glyph when active, outline when inactive (see https://icons.expo.fyi).
const ICONS: Record<string, { active: IoniconName; inactive: IoniconName }> = {
  index: { active: 'home', inactive: 'home-outline' },
  discover: { active: 'grid', inactive: 'grid-outline' },
  analytics: { active: 'stats-chart', inactive: 'stats-chart-outline' },
  settings: { active: 'settings', inactive: 'settings-outline' },
}

export function TabBar({ state, navigation }: BottomTabBarProps) {
  const theme = useTheme()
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
      <S.Tab
        key={route.key}
        testID={`tab-${route.name}`}
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
        onPress={() => navigation.navigate(route.name)}
      >
        <Ionicons name={name} size={24} color={isActive ? theme.colors.accent : theme.colors.textSecondary} />
      </S.Tab>
    )
  }

  return (
    <S.Bar>
      {left.map(renderTab)}
      <S.Fab
        testID="tab-fab"
        accessibilityRole="button"
        accessibilityLabel="Add link"
        onPress={() => router.push('/link/add' as any)}
      >
        <Ionicons name="add" size={30} color={theme.colors.accent} />
      </S.Fab>
      {right.map(renderTab)}
    </S.Bar>
  )
}
