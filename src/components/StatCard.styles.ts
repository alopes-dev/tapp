import { Text } from 'react-native'
import styled from 'styled-components/native'
import { Card } from './Card'

export const Wrapper = styled(Card)`
  flex: 1;
`

export const Value = styled(Text)`
  font-family: Poppins_800ExtraBold;
  font-size: 28px;
  color: ${({ theme }) => theme.colors.text};
`

export const Label = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 2px;
`
