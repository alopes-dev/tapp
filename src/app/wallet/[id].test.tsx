import React from 'react'
import { render, fireEvent } from '../../test/render'

const mockPush = jest.fn()
const mockBack = jest.fn()
const mockReplace = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, back: mockBack, replace: mockReplace }),
  useLocalSearchParams: () => ({ id: 'w1' }),
}))

import WalletDetail from './[id]'
import { useWalletsStore } from '../../store/walletsStore'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO', avatar: '', directMode: true, createdAt: '', updatedAt: '',
  cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF',
  links: [
    { id: 'l1', walletId: 'w1', category: 'social', platform: 'instagram', label: 'Instagram', url: 'https://instagram.com/x', icon: 'instagram', iconColor: '#fff', active: true, clicks: 0, order: 0 },
  ],
  connections: [
    { id: 'bessie', walletId: 'w1', name: 'Bessie Cooper', avatar: '', location: 'Los Angeles, CA', connectedAt: '' },
  ],
}

describe('Wallet Detail', () => {
  beforeEach(() => {
    mockPush.mockClear(); mockBack.mockClear(); mockReplace.mockClear()
    useWalletsStore.setState({ wallets: [wallet], activeId: 'w1' })
  })

  it('renders the wallet name, its links and connections, and stat pills', () => {
    const { getByText } = render(<WalletDetail />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('Instagram')).toBeTruthy()
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('1 Connected')).toBeTruthy()
    expect(getByText('1 Links')).toBeTruthy()
  })

  it('navigates to the edit screen from the Edit Wallet button', () => {
    const { getByText } = render(<WalletDetail />)
    fireEvent.press(getByText('Edit Wallet'))
    expect(mockPush).toHaveBeenCalledWith('/wallet/edit?id=w1')
  })

  it('shows empty states when the wallet has no links or connections', () => {
    useWalletsStore.setState({ wallets: [{ ...wallet, links: [], connections: [] }], activeId: 'w1' })
    const { getByText } = render(<WalletDetail />)
    expect(getByText('No links added yet')).toBeTruthy()
    expect(getByText('No connections yet')).toBeTruthy()
  })
})
