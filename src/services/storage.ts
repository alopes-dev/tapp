import AsyncStorage from '@react-native-async-storage/async-storage'

export const StorageKeys = {
  profile: 'lw:profile',
  links: 'lw:links',
  sections: 'lw:sections',
  analytics: 'lw:analytics',
  follows: 'lw:follows',
  wallets: 'lw:wallets',
} as const

export async function loadJSON<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key)
    if (raw == null) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

export async function saveJSON(key: string, value: unknown): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value))
  } catch {
    // best-effort; local persistence failures must not crash the app
  }
}
