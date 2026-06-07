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
export const BackButton = styled(Pressable)`
  margin-right: 10px;
`
export const HeaderTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`

export const PreviewWrap = styled(View)`
  margin-bottom: 16px;
`

export const ChangeAvatar = styled(Pressable)`
  margin-bottom: 8px;
`
export const ChangeAvatarText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.accent};
`

export const SectionTitle = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 8px;
  margin-top: 4px;
`

export const Row = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
`
export const AccentRow = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 12px;
`

export const Chip = styled(Pressable)<{ $active: boolean }>`
  background-color: ${({ theme, $active }) => ($active ? theme.colors.accent : theme.colors.border)};
  border-radius: 20px;
  padding: 6px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
`
export const ChipText = styled(Text)<{ $active: boolean }>`
  color: ${({ theme, $active }) => ($active ? theme.colors.onAccent : theme.colors.textSecondary)};
  font-family: Poppins_500Medium;
  font-size: 12px;
`

export const Swatch = styled(Pressable)<{ $color: string; $selected: boolean }>`
  width: 36px;
  height: 36px;
  border-radius: 18px;
  background-color: ${({ $color }) => $color};
  margin-right: 10px;
  margin-bottom: 8px;
  border-width: ${({ $selected }) => ($selected ? 3 : 0)}px;
  border-color: ${({ theme }) => theme.colors.text};
`
