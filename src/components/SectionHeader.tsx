import React from 'react'
import * as S from './SectionHeader.styles'

export function SectionHeader({ title }: { title: string }) {
  return <S.Title>{title}</S.Title>
}
