import { Pressable, Text } from 'react-native'
import styled from 'styled-components/native'

export const Chip = styled(Pressable)<{ $selected: boolean }>`
  background-color: ${({ theme, $selected }) => ($selected ? theme.colors.accent : theme.colors.border)};
  border-radius: 20px;
  padding: 6px 12px;
  margin-right: 8px;
  margin-bottom: 8px;
`

export const Label = styled(Text)<{ $selected: boolean }>`
  color: ${({ theme, $selected }) => ($selected ? '#1A1A1A' : theme.colors.textSecondary)};
  font-family: Poppins_500Medium;
  font-size: 12px;
`
