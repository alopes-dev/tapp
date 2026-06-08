import React from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs'
import * as S from './CustomTabBar.styles'

type IoniconName = React.ComponentProps<typeof Ionicons>['name']
type TabDef = { label: string; active: IoniconName; inactive: IoniconName }

const TABS: Record<string, TabDef> = {
  index: { label: 'Home', active: 'home', inactive: 'home-outline' },
  discover: { label: 'Scan', active: 'grid', inactive: 'grid-outline' },
  analytics: { label: 'Stats', active: 'bar-chart', inactive: 'bar-chart-outline' },
  settings: { label: 'Settings', active: 'settings', inactive: 'settings-outline' },
}

export function CustomTabBar({ state, navigation }: BottomTabBarProps) {
  const theme = useTheme()
  const router = useRouter()
  const insets = useSafeAreaInsets()
  const routes = state.routes
  const mid = Math.ceil(routes.length / 2)
  const left = routes.slice(0, mid)
  const right = routes.slice(mid)

  const renderTab = (route: { key: string; name: string }) => {
    const isActive = state.routes[state.index].key === route.key
    const def = TABS[route.name] ?? { label: route.name, active: 'ellipse', inactive: 'ellipse-outline' }
    const color = isActive ? theme.colors.accent : theme.colors.textSecondary
    return (
      <S.Tab
        key={route.key}
        testID={`tab-${route.name}`}
        accessibilityRole="button"
        accessibilityState={{ selected: isActive }}
        onPress={() => navigation.navigate(route.name)}
      >
        <Ionicons name={isActive ? def.active : def.inactive} size={22} color={color} />
        <S.TabLabel $active={isActive}>{def.label}</S.TabLabel>
      </S.Tab>
    )
  }

  return (
    <S.Bar $pb={insets.bottom + 8}>
      {left.map(renderTab)}
      <S.FabSlot>
        <S.Fab
          testID="tab-fab"
          accessibilityRole="button"
          accessibilityLabel="Add link"
          onPress={() => router.push('/link/add' as any)}
        >
          <Ionicons name="add" size={28} color={theme.colors.accent} />
        </S.Fab>
      </S.FabSlot>
      {right.map(renderTab)}
    </S.Bar>
  )
}
