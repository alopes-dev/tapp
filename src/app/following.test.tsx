import React from 'react'
import { render, fireEvent } from '../test/render'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush, back: jest.fn() }) }))

import Following from './following'
import { useDiscoveryStore } from '../store/discoveryStore'

describe('Following', () => {
  beforeEach(() => {
    mockPush.mockClear()
    useDiscoveryStore.setState({ follows: [] })
  })

  it('shows an empty state with an Explore CTA when following nobody', () => {
    const { getByText } = render(<Following />)
    expect(getByText(/not following anyone/i)).toBeTruthy()
    fireEvent.press(getByText('Explore people'))
    expect(mockPush).toHaveBeenCalledWith('/discover')
  })

  it('lists followed users and unfollows from the row', () => {
    useDiscoveryStore.setState({ follows: ['bessie'] })
    const { getByText, getByTestId } = render(<Following />)
    expect(getByText('Bessie Cooper')).toBeTruthy()
    fireEvent.press(getByTestId('follow-bessie'))
    expect(useDiscoveryStore.getState().isFollowing('bessie')).toBe(false)
  })

  it('opens a followed user profile when the row is tapped', () => {
    useDiscoveryStore.setState({ follows: ['bessie'] })
    const { getByText } = render(<Following />)
    fireEvent.press(getByText('Bessie Cooper'))
    expect(mockPush).toHaveBeenCalledWith('/u/bessie')
  })
})
