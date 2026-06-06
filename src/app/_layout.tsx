import { useEffect, useState } from 'react'
import { Stack } from 'expo-router'
import { hydrateStores, subscribePersistence } from '../services/persistence'

export default function RootLayout() {
  const [ready, setReady] = useState(false)

  useEffect(() => {
    let unsubscribe: (() => void) | undefined
    hydrateStores().then(() => {
      unsubscribe = subscribePersistence()
      setReady(true)
    })
    return () => unsubscribe?.()
  }, [])

  if (!ready) return null

  return <Stack screenOptions={{ headerShown: false }} />
}
