import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Link } from '../types'
import { PlatformIcon } from './PlatformIcon'
import * as S from './LinkRow.styles'

export function LinkRow({
  link,
  onPress,
  onAction,
}: {
  link: Link
  onPress: () => void
  onAction?: () => void
}) {
  const theme = useTheme()
  return (
    <S.Row>
      <S.BodyPressable onPress={onPress} accessibilityRole="button">
        <PlatformIcon platform={link.platform} size={38} />
        <S.TextGroup>
          <S.LinkLabel>{link.label}</S.LinkLabel>
          <S.LinkUrl numberOfLines={1}>{link.url}</S.LinkUrl>
        </S.TextGroup>
      </S.BodyPressable>
      <S.TapsText>{link.clicks} taps</S.TapsText>
      {onAction ? (
        <S.ActionPressable
          testID={`link-action-${link.id}`}
          onPress={onAction}
          accessibilityRole="button"
          hitSlop={8}
        >
          <Ionicons name="ellipsis-vertical" size={18} color={theme.colors.textSecondary} />
        </S.ActionPressable>
      ) : null}
    </S.Row>
  )
}
