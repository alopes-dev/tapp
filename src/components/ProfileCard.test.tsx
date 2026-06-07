import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { ProfileCard } from './ProfileCard'
import { Profile } from '../types'

const profile: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO at Orbix', avatar: '',
  tags: ['design', 'product'], status: 'open', theme: 'light', accentColor: '#C5F24A',
  avatarShape: 'circle', pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

describe('ProfileCard', () => {
  it('renders name, username, bio, tags, and status', () => {
    const { getByText } = render(<ProfileCard profile={profile} />)
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('@robertfox')).toBeTruthy()
    expect(getByText('CEO at Orbix')).toBeTruthy()
    expect(getByText('#design')).toBeTruthy()
    expect(getByText('Open to work')).toBeTruthy()
  })
  it('fires onPress when provided', () => {
    const onPress = jest.fn()
    const { getByText } = render(<ProfileCard profile={profile} onPress={onPress} />)
    fireEvent.press(getByText('Robert Fox'))
    expect(onPress).toHaveBeenCalled()
  })
})
