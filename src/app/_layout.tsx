import { useEffect, useState } from 'react'
import { Stack } from 'expo-router'
import {
  useFonts,
  Poppins_400Regular,
  Poppins_500Medium,
  Poppins_600SemiBold,
  Poppins_700Bold,
  Poppins_800ExtraBold,
} from '@expo-google-fonts/poppins'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import { ThemeProvider as StyledThemeProvider } from 'styled-components/native'
import { hydrateStores, subscribePersistence } from '../services/persistence'
import { useProfileStore } from '../store/profileStore'
import { getTokens } from '../theme/tokens'
import { buildTheme } from '../theme'

export default function RootLayout() {
  const [hydrated, setHydrated] = useState(false)
  const profile = useProfileStore((s) => s.profile)
  const [fontsLoaded] = useFonts({
    Poppins_400Regular,
    Poppins_500Medium,
    Poppins_600SemiBold,
    Poppins_700Bold,
    Poppins_800ExtraBold,
  })

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    hydrateStores().then(() => {
      unsubscribe = subscribePersistence()
      setHydrated(true)
    })
    return () => unsubscribe?.()
  }, [])

  if (!hydrated || !fontsLoaded) return null

  // Drive the styled-components theme from the hydrated profile so the runtime
  // theme picker (light/dark/glass/minimal) + accent override re-theme the app.
  const styledTheme = buildTheme(getTokens(profile?.theme ?? 'light', profile?.accentColor))

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StyledThemeProvider theme={styledTheme}>
        <Stack screenOptions={{ headerShown: false }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="onboarding" />
          <Stack.Screen name="(tabs)" />
          <Stack.Screen name="link/add" options={{ presentation: 'modal' }} />
          <Stack.Screen name="link/[id]" options={{ presentation: 'modal' }} />
          <Stack.Screen name="link/reorder" options={{ presentation: 'modal' }} />
          <Stack.Screen name="wallet/[id]" />
          <Stack.Screen name="wallet/edit" options={{ presentation: 'modal' }} />
          <Stack.Screen name="share" options={{ presentation: 'modal' }} />
        </Stack>
      </StyledThemeProvider>
    </GestureHandlerRootView>
  )
}
