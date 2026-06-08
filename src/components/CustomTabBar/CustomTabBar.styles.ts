import { View, Text, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Bar = styled(View)<{ $pb: number }>`
  flex-direction: row;
  align-items: flex-start;
  background-color: ${({ theme }) => theme.colors.surface};
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding: 10px 12px ${({ $pb }) => $pb}px 12px;
`
export const Tab = styled(Pressable)`
  flex: 1;
  align-items: center;
  gap: 3px;
`
export const TabLabel = styled(Text)<{ $active: boolean }>`
  font-family: Poppins_500Medium;
  font-size: 10px;
  color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.textSecondary)};
`
export const FabSlot = styled(View)`
  flex: 1;
  align-items: center;
`
export const Fab = styled(Pressable)`
  width: 56px;
  height: 56px;
  border-radius: 28px;
  /* theme text colour: dark circle in light mode, light circle in dark mode —
     always high-contrast against the surface, with the lime "+" on top. */
  background-color: ${({ theme }) => theme.colors.text};
  align-items: center;
  justify-content: center;
  margin-top: -20px;
`
