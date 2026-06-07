import { View, Text, Pressable } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'

export const Screen = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`
export const Safe = styled(SafeAreaView)`
  flex: 1;
`
export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 16px;
`
export const HeaderTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`
export const DoneText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`
export const Item = styled(Pressable)<{ $active: boolean }>`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme, $active }) => ($active ? theme.colors.border : theme.colors.surface)};
  border-radius: 16px;
  padding: 12px;
  margin-bottom: 8px;
`
export const ItemLabel = styled(Text)`
  flex: 1;
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 12px;
`
export const ListContent = { paddingHorizontal: 16 }
