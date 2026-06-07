import { View, Text } from 'react-native'
import styled from 'styled-components/native'

export const Badge = styled(View)`
  flex-direction: row;
  align-items: center;
  align-self: flex-start;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: 20px;
  padding: 4px 10px;
`

export const Dot = styled(View)<{ $color: string }>`
  width: 7px;
  height: 7px;
  border-radius: 4px;
  background-color: ${({ $color }) => $color};
  margin-right: 6px;
`

export const Label = styled(Text)`
  font-family: Poppins_500Medium;
  font-size: 11px;
  color: ${({ theme }) => theme.colors.textSecondary};
`
