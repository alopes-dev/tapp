import { View, TextInput } from 'react-native'
import styled from 'styled-components/native'

export const Bar = styled(View)`
  flex-direction: row;
  align-items: center;
  background-color: ${({ theme }) => theme.colors.border};
  border-radius: 12px;
  height: 44px;
  padding: 0 14px;
  margin-top: 16px;
`
export const Input = styled(TextInput)`
  flex: 1;
  margin: 0 10px;
  font-family: Poppins_400Regular;
  font-size: 14px;
  color: ${({ theme }) => theme.colors.text};
`
