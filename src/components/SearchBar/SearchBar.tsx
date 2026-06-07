import React from 'react'
import { Ionicons } from '@expo/vector-icons'
import { useTheme } from 'styled-components/native'
import * as S from './SearchBar.styles'

export function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search links',
}: {
  value: string
  onChangeText: (text: string) => void
  placeholder?: string
}) {
  const theme = useTheme()
  return (
    <S.Bar>
      <Ionicons name="search-outline" size={18} color={theme.colors.textSecondary} />
      <S.Input
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        autoCapitalize="none"
      />
      <Ionicons name="options-outline" size={18} color={theme.colors.text} />
    </S.Bar>
  )
}
