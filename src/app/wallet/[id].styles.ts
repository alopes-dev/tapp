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
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16, paddingBottom: 24 } })``

export const Header = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
`
export const CircleBtn = styled(Pressable)`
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

export const ProfileCard = styled(View)`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: 20px;
  padding: 20px;
  align-items: center;
  margin-bottom: 16px;
`
export const Name = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 10px;
`
export const Bio = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
  text-align: center;
`
export const Badge = styled(View)`
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  padding: 4px 12px;
  margin-top: 10px;
`
export const BadgeText = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
export const Pills = styled(View)`
  flex-direction: row;
  gap: 8px;
  margin-top: 10px;
`
export const Pill = styled(View)`
  background-color: ${({ theme }) => theme.colors.background};
  border-radius: 20px;
  padding: 4px 12px;
`
export const PillText = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.text};
`

export const SectionRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin-top: 8px;
  margin-bottom: 10px;
`
export const SectionTitle = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
`
export const AddPill = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  gap: 4px;
  background-color: ${({ theme }) => theme.colors.accent};
  border-radius: 20px;
  padding: 6px 12px;
`
export const AddPillText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.onAccent};
`

export const ActionsBar = styled(View)`
  padding: 12px 16px;
  gap: 10px;
`
export const EditBtn = styled(Pressable)`
  height: 52px;
  background-color: ${({ theme }) => theme.colors.buttonBg};
  border-radius: 26px;
  align-items: center;
  justify-content: center;
`
export const EditText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.buttonText};
`
export const DeleteBtn = styled(Pressable)`
  height: 52px;
  border-radius: 26px;
  border-width: 1.5px;
  border-color: ${({ theme }) => theme.colors.danger};
  align-items: center;
  justify-content: center;
`
export const DeleteText = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 15px;
  color: ${({ theme }) => theme.colors.danger};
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
