import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import Discover from './discover'
import { useDiscoveryStore } from '../../store/discoveryStore'

describe('Discover screen', () => {
  beforeEach(() => {
    mockPush.mockClear()
    useDiscoveryStore.setState({ follows: [] })
  })

  it('lists the seeded wallets', () => {
    const { getByText } = render(<Discover />)
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('Julie Marsh')).toBeTruthy()
    expect(getByText('Regina Vu')).toBeTruthy()
  })

  it('filters by skill tag via search', () => {
    const { getByPlaceholderText, getByText, queryByText } = render(<Discover />)
    fireEvent.changeText(getByPlaceholderText('Search by name or skill'), 'marketing')
    expect(getByText('Regina Vu')).toBeTruthy()
    expect(queryByText('Bessie Cooper')).toBeNull()
  })

  it('follows a wallet', () => {
    const { getByTestId } = render(<Discover />)
    fireEvent.press(getByTestId('follow-bessie'))
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(true)
  })

  it('opens a public profile when a wallet is tapped', () => {
    const { getByText } = render(<Discover />)
    fireEvent.press(getByText('Bessie Cooper'))
    expect(mockPush).toHaveBeenCalledWith('/u/bessie')
  })
})
