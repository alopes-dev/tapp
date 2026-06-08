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
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 40 } })``

export const HeaderRow = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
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

export const AvatarWrap = styled(Pressable)`
  align-items: center;
  margin: 4px 0 16px 0;
`
export const ChangeAvatarText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.accent};
  margin-top: 8px;
`

export const SectionLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 8px;
`
export const ChipRow = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 8px;
`
export const Chip = styled(Pressable)<{ $active: boolean }>`
  background-color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.border)};
  border-radius: 20px;
  padding: 6px 14px;
  margin-right: 8px;
  margin-bottom: 8px;
`
export const ChipText = styled(Text)<{ $active: boolean }>`
  font-family: Poppins_500Medium;
  font-size: 12px;
  color: ${({ theme, $active }) => ($active ? theme.colors.onAccent : theme.colors.textSecondary)};
`

export const DirectRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 8px 0 24px 0;
`
export const DirectLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
`

export const SaveBtn = styled(Pressable)`
  height: 52px;
  background-color: ${({ theme }) => theme.colors.buttonBg};
  border-radius: 26px;
  align-items: center;
  justify-content: center;
`
export const SaveText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.buttonText};
`

export const NotFound = styled(View)`
  flex: 1;
  align-items: center;
  justify-content: center;
  background-color: ${({ theme }) => theme.colors.background};
`
export const NotFoundText = styled(Text)`
  font-family: Poppins_500Medium;
  color: ${({ theme }) => theme.colors.textSecondary};
`
