import { useEffect, useState } from 'react'
import { Stack } from 'expo-router'
import { hydrateStores, subscribePersistence } from '../services/persistence'
import { ThemeProvider } from '../theme/ThemeProvider'
import { useProfileStore } from '../store/profileStore'

export default function RootLayout() {
  const [ready, setReady] = useState(false)
  const profile = useProfileStore((s) => s.profile)

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    hydrateStores().then(() => {
      unsubscribe = subscribePersistence()
      setReady(true)
    })
    return () => unsubscribe?.()
  }, [])

  if (!ready) return null

  // Drive theming from the hydrated profile so every screen's useTheme()
  // reflects the user's chosen theme + accent (defaults to light/lime).
  return (
    <ThemeProvider theme={profile?.theme} accentColor={profile?.accentColor}>
      <Stack screenOptions={{ headerShown: false }} />
    </ThemeProvider>
  )
}
