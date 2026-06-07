import { Text } from 'react-native'
import styled from 'styled-components/native'

export const Title = styled(Text)`
  font-family: Poppins_600SemiBold;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
  text-transform: uppercase;
  letter-spacing: 0.5px;
  margin-top: 12px;
  margin-bottom: 6px;
`
