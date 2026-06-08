import React from 'react'
import { Switch } from 'react-native'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { Avatar } from '../Avatar'
import { readableText } from '../../theme/contrast'
import { Wallet } from '../../types'
import * as S from './WalletCard.styles'

type IoniconName = React.ComponentProps<typeof Ionicons>['name']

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
  const isMinimal = wallet.cardTheme === 'minimal'
  const isGradient = wallet.cardTheme === 'gradient' || wallet.cardTheme === 'premium'
  const grad: [string, string] = wallet.gradient ?? [wallet.color, wallet.color]
  const fg = isMinimal ? theme.colors.text : readableText(isGradient ? grad[0] : wallet.color)
  const divider = isMinimal ? theme.colors.border : fg === '#FFFFFF' ? 'rgba(255,255,255,0.25)' : 'rgba(0,0,0,0.15)'
  const iconColor = isMinimal ? wallet.color : fg
  const connections = wallet.connections ?? []

  return (
    <S.Card $w={width}>
      {isMinimal ? (
        <S.Solid $bg={theme.colors.surface} />
      ) : isGradient ? (
        <S.Grad colors={grad} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
      ) : (
        <S.Solid $bg={wallet.color} />
      )}
      <S.Inner>
        <S.Body onPress={onPress} accessibilityRole="button">
          <S.TopRow>
            <S.LabelRow>
              <Ionicons name={wallet.icon as IoniconName} size={18} color={iconColor} />
              <S.LabelCol>
                <S.TypeLabel $fg={fg}>{wallet.label}</S.TypeLabel>
                <S.TypeSub $fg={fg}>{wallet.sublabel}</S.TypeSub>
              </S.LabelCol>
            </S.LabelRow>
            <S.CountCol>
              <S.Count $fg={fg}>{connections.length}+</S.Count>
              <S.Connected $fg={fg}>Connected</S.Connected>
            </S.CountCol>
          </S.TopRow>

          <S.Center>
            <Avatar uri={wallet.avatar || undefined} name={wallet.name} size={56} shape="circle" />
            <S.Name $fg={fg}>{wallet.name}</S.Name>
            {wallet.bio ? <S.Bio $fg={fg}>{wallet.bio}</S.Bio> : null}
          </S.Center>
        </S.Body>

        <S.Divider $color={divider} />

        <S.BottomRow>
          <S.RowLeft>
            <S.RowLabel $fg={fg}>Your Links</S.RowLabel>
            <Ionicons name="information-circle-outline" size={15} color={fg} />
          </S.RowLeft>
          <S.DirectRow>
            <S.RowLabel $fg={fg}>Direct</S.RowLabel>
            <Switch
              value={wallet.directMode}
              onValueChange={onToggleDirect}
              trackColor={{ true: theme.colors.accent, false: 'rgba(0,0,0,0.12)' }}
              thumbColor="#FFFFFF"
              accessibilityLabel="Toggle direct mode"
            />
          </S.DirectRow>
        </S.BottomRow>
      </S.Inner>
    </S.Card>
  )
}
