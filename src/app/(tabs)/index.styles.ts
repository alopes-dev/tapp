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
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 100 } })``

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 14px;
`
export const HeaderTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`

export const ProfileWrap = styled(View)`
  margin-bottom: 14px;
`

export const AddCard = styled(Card)`
  margin-bottom: 14px;
`
export const AddRow = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const AddCol = styled(View)``
export const AddTitle = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`
export const AddSub = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const AddCircle = styled(View)`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: ${({ theme }) => theme.colors.border};
  align-items: center;
  justify-content: center;
`

export const PinnedCard = styled(Card)`
  margin-bottom: 14px;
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
  margin-bottom: 14px;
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

export const UpgradeButton = styled(Pressable)`
  background-color: ${({ theme }) => theme.colors.accent};
  border-radius: 30px;
  padding: 16px 24px;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  margin-top: 4px;
`
export const UpgradeText = styled(Text)`
  color: ${({ theme }) => theme.colors.onAccent};
  font-family: Poppins_600SemiBold;
  font-size: 15px;
  margin-left: 8px;
`
