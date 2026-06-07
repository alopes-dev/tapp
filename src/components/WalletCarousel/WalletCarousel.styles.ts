import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Page = styled(View)<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  align-items: center;
`
export const AddCard = styled(Pressable)<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  min-height: 200px;
  border-width: 2px;
  border-color: ${({ theme }) => theme.colors.border};
  border-style: dashed;
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`
export const AddLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 8px;
`
export const DotsWrap = styled(View)`
  margin-top: 14px;
`
