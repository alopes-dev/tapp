import { View, Text, ScrollView } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'

export const Screen = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`
export const Safe = styled(SafeAreaView)`
  flex: 1;
`
export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16 } })``

export const Title = styled(Text)`
  font-family: Poppins_800ExtraBold;
  font-size: 24px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`
export const Subtitle = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-bottom: 20px;
`
export const FieldLabel = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 8px;
`
export const ChipRow = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 16px;
`
export const ChipRowLast = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  margin-bottom: 24px;
`
