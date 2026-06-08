import React from 'react'
import { useRouter } from 'expo-router'
import { Feather } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Card } from '../../components/Card'
import * as S from './settings.styles'

function Row({ label, onPress }: { label: string; onPress?: () => void }) {
  const theme = useTheme()
  return (
    <S.RowButton onPress={onPress}>
      <S.RowLabel>{label}</S.RowLabel>
      <Feather name="chevron-right" size={16} color={theme.colors.textSecondary} />
    </S.RowButton>
  )
}

export default function Settings() {
  const router = useRouter()
  return (
    <S.Screen>
      <S.Safe>
        <S.Scroll>
          <S.Title>Settings</S.Title>
          <Card>
            <Row label="Edit profile" onPress={() => router.push('/profile/edit' as any)} />
            <S.Divider />
            <Row label="Following" onPress={() => router.push('/following' as any)} />
            <S.Divider />
            <Row label="Share my wallet" onPress={() => router.push('/share' as any)} />
          </Card>
          <S.Version>Link Wallet · v1</S.Version>
        </S.Scroll>
      </S.Safe>
    </S.Screen>
  )
}
