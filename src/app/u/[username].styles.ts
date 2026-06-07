import { View, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'

export const Screen = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`
export const Safe = styled(SafeAreaView)`
  flex: 1;
`
export const SafeCentered = styled(SafeAreaView)`
  flex: 1;
  justify-content: center;
`
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 40 } })``

export const ProfileWrap = styled(View)`
  margin-bottom: 14px;
`
export const LinksWrap = styled(View)`
  margin-bottom: 20px;
`
export const LinkItem = styled(View)`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 16px;
  padding: 0 12px;
  margin-bottom: 8px;
`
