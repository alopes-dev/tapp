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
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16 } })``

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

export const FormCard = styled(Card)`
  margin-bottom: 14px;
`
export const LinkHeader = styled(View)`
  flex-direction: row;
  align-items: center;
  margin-bottom: 14px;
`
export const LinkName = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 10px;
`

export const PinCard = styled(Card)`
  margin-bottom: 14px;
`
export const PinRow = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const PinLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`

export const DeleteButton = styled(Pressable)`
  background-color: ${({ theme }) => theme.colors.danger};
  border-radius: 30px;
  padding: 16px 24px;
  align-items: center;
  justify-content: center;
`
export const DeleteText = styled(Text)`
  color: #ffffff;
  font-family: Poppins_600SemiBold;
  font-size: 15px;
`

export const NotFound = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
  align-items: center;
  justify-content: center;
`
export const NotFoundText = styled(Text)`
  font-family: Poppins_500Medium;
  color: ${({ theme }) => theme.colors.textSecondary};
`
