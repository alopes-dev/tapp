import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PillButton } from './PillButton'
import * as S from './EmptyState.styles'

export function EmptyState({
  icon,
  title,
  subtitle,
  ctaLabel,
  onCtaPress,
}: {
  icon: string
  title: string
  subtitle?: string
  ctaLabel?: string
  onCtaPress?: () => void
}) {
  const theme = useTheme()
  return (
    <S.Container>
      <S.IconWrap>
        <Ionicons
          name={icon as React.ComponentProps<typeof Ionicons>['name']}
          size={40}
          color={theme.colors.textSecondary}
        />
      </S.IconWrap>
      <S.Title>{title}</S.Title>
      {subtitle ? <S.Subtitle>{subtitle}</S.Subtitle> : null}
      {ctaLabel && onCtaPress ? <PillButton label={ctaLabel} variant="accent" onPress={onCtaPress} /> : null}
    </S.Container>
  )
}
