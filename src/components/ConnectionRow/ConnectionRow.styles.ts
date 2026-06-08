import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Row = styled(View)`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 12px;
  padding: 12px 14px;
  margin-bottom: 8px;
`
export const Info = styled(View)`
  flex: 1;
  margin-left: 10px;
`
export const Name = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`
export const Location = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textMuted};
`
export const MenuBtn = styled(Pressable)``
