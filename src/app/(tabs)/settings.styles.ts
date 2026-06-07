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

export const Scroll = styled(ScrollView).attrs({ contentContainerStyle: { padding: 16 } })``

export const Title = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 20px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 14px;
`

export const RowButton = styled(Pressable)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  padding: 14px 0;
`

export const RowLabel = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`

export const Divider = styled(View)`
  height: 1px;
  background-color: ${({ theme }) => theme.colors.border};
`

export const Version = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-top: 20px;
`
