import { View, Pressable } from 'react-native'
import styled from 'styled-components/native'

export const Bar = styled(View)`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.surface};
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
  padding: 10px 16px 28px 16px;
`

export const Tab = styled(Pressable)`
  flex: 1;
  align-items: center;
`

export const Fab = styled(Pressable)`
  width: 52px;
  height: 52px;
  border-radius: 26px;
  background-color: ${({ theme }) => theme.colors.buttonBg};
  align-items: center;
  justify-content: center;
  margin: 0 4px;
`
