import { useDiscoveryStore } from './discoveryStore'

beforeEach(() => {
  useDiscoveryStore.setState({ follows: [] })
})

describe('discoveryStore', () => {
  it('exposes the seeded wallets', () => {
    expect(useDiscoveryStore.getState().wallets().length).toBeGreaterThanOrEqual(3)
  })
  it('searches by username (case-insensitive)', () => {
    const r = useDiscoveryStore.getState().search('BESS')
    expect(r.map((w) => w.profile.username)).toContain('bessie')
  })
  it('searches by skill tag', () => {
    const r = useDiscoveryStore.getState().search('marketing')
    expect(r.map((w) => w.profile.username)).toContain('regina')
  })
  it('returns all wallets for an empty query', () => {
    expect(useDiscoveryStore.getState().search('').length).toBe(
      useDiscoveryStore.getState().wallets().length
    )
  })
  it('toggles follow state', () => {
    useDiscoveryStore.getState().toggleFollow('bessie')
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(true)
    useDiscoveryStore.getState().toggleFollow('bessie')
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(false)
  })
})
