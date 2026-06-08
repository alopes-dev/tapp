import React from 'react'
import { Feather, Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PlatformIcon } from '../PlatformIcon'
import { WalletLink } from '../../types'
import * as S from './WalletLinkRow.styles'

export function WalletLinkRow({
  link,
  onOpen,
  onMenu,
}: {
  link: WalletLink
  onOpen: () => void
  onMenu: () => void
}) {
  const theme = useTheme()
  return (
    <S.Row>
      <PlatformIcon platform={link.platform} size={32} />
      <S.Info>
        <S.Label $muted={!link.active}>{link.label}</S.Label>
        <S.Url numberOfLines={1}>{link.url}</S.Url>
      </S.Info>
      <S.Actions>
        <S.ActionBtn onPress={onOpen} accessibilityRole="button" accessibilityLabel="Open link">
          <Feather name="external-link" size={16} color={theme.colors.textSecondary} />
        </S.ActionBtn>
        <S.ActionBtn
          testID={`wlink-menu-${link.id}`}
          onPress={onMenu}
          accessibilityRole="button"
          accessibilityLabel="Link options"
        >
          <Ionicons name="ellipsis-vertical" size={16} color={theme.colors.textSecondary} />
        </S.ActionBtn>
      </S.Actions>
    </S.Row>
  )
}
