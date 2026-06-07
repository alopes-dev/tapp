import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../Avatar'
import * as S from './RecentConnections.styles'

export type Connection = { username: string; name: string; location: string; avatar: string }

export function RecentConnections({
  connections,
  onPress,
}: {
  connections: Connection[]
  onPress: (username: string) => void
}) {
  const theme = useTheme()
  return (
    <S.Card>
      <S.Header>Recent connected</S.Header>
      {connections.map((c) => (
        <S.Row key={c.username} onPress={() => onPress(c.username)} accessibilityRole="button">
          <Avatar uri={c.avatar || undefined} name={c.name} size={34} shape="circle" />
          <S.Info>
            <S.Name>{c.name}</S.Name>
            <S.Location>{c.location}</S.Location>
          </S.Info>
          <Ionicons name="ellipsis-vertical" size={16} color={theme.colors.textSecondary} />
        </S.Row>
      ))}
    </S.Card>
  )
}
