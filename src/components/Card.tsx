import React from 'react'
import { ViewProps } from 'react-native'
import * as S from './Card.styles'

export function Card({ style, children, ...rest }: ViewProps) {
  return (
    <S.Container {...rest} style={style}>
      {children}
    </S.Container>
  )
}
