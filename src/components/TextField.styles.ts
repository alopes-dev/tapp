import { View, Text, TextInput } from 'react-native'
import styled from 'styled-components/native'

export const Container = styled(View)`
  margin-bottom: 16px;
`

export const FieldLabel = styled(Text)`
  color: ${({ theme }) => theme.colors.textSecondary};
  font-family: Poppins_500Medium;
  font-size: 12px;
  margin-bottom: 6px;
`

export const StyledInput = styled(TextInput)<{ $hasError: boolean }>`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  border-width: 1px;
  border-color: ${({ theme, $hasError }) => ($hasError ? theme.colors.danger : theme.colors.border)};
  padding: 12px 14px;
  font-family: Poppins_400Regular;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`

export const ErrorText = styled(Text)`
  color: ${({ theme }) => theme.colors.danger};
  font-family: Poppins_400Regular;
  font-size: 11px;
  margin-top: 4px;
`
