import { Pressable, Text } from 'react-native'
import styled from 'styled-components/native'

type Variant = 'primary' | 'accent'

export const Button = styled(Pressable)<{ $variant: Variant; $disabled: boolean }>`
  background-color: ${({ theme, $variant }) =>
    $variant === 'accent' ? theme.colors.accent : theme.colors.buttonBg};
  border-radius: 30px;
  padding: 16px 24px;
  align-items: center;
  justify-content: center;
  opacity: ${({ $disabled }) => ($disabled ? 0.4 : 1)};
`

export const Label = styled(Text)<{ $variant: Variant }>`
  color: ${({ theme, $variant }) =>
    $variant === 'accent' ? theme.colors.onAccent : theme.colors.buttonText};
  font-family: Poppins_600SemiBold;
  font-size: 15px;
`
