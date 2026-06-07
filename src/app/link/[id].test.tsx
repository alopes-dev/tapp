import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: jest.fn(), replace: jest.fn() }),
  useLocalSearchParams: () => ({ id: 'l1' }),
}))

import EditLink from './[id]'
import { useLinksStore } from '../../store/linksStore'
import { useProfileStore } from '../../store/profileStore'

function seedLink() {
  useLinksStore.setState({ links: [], sections: [] })
  useLinksStore.getState().addLink({
    category: 'social', platform: 'instagram', label: 'Instagram',
    url: 'https://instagram.com/old', icon: 'instagram', section: null,
  })
  // force its id to 'l1' for the route param
  const created = useLinksStore.getState().links[0]
  useLinksStore.setState({ links: [{ ...created, id: 'l1' }] })
}

describe('Edit link', () => {
  beforeEach(() => {
    mockBack.mockClear()
    seedLink()
    useProfileStore.setState({ profile: null })
  })

  it('saves edits to label and url, then navigates back', () => {
    const { getByText, getByDisplayValue } = render(<EditLink />)
    fireEvent.changeText(getByDisplayValue('Instagram'), 'My IG')
    fireEvent.changeText(getByDisplayValue('https://instagram.com/old'), 'https://instagram.com/new')
    fireEvent.press(getByText('Save'))
    const link = useLinksStore.getState().links[0]
    expect(link.label).toBe('My IG')
    expect(link.url).toBe('https://instagram.com/new')
    expect(mockBack).toHaveBeenCalled()
  })

  it('deletes the link and navigates back', () => {
    const { getByText } = render(<EditLink />)
    fireEvent.press(getByText('Delete link'))
    expect(useLinksStore.getState().links).toHaveLength(0)
    expect(mockBack).toHaveBeenCalled()
  })

  it('pins the link via setPinnedLink when a profile exists', () => {
    useProfileStore.setState({
      profile: {
        id: 'p', name: 'R', username: 'r', bio: '', avatar: '', tags: [], status: 'open',
        theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
        createdAt: '2026-01-01T00:00:00.000Z',
      },
    })
    const { getByText } = render(<EditLink />)
    fireEvent.press(getByText('Pin to top'))
    expect(useProfileStore.getState().profile?.pinnedLinkId).toBe('l1')
  })
})
