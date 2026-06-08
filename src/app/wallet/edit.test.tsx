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
  bio: 'CEO', avatar: '', directMode: false, cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF', links: [], connections: [], createdAt: '', updatedAt: '',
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

  it('saves appearance changes (color + card style)', () => {
    const { getByText, getByTestId } = render(<EditWallet />)
    fireEvent.press(getByTestId('color-#8B5CF6'))
    fireEvent.press(getByText('Solid'))
    fireEvent.press(getByText('Save changes'))
    const w = useWalletsStore.getState().wallets[0]
    expect(w.color).toBe('#8B5CF6')
    expect(w.cardTheme).toBe('solid')
  })

  it('applies a gradient preset', () => {
    const { getByText, getByTestId } = render(<EditWallet />)
    fireEvent.press(getByTestId('gradient-0'))
    fireEvent.press(getByText('Save changes'))
    const w = useWalletsStore.getState().wallets[0]
    expect(w.gradient).toEqual(['#8B5CF6', '#EC4899'])
    expect(w.cardTheme).toBe('gradient')
  })
})
