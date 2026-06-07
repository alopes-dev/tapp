import React, { useEffect, useState } from 'react'
import {
  FlatList,
  Platform,
  useWindowDimensions,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native'
import { useRouter } from 'expo-router'
import { useSafeAreaInsets } from 'react-native-safe-area-context'
import { useAnimatedStyle, useSharedValue, withSpring, withTiming } from 'react-native-reanimated'
import { OnboardingSlide } from '../../components/OnboardingSlide/OnboardingSlide'
import { PaginationDots } from '../../components/PaginationDots/PaginationDots'
import * as S from './index.styles'

type Slide = { id: string; image: { uri: string }; headline: string }

// Remote photos so the screen renders without bundled assets. To use local
// images, drop files in assets/images and swap to require('@/assets/images/...').
const slides: Slide[] = [
  {
    id: '1',
    image: { uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80' },
    headline: 'Tapp is your\nDigital Business\nCard',
  },
  {
    id: '2',
    image: { uri: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=900&q=80' },
    headline: 'All your links\nin one place',
  },
  {
    id: '3',
    image: { uri: 'https://images.unsplash.com/photo-1521119989659-a83eee488004?auto=format&fit=crop&w=900&q=80' },
    headline: 'Share your identity\nwith one tap',
  },
]

export default function Welcome() {
  const router = useRouter()
  const { width, height } = useWindowDimensions()
  const insets = useSafeAreaInsets()
  const [active, setActive] = useState(0)

  const fade = useSharedValue(1)
  const scale = useSharedValue(1)

  // Cross-fade the headline when the slide changes.
  useEffect(() => {
    fade.value = 0
    fade.value = withTiming(1, { duration: 280 })
  }, [active, fade])

  const fadeStyle = useAnimatedStyle(() => ({ opacity: fade.value }))
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }))

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const i = Math.round(e.nativeEvent.contentOffset.x / width)
    if (i !== active) setActive(i)
  }

  return (
    <S.Screen>
      <S.Avoider behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <FlatList
          data={slides}
          keyExtractor={(s) => s.id}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          onMomentumScrollEnd={onScrollEnd}
          renderItem={({ item }) => <OnboardingSlide image={item.image} width={width} height={height} />}
        />

        <S.Panel $pb={insets.bottom + 24}>
          <PaginationDots count={slides.length} activeIndex={active} />
          <S.Headline style={fadeStyle} accessibilityRole="header">
            {slides[active].headline}
          </S.Headline>
          <S.Cta
            style={scaleStyle}
            accessibilityRole="button"
            accessibilityLabel="Get started with Tapp"
            onPressIn={() => {
              scale.value = withSpring(0.97)
            }}
            onPressOut={() => {
              scale.value = withSpring(1)
            }}
            onPress={() => router.push('/onboarding/setup' as any)}
          >
            <S.CtaText>Get started</S.CtaText>
          </S.Cta>
        </S.Panel>
      </S.Avoider>
    </S.Screen>
  )
}
