import React from 'react'
import { TextInputProps } from 'react-native'
import { useTheme } from 'styled-components/native'
import * as S from './TextField.styles'

type Props = TextInputProps & {
  label: string
  error?: string
}

export function TextField({ label, error, style, ...rest }: Props) {
  const theme = useTheme()
  return (
    <S.Container>
      <S.FieldLabel>{label}</S.FieldLabel>
      <S.StyledInput
        $hasError={!!error}
        placeholderTextColor={theme.colors.textSecondary}
        style={style}
        {...rest}
      />
      {error ? <S.ErrorText>{error}</S.ErrorText> : null}
    </S.Container>
  )
}
