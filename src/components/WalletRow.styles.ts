import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'
import { Card } from './Card'

export const RowCard = styled(Card)`
  margin-bottom: 10px;
`

export const Row = styled(View)`
  flex-direction: row;
  align-items: center;
`

export const Main = styled(Pressable)`
  flex: 1;
  flex-direction: row;
  align-items: center;
`

export const Info = styled(View)`
  flex: 1;
  margin-left: 12px;
`

export const Name = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`

export const Username = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const FollowButton = styled(Pressable)<{ $following: boolean }>`
  background-color: ${({ theme, $following }) => ($following ? theme.colors.border : theme.colors.buttonBg)};
  border-radius: 20px;
  padding: 7px 14px;
`

export const FollowText = styled(Text)<{ $following: boolean }>`
  font-family: Poppins_600SemiBold;
  font-size: 12px;
  color: ${({ theme, $following }) => ($following ? theme.colors.text : theme.colors.buttonText)};
`
