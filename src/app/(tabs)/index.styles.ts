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
  justify-content: space-between;
  padding: 0 16px;
  margin-bottom: 12px;
`
export const HeaderTitle = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 17px;
  color: ${({ theme }) => theme.colors.text};
`

export const CarouselWrap = styled(View)`
  margin-bottom: 16px;
`

export const AddCard = styled(Card)`
  margin: 0 16px 14px 16px;
`
export const AddRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const AddCol = styled(View)`
  flex: 1;
  padding-right: 12px;
`
export const AddTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`
export const AddSub = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
`
export const AddCircle = styled(Pressable)`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.colors.border};
  align-items: center;
  justify-content: center;
`

export const BottomRow = styled(View)`
  flex-direction: row;
  gap: 12px;
  margin: 0 16px 14px 16px;
`

export const PinnedCard = styled(Card)`
  margin: 0 16px 14px 16px;
  border-width: 1px;
  border-color: ${({ theme }) => theme.colors.accent};
`
export const PinnedLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 6px;
`
export const LinksCard = styled(Card)`
  margin: 0 16px 14px 16px;
`
export const LinksHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const LinksCount = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`
export const ReorderText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
