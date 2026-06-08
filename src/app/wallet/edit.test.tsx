import React from 'react'
import { render, fireEvent } from '../../test/render'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: jest.fn() }),
  useLocalSearchParams: () => ({ id: 'w1' }),
}))
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: (..._a: any[]) => Promise.resolve({ canceled: true }),
  requestMediaLibraryPermissionsAsync: () => Promise.resolve({ granted: true }),
}))

import EditWallet from './edit'
import { useWalletsStore } from '../../store/walletsStore'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO', avatar: '', directMode: false, links: [], connections: [], createdAt: '', updatedAt: '',
}

describe('Edit Wallet', () => {
  beforeEach(() => {
    mockBack.mockClear()
    useWalletsStore.setState({ wallets: [wallet], activeId: 'w1' })
  })

  it('pre-fills fields and saves changes via updateWallet', () => {
    const { getByDisplayValue, getByText } = render(<EditWallet />)
    expect(getByDisplayValue('Robert Fox')).toBeTruthy()
    fireEvent.changeText(getByDisplayValue('Robert Fox'), 'Bob Fox')
    fireEvent.press(getByText('Save changes'))
    expect(useWalletsStore.getState().wallets[0].name).toBe('Bob Fox')
    expect(mockBack).toHaveBeenCalled()
  })

  it('changes the wallet type', () => {
    const { getByText } = render(<EditWallet />)
    fireEvent.press(getByText('Creative'))
    fireEvent.press(getByText('Save changes'))
    expect(useWalletsStore.getState().wallets[0].type).toBe('creative')
  })
})
