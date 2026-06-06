import AsyncStorage from '@react-native-async-storage/async-storage'
import { loadJSON, saveJSON, StorageKeys } from './storage'

beforeEach(async () => {
  await AsyncStorage.clear()
})

describe('storage', () => {
  it('returns the fallback when no value is stored', async () => {
    const result = await loadJSON(StorageKeys.profile, null)
    expect(result).toBeNull()
  })

  it('round-trips a saved value', async () => {
    await saveJSON(StorageKeys.analytics, { profileViews: 3, lastViewedAt: null, linkClicks: {} })
    const result = await loadJSON(StorageKeys.analytics, { profileViews: 0, lastViewedAt: null, linkClicks: {} })
    expect(result.profileViews).toBe(3)
  })

  it('returns the fallback when stored JSON is corrupt', async () => {
    await AsyncStorage.setItem(StorageKeys.links, 'not json{')
    const result = await loadJSON(StorageKeys.links, [])
    expect(result).toEqual([])
  })
})
