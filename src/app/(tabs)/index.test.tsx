import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))
const mockOpenURL = jest.fn((_u?: string) => Promise.resolve())
jest.mock('react-native/Libraries/Linking/Linking', () => ({
  default: { openURL: (u: string) => mockOpenURL(u) },
  openURL: (u: string) => mockOpenURL(u),
}))

import Home from './index'
import { useProfileStore } from '../../store/profileStore'
import { useLinksStore } from '../../store/linksStore'
import { useAnalyticsStore } from '../../store/analyticsStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO at Orbix', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('My Wallet home', () => {
  beforeEach(() => {
    mockPush.mockClear(); mockOpenURL.mockClear()
    useProfileStore.setState({ profile: sample })
    useLinksStore.setState({ links: [], sections: [] })
    useAnalyticsStore.setState({ profileViews: 0, lastViewedAt: null, linkClicks: {} })
  })

  it('renders the profile name, username and status', () => {
    const { getByText } = render(<Home />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('@robertfox')).toBeTruthy()
    expect(getByText('Open to work')).toBeTruthy()
  })

  it('routes to add-link when Add new is pressed', () => {
    const { getByText } = render(<Home />)
    fireEvent.press(getByText('Add new link'))
    expect(mockPush).toHaveBeenCalledWith('/link/add')
  })

  it('opens a link and increments its click counter when tapped', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/robertfox', icon: 'instagram', section: null,
    })
    const { getByText } = render(<Home />)
    const id = useLinksStore.getState().links[0].id
    fireEvent.press(getByText('Instagram'))
    expect(mockOpenURL).toHaveBeenCalledWith('https://instagram.com/robertfox')
    expect(useLinksStore.getState().links[0].clicks).toBe(1)
    // analytics must also record the tap (drives the Analytics screen)
    expect(useAnalyticsStore.getState().linkClicks[id]).toBe(1)
  })

  it('groups links under category section headers', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    useLinksStore.getState().addLink({
      category: 'contact', platform: 'email', label: 'Email',
      url: 'mailto:a@b.com', icon: 'email', section: null,
    })
    const { getByText } = render(<Home />)
    expect(getByText('SOCIAL')).toBeTruthy()
    expect(getByText('CONTACT')).toBeTruthy()
  })

  it('shows a pinned link card when a link is pinned', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const pinnedId = useLinksStore.getState().links[0].id
    useProfileStore.setState({ profile: { ...sample, pinnedLinkId: pinnedId } })
    const { getByText } = render(<Home />)
    expect(getByText('Pinned')).toBeTruthy()
  })

  it('opens the edit screen from a row action', () => {
    useLinksStore.getState().addLink({
      category: 'social', platform: 'instagram', label: 'Instagram',
      url: 'https://instagram.com/x', icon: 'instagram', section: null,
    })
    const id = useLinksStore.getState().links[0].id
    const { getByTestId } = render(<Home />)
    fireEvent.press(getByTestId(`link-action-${id}`))
    expect(mockPush).toHaveBeenCalledWith(`/link/${id}`)
  })

  it('previews the public profile from the header eye', () => {
    const { getByTestId } = render(<Home />)
    fireEvent.press(getByTestId('preview-button'))
    expect(mockPush).toHaveBeenCalledWith('/u/robertfox')
  })
})
