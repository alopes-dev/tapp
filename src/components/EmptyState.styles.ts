import { View, Text } from 'react-native'
import styled from 'styled-components/native'

export const Container = styled(View)`
  align-items: center;
  padding: 32px 24px;
`

export const IconWrap = styled(View)`
  margin-bottom: 12px;
`

export const Title = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.text};
  margin-bottom: 4px;
`

export const Subtitle = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-align: center;
  margin-bottom: 16px;
`
