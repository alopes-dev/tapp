import React from 'react'
import { FontAwesome5, Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import * as S from './PlatformItem.styles'

export type PopularPlatform = {
  id: string
  label: string
  icon: string // FontAwesome5 brand glyph
  color: string
  iconColor?: string
}

export function PlatformItem({
  platform,
  onPress,
}: {
  platform: PopularPlatform
  onPress: (id: string) => void
}) {
  const theme = useTheme()
  return (
    <S.Column onPress={() => onPress(platform.id)} accessibilityRole="button">
      <S.Circle $bg={platform.color}>
        <FontAwesome5
          name={platform.icon as React.ComponentProps<typeof FontAwesome5>['name']}
          size={22}
          color={platform.iconColor ?? '#FFFFFF'}
          brand
        />
      </S.Circle>
      <S.Name>{platform.label}</S.Name>
      <S.AddBtn onPress={() => onPress(platform.id)} accessibilityRole="button" accessibilityLabel={`Add ${platform.label}`}>
        <Ionicons name="add" size={14} color={theme.colors.textSecondary} />
      </S.AddBtn>
    </S.Column>
  )
}
