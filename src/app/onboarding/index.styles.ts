import { View, Pressable, KeyboardAvoidingView } from 'react-native'
import Animated from 'react-native-reanimated'
import styled from 'styled-components/native'

const AnimatedPressable = Animated.createAnimatedComponent(Pressable)

export const Screen = styled(View)`
  flex: 1;
  background-color: #000000;
`

export const Avoider = styled(KeyboardAvoidingView)`
  flex: 1;
`

export const Panel = styled(View)<{ $pb: number }>`
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: ${({ theme }) => theme.colors.surface};
  border-top-left-radius: 28px;
  border-top-right-radius: 28px;
  padding: 24px 28px ${({ $pb }) => $pb}px 28px;
`

export const Headline = styled(Animated.Text)`
  font-family: Poppins_700Bold;
  font-size: 32px;
  line-height: 40px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text};
  margin-top: 20px;
  margin-bottom: 32px;
`

export const Cta = styled(AnimatedPressable)`
  height: 56px;
  background-color: ${({ theme }) => theme.colors.buttonBg};
  border-radius: 28px;
  align-items: center;
  justify-content: center;
`

export const CtaText = styled.Text`
  font-family: Poppins_600SemiBold;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.buttonText};
`
