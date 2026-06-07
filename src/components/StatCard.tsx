import React from 'react'
import * as S from './StatCard.styles'

export function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <S.Wrapper>
      <S.Value>{value}</S.Value>
      <S.Label>{label}</S.Label>
    </S.Wrapper>
  )
}
