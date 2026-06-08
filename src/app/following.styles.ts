import { View, Text, Pressable, ScrollView } from 'react-native'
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
  padding: 0 16px;
  margin-bottom: 8px;
`
export const BackBtn = styled(Pressable)`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.colors.surface};
  align-items: center;
  justify-content: center;
`
export const Title = styled(Text)`
  flex: 1;
  text-align: center;
  font-family: Poppins_600SemiBold;
  font-size: 17px;
  color: ${({ theme }) => theme.colors.text};
`
export const Spacer = styled(View)`
  width: 36px;
`
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 40 } })``
export const SearchWrap = styled(View)`
  margin-bottom: 14px;
`
