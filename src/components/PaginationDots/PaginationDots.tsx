import React, { useEffect } from 'react'
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated'
import { useTheme } from 'styled-components/native'
import * as S from './PaginationDots.styles'

function Dot({ active, accent, testID }: { active: boolean; accent: string; testID: string }) {
  const width = useSharedValue(active ? 24 : 8)
  useEffect(() => {
    width.value = withSpring(active ? 24 : 8, { damping: 18, stiffness: 200 })
  }, [active, width])
  const animated = useAnimatedStyle(() => ({ width: width.value }))
  return (
    <Animated.View
      testID={testID}
      style={[
        { height: 8, borderRadius: 4, backgroundColor: active ? accent : 'rgba(0,0,0,0.15)' },
        animated,
      ]}
    />
  )
}

export function PaginationDots({ count, activeIndex }: { count: number; activeIndex: number }) {
  const theme = useTheme()
  return (
    <S.Row accessibilityRole="none">
      {Array.from({ length: count }).map((_, i) => (
        <Dot key={i} active={i === activeIndex} accent={theme.colors.accent} testID={`pagination-dot-${i}`} />
      ))}
    </S.Row>
  )
}
