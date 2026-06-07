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
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { paddingBottom: 40 } })``

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  padding: 0 16px;
  margin-bottom: 4px;
`
export const BackBtn = styled(Pressable)`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.colors.surface};
  align-items: center;
  justify-content: center;
`
export const HeaderTitle = styled(Text)`
  flex: 1;
  text-align: center;
  font-family: Poppins_600SemiBold;
  font-size: 17px;
  color: ${({ theme }) => theme.colors.text};
`
export const HeaderSpacer = styled(View)`
  width: 36px;
`

export const TopCard = styled(Card)`
  margin: 16px 16px 0 16px;
`
export const CardTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text};
`
export const CardSubtitle = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 4px;
`

export const SectionLabel = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
  margin: 24px 16px 0 16px;
`
export const ListWrap = styled(View)`
  margin-top: 12px;
`
export const ListContent = { paddingHorizontal: 16, gap: 20 }

export const SelectedCard = styled(Card)`
  margin: 14px 16px 0 16px;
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

export const PromoWrap = styled(View)`
  margin: 24px 16px 0 16px;
`
