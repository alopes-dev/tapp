import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Body = styled(Pressable)``

export const Card = styled(View)<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 20px;
  padding: 20px;
  shadow-color: #000;
  shadow-opacity: 0.06;
  shadow-radius: 12px;
  shadow-offset: 0px 4px;
  elevation: 3;
`
export const TopRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
`
export const LabelCol = styled(View)``
export const TypeLabel = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`
export const TypeSub = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const CountCol = styled(View)`
  align-items: flex-end;
`
export const Count = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 24px;
  color: ${({ theme }) => theme.colors.text};
`
export const Connected = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const Center = styled(View)`
  align-items: center;
  margin-top: 8px;
`
export const Name = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 10px;
`
export const Bio = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
  text-align: center;
`
export const Divider = styled(View)`
  height: 1px;
  background-color: ${({ theme }) => theme.colors.border};
  margin: 16px 0;
`
export const BottomRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const RowLeft = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 6px;
`
export const RowLabel = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`
export const DirectRow = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`
