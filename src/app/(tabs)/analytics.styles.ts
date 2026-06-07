import { View, Text, ScrollView } from 'react-native'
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

export const Title = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 14px;
`

export const StatRow = styled(View)`
  flex-direction: row;
  gap: 12px;
  margin-bottom: 12px;
`

export const StatBlock = styled(Card)`
  margin-bottom: 12px;
`

export const Caption = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const BigValue = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 2px;
`

export const SectionTitle = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 10px;
`

export const BreakdownRow = styled(View)`
  flex-direction: row;
  align-items: center;
  padding: 8px 0;
`

export const BreakdownLabel = styled(Text)`
  flex: 1;
  font-family: Poppins_500Medium;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
  margin-left: 12px;
`

export const BreakdownCount = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`
