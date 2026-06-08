import { useWalletsStore } from './walletsStore'
import { Wallet } from '../types'

const seed: Omit<Wallet, 'id' | 'createdAt' | 'updatedAt'> = {
  type: 'business',
  label: 'Business',
  sublabel: 'profile',
  name: 'Robert Fox',
  bio: 'CEO',
  avatar: '',
  directMode: true,
  cardTheme: 'minimal',
  color: '#4ADE80',
  gradient: null,
  icon: 'briefcase-outline',
  iconColor: '#FFFFFF',
  links: [],
  connections: [],
}

beforeEach(() => {
  useWalletsStore.setState({ wallets: [], activeId: null })
})

describe('walletsStore', () => {
  it('seeds a primary wallet only once', () => {
    useWalletsStore.getState().ensureSeeded(seed)
    useWalletsStore.getState().ensureSeeded({ ...seed, name: 'Someone Else' })
    const { wallets, activeId } = useWalletsStore.getState()
    expect(wallets).toHaveLength(1)
    expect(wallets[0].name).toBe('Robert Fox')
    expect(activeId).toBe(wallets[0].id)
  })

  it('adds, updates and deletes wallets (reselecting active)', () => {
    const a = useWalletsStore.getState().addWallet({ name: 'A' })
    const b = useWalletsStore.getState().addWallet({ name: 'B' })
    expect(useWalletsStore.getState().wallets).toHaveLength(2)
    useWalletsStore.getState().setActive(b)
    useWalletsStore.getState().updateWallet(b, { name: 'B2' })
    expect(useWalletsStore.getState().wallets[1].name).toBe('B2')
    useWalletsStore.getState().deleteWallet(b)
    expect(useWalletsStore.getState().wallets).toHaveLength(1)
    expect(useWalletsStore.getState().activeId).toBe(a) // reselected
  })

  it('toggles directMode for a specific wallet', () => {
    const id = useWalletsStore.getState().addWallet({ name: 'W' })
    useWalletsStore.getState().setDirectMode(id, true)
    expect(useWalletsStore.getState().wallets[0].directMode).toBe(true)
  })

  it('manages per-wallet links (add, update, delete)', () => {
    const id = useWalletsStore.getState().addWallet({ name: 'W' })
    useWalletsStore.getState().addLink(id, {
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', iconColor: '#fff', active: true, clicks: 0, order: 0,
    })
    let links = useWalletsStore.getState().wallets[0].links
    expect(links).toHaveLength(1)
    const linkId = links[0].id
    expect(links[0].walletId).toBe(id)
    useWalletsStore.getState().updateLink(id, linkId, { active: false })
    expect(useWalletsStore.getState().wallets[0].links[0].active).toBe(false)
    useWalletsStore.getState().deleteLink(id, linkId)
    expect(useWalletsStore.getState().wallets[0].links).toHaveLength(0)
  })

  it('manages per-wallet connections (add, remove)', () => {
    const id = useWalletsStore.getState().addWallet({ name: 'W' })
    useWalletsStore.getState().addConnection(id, {
      name: 'Bessie', avatar: '', location: 'Los Angeles, CA', connectedAt: '2026-01-01T00:00:00.000Z',
    })
    const conns = useWalletsStore.getState().wallets[0].connections
    expect(conns).toHaveLength(1)
    expect(conns[0].name).toBe('Bessie')
    useWalletsStore.getState().removeConnection(id, conns[0].id)
    expect(useWalletsStore.getState().wallets[0].connections).toHaveLength(0)
  })

  it('syncPrimaryIdentity updates the first wallet identity in place', () => {
    useWalletsStore.getState().addWallet({ name: 'A' })
    useWalletsStore.getState().syncPrimaryIdentity({ name: 'A2', bio: 'new', avatar: '' })
    expect(useWalletsStore.getState().wallets[0].name).toBe('A2')
    expect(useWalletsStore.getState().wallets[0].bio).toBe('new')
  })
})
