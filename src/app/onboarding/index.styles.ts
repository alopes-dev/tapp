import { View, Text } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import styled from 'styled-components/native'
import { Card } from '../../components/Card'

export const Screen = styled(View)`
  flex: 1;
  background-color: ${({ theme }) => theme.colors.background};
`
export const Safe = styled(SafeAreaView)`
  flex: 1;
  padding: 16px;
`
export const Hero = styled(View)`
  flex: 1;
  border-radius: 28px;
  background-color: #cfd4d8;
  align-items: center;
  justify-content: center;
  margin-bottom: 16px;
`
export const HeroCard = styled(Card)`
  padding: 24px;
`
export const Headline = styled(Text)`
  font-family: Poppins_800ExtraBold;
  font-size: 28px;
  line-height: 34px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 20px;
`
