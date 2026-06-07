import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PlatformIcon } from '../PlatformIcon'
import * as S from './ActiveLinksCard.styles'

export function ActiveLinksCard({
  count,
  platforms,
  onUpgrade,
}: {
  count: number
  platforms: string[]
  onUpgrade: () => void
}) {
  const theme = useTheme()
  const shown = platforms.slice(0, 4)
  const extra = platforms.length - shown.length
  return (
    <S.Card>
      <S.IconRow>
        {shown.map((p, i) => (
          <S.IconHolder key={`${p}-${i}`}>
            <PlatformIcon platform={p} size={28} />
          </S.IconHolder>
        ))}
        {extra > 0 ? (
          <S.Overflow>
            <S.OverflowText>+{extra}</S.OverflowText>
          </S.Overflow>
        ) : null}
      </S.IconRow>
      <S.Count>{String(count).padStart(2, '0')}</S.Count>
      <S.CountLabel>Active social link</S.CountLabel>
      <S.Upgrade onPress={onUpgrade} accessibilityRole="button" accessibilityLabel="Upgrade now">
        <Ionicons name="diamond-outline" size={14} color={theme.colors.onAccent} />
        <S.UpgradeText>Upgrade now</S.UpgradeText>
      </S.Upgrade>
    </S.Card>
  )
}
