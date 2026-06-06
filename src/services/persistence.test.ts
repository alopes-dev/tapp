import AsyncStorage from '@react-native-async-storage/async-storage'
import { hydrateStores, persistNow } from './persistence'
import { StorageKeys } from './storage'
import { useProfileStore } from '../store/profileStore'
import { useLinksStore } from '../store/linksStore'
import { useAnalyticsStore } from '../store/analyticsStore'
import { Profile } from '../types'

const sample: Profile = {
  id: 'p1', name: 'Robert', username: 'robertfox', bio: '', avatar: '', tags: [],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle',
  pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

beforeEach(async () => {
  await AsyncStorage.clear()
  useProfileStore.setState({ profile: null })
  useLinksStore.setState({ links: [], sections: [] })
  useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
})

describe('persistence', () => {
  it('persistNow writes current store state to storage', async () => {
    useProfileStore.getState().setProfile(sample)
    useAnalyticsStore.setState({ profileViews: 5, lastViewedAt: null, linkClicks: {} })
    await persistNow()
    const rawProfile = await AsyncStorage.getItem(StorageKeys.profile)
    const rawAnalytics = await AsyncStorage.getItem(StorageKeys.analytics)
    expect(JSON.parse(rawProfile!).username).toBe('robertfox')
    expect(JSON.parse(rawAnalytics!).profileViews).toBe(5)
  })

  it('hydrateStores loads saved state into the stores', async () => {
    useProfileStore.getState().setProfile(sample)
    await persistNow()
    useProfileStore.setState({ profile: null })
    await hydrateStores()
    expect(useProfileStore.getState().profile?.username).toBe('robertfox')
  })

  it('hydrateStores leaves defaults when storage is empty', async () => {
    await hydrateStores()
    expect(useProfileStore.getState().profile).toBeNull()
    expect(useLinksStore.getState().links).toEqual([])
  })
})
