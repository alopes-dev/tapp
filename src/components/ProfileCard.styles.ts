import { View, Text } from 'react-native'
import styled from 'styled-components/native'

export const Header = styled(View)`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

export const HeaderText = styled(View)`
  flex: 1;
`

export const Name = styled(Text)`
  font-family: Poppins_700Bold;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.text};
`

export const Username = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.textSecondary};
`

export const Bio = styled(Text)`
  font-family: Poppins_400Regular;
  font-size: 13px;
  color: ${({ theme }) => theme.colors.textSecondary};
  margin-top: 8px;
`

export const Tags = styled(View)`
  flex-direction: row;
  flex-wrap: wrap;
  margin-top: 10px;
`

export const Divider = styled(View)`
  margin-top: 12px;
  padding-top: 10px;
  border-top-width: 1px;
  border-top-color: ${({ theme }) => theme.colors.border};
`
