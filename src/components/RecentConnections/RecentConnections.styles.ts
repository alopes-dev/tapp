import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Card = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  padding: 16px;
`
export const Header = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 12px;
`
export const Row = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`
export const Info = styled(View)`
  flex: 1;
  margin-left: 8px;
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
export const EmptyWrap = styled(View)`
  align-items: center;
  padding: 12px 0;
`
export const EmptyText = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin-top: 6px;
`
