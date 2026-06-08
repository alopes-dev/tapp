import React from 'react'
import { Switch } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../Avatar'
import { Wallet } from '../../types'
import * as S from './WalletCard.styles'

export function WalletCard({
  wallet,
  width,
  onToggleDirect,
  onPress,
}: {
  wallet: Wallet
  width: number
  onToggleDirect: (value: boolean) => void
  onPress?: () => void
}) {
  const theme = useTheme()
  return (
    <S.Card $w={width}>
      <S.Body onPress={onPress} accessibilityRole="button">
        <S.TopRow>
          <S.LabelCol>
            <S.TypeLabel>{wallet.label}</S.TypeLabel>
            <S.TypeSub>{wallet.sublabel}</S.TypeSub>
          </S.LabelCol>
          <S.CountCol>
            <S.Count>{(wallet.connections ?? []).length}+</S.Count>
            <S.Connected>Connected</S.Connected>
          </S.CountCol>
        </S.TopRow>

        <S.Center>
          <Avatar uri={wallet.avatar || undefined} name={wallet.name} size={56} shape="circle" />
          <S.Name>{wallet.name}</S.Name>
          {wallet.bio ? <S.Bio>{wallet.bio}</S.Bio> : null}
        </S.Center>
      </S.Body>

      <S.Divider />

      <S.BottomRow>
        <S.RowLeft>
          <S.RowLabel>Your Links</S.RowLabel>
          <Ionicons name="information-circle-outline" size={15} color={theme.colors.textSecondary} />
        </S.RowLeft>
        <S.DirectRow>
          <S.RowLabel>Direct</S.RowLabel>
          <Switch
            value={wallet.directMode}
            onValueChange={onToggleDirect}
            trackColor={{ true: theme.colors.accent, false: 'rgba(0,0,0,0.12)' }}
            thumbColor="#FFFFFF"
            accessibilityLabel="Toggle direct mode"
          />
        </S.DirectRow>
      </S.BottomRow>
    </S.Card>
  )
}
