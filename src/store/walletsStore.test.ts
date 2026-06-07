import { useWalletsStore } from './walletsStore'
import { Wallet } from '../types'

const seed: Omit<Wallet, 'id'> = {
  type: 'business',
  label: 'Business',
  sublabel: 'profile',
  name: 'Robert Fox',
  bio: 'CEO',
  avatar: '',
  connectedCount: 36,
  directMode: true,
  activeLinkCount: 5,
  linkPlatforms: ['instagram'],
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

  it('adds a wallet and makes it active when it is the first', () => {
    const id = useWalletsStore.getState().addWallet({ name: 'Personal', label: 'Personal' })
    expect(useWalletsStore.getState().wallets).toHaveLength(1)
    expect(useWalletsStore.getState().activeId).toBe(id)
  })

  it('toggles directMode for a specific wallet', () => {
    const id = useWalletsStore.getState().addWallet({ name: 'W' })
    useWalletsStore.getState().setDirectMode(id, true)
    expect(useWalletsStore.getState().wallets[0].directMode).toBe(true)
    useWalletsStore.getState().setDirectMode(id, false)
    expect(useWalletsStore.getState().wallets[0].directMode).toBe(false)
  })

  it('sets the active wallet', () => {
    useWalletsStore.getState().addWallet({ name: 'A' })
    const b = useWalletsStore.getState().addWallet({ name: 'B' })
    useWalletsStore.getState().setActive(b)
    expect(useWalletsStore.getState().activeId).toBe(b)
  })

  it('syncPrimary updates the first wallet in place', () => {
    useWalletsStore.getState().addWallet({ name: 'A' })
    useWalletsStore.getState().syncPrimary({ name: 'A2', connectedCount: 9 })
    expect(useWalletsStore.getState().wallets[0].name).toBe('A2')
    expect(useWalletsStore.getState().wallets[0].connectedCount).toBe(9)
  })
})
