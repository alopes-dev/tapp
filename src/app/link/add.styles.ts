import { View, Text, Pressable, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'
import { Card } from '../../components/Card'

export const Screen = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`
export const Safe = styled(SafeAreaView)`
  flex: 1;
`
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 40 } })``

export const HeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
`
export const BackButton = styled(Pressable)`
  margin-right: 10px;
`
export const HeaderTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`

export const SectionCard = styled(Card)`
  margin-bottom: 14px;
`
export const SectionTitle = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 10px;
`

export const PopularRow = styled(View)`
  flex-direction: row;
  justify-content: space-between;
`
export const PopularItem = styled(Pressable)`
  align-items: center;
`
export const PopularLabel = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 10px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 4px;
`

export const SelectedHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 12px;
`
export const SelectedName = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 10px;
`

export const BrowseRow = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  padding: 8px 0;
`
export const BrowseLabel = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 12px;
`
