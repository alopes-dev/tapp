import React from 'react'
import { ProfileStatus } from '../types'
import * as S from './StatusBadge.styles'

const LABELS: Record<ProfileStatus, string> = {
  open: 'Open to work',
  freelance: 'Available for freelance',
  unavailable: 'Not available',
}
const DOT: Record<ProfileStatus, string> = {
  open: '#3FB950',
  freelance: '#D29922',
  unavailable: '#8B949E',
}

export function StatusBadge({ status }: { status: ProfileStatus }) {
  return (
    <S.Badge>
      <S.Dot $color={DOT[status]} />
      <S.Label>{LABELS[status]}</S.Label>
    </S.Badge>
  )
}
