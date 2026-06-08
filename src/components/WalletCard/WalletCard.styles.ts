import { View, Text, Pressable } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient'
import styled from 'styled-components/native'

export const Card = styled(View)<{ $w: number }>`
  width: ${({ $w }) => $w}px;
  border-radius: 20px;
  overflow: hidden;
  shadow-color: #000;
  shadow-opacity: 0.06;
  shadow-radius: 12px;
  shadow-offset: 0px 4px;
  elevation: 3;
`
export const Solid = styled(View)<{ $bg: string }>`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-color: ${({ $bg }) => $bg};
`
export const Grad = styled(LinearGradient)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`
export const Inner = styled(View)`
  padding: 20px;
`
export const Body = styled(Pressable)``
export const TopRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: flex-start;
`
export const LabelRow = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`
export const LabelCol = styled(View)``
export const TypeLabel = styled(Text)<{ $fg: string }>`
  font-family: Poppins_700Bold;
  font-size: 14px;
  color: ${({ $fg }) => $fg};
`
export const TypeSub = styled(Text)<{ $fg: string }>`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ $fg }) => $fg};
  opacity: 0.7;
`
export const CountCol = styled(View)`
  align-items: flex-end;
`
export const Count = styled(Text)<{ $fg: string }>`
  font-family: Poppins_700Bold;
  font-size: 24px;
  color: ${({ $fg }) => $fg};
`
export const Connected = styled(Text)<{ $fg: string }>`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ $fg }) => $fg};
  opacity: 0.7;
`
export const Center = styled(View)`
  align-items: center;
  margin-top: 8px;
`
export const Name = styled(Text)<{ $fg: string }>`
  font-family: Poppins_700Bold;
  font-size: 20px;
  color: ${({ $fg }) => $fg};
  margin-top: 10px;
`
export const Bio = styled(Text)<{ $fg: string }>`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ $fg }) => $fg};
  opacity: 0.8;
  margin-top: 2px;
  text-align: center;
`
export const Divider = styled(View)<{ $color: string }>`
  height: 1px;
  background-color: ${({ $color }) => $color};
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
export const RowLabel = styled(Text)<{ $fg: string }>`
  font-family: Poppins_500Medium;
  font-size: 13px;
  color: ${({ $fg }) => $fg};
`
export const DirectRow = styled(View)`
  flex-direction: row;
  align-items: center;
  gap: 8px;
`
