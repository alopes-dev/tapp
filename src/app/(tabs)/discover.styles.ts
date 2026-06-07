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
  margin-bottom: 12px;
`

export const SearchCard = styled(Card)`
  margin-bottom: 14px;
`
