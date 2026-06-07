import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Card = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  padding: 16px;
`
export const IconRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
`
export const IconHolder = styled(View)`
  margin-right: 6px;
`
export const Overflow = styled(View)`
  width: 28px;
  height: 28px;
  border-radius: 14px;
  background-color: ${({ theme }) => theme.colors.border};
  align-items: center;
  justify-content: center;
`
export const OverflowText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const Count = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 32px;
  color: ${({ theme }) => theme.colors.text};
`
export const CountLabel = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 14px;
`
export const Upgrade = styled(Pressable)`
  background-color: ${({ theme }) => theme.colors.accent};
  height: 38px;
  border-radius: 20px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
`
export const UpgradeText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.onAccent};
  margin-left: 6px;
`
