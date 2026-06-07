import React from 'react'
import { useRouter } from 'expo-router'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import { PillButton } from '../../components/PillButton'
import * as S from './index.styles'

export default function Welcome() {
  const theme = useTheme()
  const router = useRouter()
  return (
    <S.Screen>
      <S.Safe>
        <S.Hero>
          <Ionicons name="card" size={64} color={theme.colors.text} />
        </S.Hero>
        <S.HeroCard>
          <S.Headline>Smart is your{'\n'}Digital Business Card</S.Headline>
          <PillButton label="Get started" onPress={() => router.push('/onboarding/setup' as any)} />
        </S.HeroCard>
      </S.Safe>
    </S.Screen>
  )
}
