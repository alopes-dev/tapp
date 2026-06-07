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

export const QrCard = styled(View)`
  background-color: ${({ theme }) => theme.colors.surface};
  border-radius: ${({ theme }) => theme.cardRadius}px;
  padding: 24px;
  align-items: center;
  margin-bottom: 20px;
`
export const QrName = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`
export const QrUser = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 16px;
`
export const QrBox = styled(View)`
  background-color: #ffffff;
  padding: 16px;
  border-radius: 16px;
`
export const QrLink = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 16px;
`

export const NfcCard = styled(Card)`
  opacity: 0.6;
`
export const NfcRow = styled(View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`
export const NfcLeft = styled(View)`
  flex-direction: row;
  align-items: center;
`
export const NfcLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 8px;
`
export const NfcSoon = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const ButtonGap = { marginBottom: 10 }
