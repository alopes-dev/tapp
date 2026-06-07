import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Row = styled(View)`
  flex-direction: row;
  align-items: center;
  padding: 8px 0px;
`

export const BodyPressable = styled(Pressable)`
  flex: 1;
  flex-direction: row;
  align-items: center;
`

export const TextGroup = styled(View)`
  flex: 1;
  margin-left: 12px;
`

export const LinkLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`

export const LinkUrl = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const TapsText = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-right: 8px;
`

export const ActionPressable = styled(Pressable)`
  padding: 0px 4px;
`
