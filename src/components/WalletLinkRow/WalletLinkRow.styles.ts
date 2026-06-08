import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Row = styled(View)`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  padding: 14px;
  margin-bottom: 8px;
`
export const Info = styled(View)`
  flex: 1;
  margin-left: 12px;
`
export const Label = styled(Text)<{ $muted?: boolean }>`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme, $muted }) => ($muted ? theme.colors.textSecondary : theme.colors.text)};
`
export const Url = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const Actions = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 12px;
`
export const ActionBtn = styled(Pressable)``
