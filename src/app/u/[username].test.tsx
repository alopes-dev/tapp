import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockReplace = jest.fn()
let mockRouteUsername = 'robertfox'
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, push: jest.fn(), back: jest.fn() }),
  useLocalSearchParams: () => ({ username: mockRouteUsername }),
}))
const mockOpenURL = jest.fn((_u?: string) => Promise.resolve())
jest.mock('react-native/Libraries/Linking/Linking', () => ({
  default: { openURL: (u: string) => mockOpenURL(u) },
  openURL: (u: string) => mockOpenURL(u),
}))

import PublicProfile from './[username]'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Public profile', () => {
  beforeEach(() => {
    mockReplace.mockClear(); mockOpenURL.mockClear()
    mockRouteUsername = 'robertfox'
    useProfileStore.setState({ profile: { ...sample } })
    useLinksStore.setState({ links: [], sections: [] })
    useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
  })

  it('renders the local profile and a Create-my-own-Wallet CTA', () => {
    const { getByText } = render(<PublicProfile />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('Create my own Wallet')).toBeTruthy()
  })

  it('records a profile view on mount for the own profile', () => {
    render(<PublicProfile />)
    expect(useAnalyticsStore.getState().profileViews).toBe(1)
  })

  it('opens a link and increments clicks for the own profile', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const { getByText } = render(<PublicProfile />)
    fireEvent.press(getByText('Instagram'))
    expect(mockOpenURL).toHaveBeenCalledWith('https://instagram.com/x')
    expect(useLinksStore.getState().links[0].clicks).toBe(1)
  })

  it('renders a seeded wallet by username', () => {
    mockRouteUsername = 'bessie'
    useProfileStore.setState({ profile: { ...sample } }) // local is robertfox, route is bessie → seed
    const { getByText } = render(<PublicProfile />)
    expect(getByText('Bessie Cooper')).toBeTruthy()
  })

  it('shows not-found for an unknown username', () => {
    mockRouteUsername = 'ghost'
    useProfileStore.setState({ profile: { ...sample } })
    const { getByText } = render(<PublicProfile />)
    expect(getByText(/not found/i)).toBeTruthy()
  })
})
