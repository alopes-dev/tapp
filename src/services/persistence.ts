import { Profile, Link, Section, Analytics, Wallet } from '../types'
import { loadJSON, saveJSON, StorageKeys } from './storage'
import { debounce } from './debounce'
import { useProfileStore } from '../store/profileStore'
import { useLinksStore } from '../store/linksStore'
import { useAnalyticsStore } from '../store/analyticsStore'
import { useDiscoveryStore } from '../store/discoveryStore'
import { useWalletsStore } from '../store/walletsStore'

type WalletsBlob = { wallets: Wallet[]; activeId: string | null }

export async function hydrateStores(): Promise<void> {
  const profile = await loadJSON<Profile | null>(StorageKeys.profile, null)
  const links = await loadJSON<Link[]>(StorageKeys.links, [])
  const sections = await loadJSON<Section[]>(StorageKeys.sections, [])
  const analytics = await loadJSON<Analytics>(StorageKeys.analytics, {
    profileViews: 0,
    lastViewedAt: null,
    linkClicks: {},
  })
  const follows = await loadJSON<string[]>(StorageKeys.follows, [])
  const walletsBlob = await loadJSON<WalletsBlob>(StorageKeys.wallets, { wallets: [], activeId: null })

  if (profile) useProfileStore.setState({ profile })
  useLinksStore.setState({ links, sections })
  useAnalyticsStore.setState({
    profileViews: analytics.profileViews,
    lastViewedAt: analytics.lastViewedAt,
    linkClicks: analytics.linkClicks,
  })
  useDiscoveryStore.setState({ follows })
  // Normalize wallets persisted before per-wallet links/connections existed so
  // every wallet always has these arrays (older data lacked them).
  const normalizedWallets = (walletsBlob.wallets ?? []).map((w) => ({
    ...w,
    links: w.links ?? [],
    connections: w.connections ?? [],
    cardTheme: w.cardTheme ?? 'minimal',
    color: w.color ?? '#4ADE80',
    gradient: w.gradient ?? null,
    icon: w.icon ?? 'briefcase-outline',
    iconColor: w.iconColor ?? '#FFFFFF',
  }))
  useWalletsStore.setState({ wallets: normalizedWallets, activeId: walletsBlob.activeId })
}

export async function persistNow(): Promise<void> {
  const { profile } = useProfileStore.getState()
  const { links, sections } = useLinksStore.getState()
  const { profileViews, lastViewedAt, linkClicks } = useAnalyticsStore.getState()
  const { follows } = useDiscoveryStore.getState()
  const { wallets, activeId } = useWalletsStore.getState()

  await saveJSON(StorageKeys.profile, profile)
  await saveJSON(StorageKeys.links, links)
  await saveJSON(StorageKeys.sections, sections)
  await saveJSON(StorageKeys.analytics, { profileViews, lastViewedAt, linkClicks })
  await saveJSON(StorageKeys.follows, follows)
  await saveJSON(StorageKeys.wallets, { wallets, activeId })
}

const debouncedPersist = debounce(() => {
  void persistNow()
}, 300)

/** Subscribe all stores so any change is persisted (debounced). Returns an unsubscribe fn. */
export function subscribePersistence(): () => void {
  const unsubs = [
    useProfileStore.subscribe(debouncedPersist),
    useLinksStore.subscribe(debouncedPersist),
    useAnalyticsStore.subscribe(debouncedPersist),
    useDiscoveryStore.subscribe(debouncedPersist),
    useWalletsStore.subscribe(debouncedPersist),
  ]
  return () => unsubs.forEach((u) => u())
}
