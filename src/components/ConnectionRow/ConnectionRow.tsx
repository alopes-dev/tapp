import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../Avatar'
import { Connection } from '../../types'
import * as S from './ConnectionRow.styles'

export function ConnectionRow({ connection, onMenu }: { connection: Connection; onMenu: () => void }) {
  const theme = useTheme()
  return (
    <S.Row>
      <Avatar uri={connection.avatar || undefined} name={connection.name} size={34} shape="circle" />
      <S.Info>
        <S.Name>{connection.name}</S.Name>
        <S.Location>{connection.location}</S.Location>
      </S.Info>
      <S.MenuBtn
        testID={`conn-menu-${connection.id}`}
        onPress={onMenu}
        accessibilityRole="button"
        accessibilityLabel="Connection options"
      >
        <Ionicons name="ellipsis-vertical" size={16} color={theme.colors.textSecondary} />
      </S.MenuBtn>
    </S.Row>
  )
}
