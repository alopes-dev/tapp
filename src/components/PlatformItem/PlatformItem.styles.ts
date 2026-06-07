import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Column = styled(Pressable)`
  width: 64px;
  align-items: center;
`
export const Circle = styled(View)<{ $bg: string }>`
  width: 52px;
  height: 52px;
  border-radius: 26px;
  background-color: ${({ $bg }) => $bg};
  align-items: center;
  justify-content: center;
`
export const Name = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.text};
  text-align: center;
  margin-top: 6px;
`
export const AddBtn = styled(Pressable)`
  width: 22px;
  height: 22px;
  border-radius: 11px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.colors.textSecondary};
  align-items: center;
  justify-content: center;
  margin-top: 6px;
`
