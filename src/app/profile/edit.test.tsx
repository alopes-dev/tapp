import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

jest.mock('expo-router', () => ({ useRouter: () => ({ back: jest.fn(), push: jest.fn() }) }))
const mockLaunch = jest.fn((_opts?: any) =>
  Promise.resolve({ canceled: false, assets: [{ uri: 'file://new-avatar.jpg' }] })
)
jest.mock('expo-image-picker', () => ({
  launchImageLibraryAsync: (opts: any) => mockLaunch(opts),
  requestMediaLibraryPermissionsAsync: () => Promise.resolve({ granted: true }),
  MediaTypeOptions: { Images: 'Images' },
}))

import EditProfile from './edit'
import { useProfileStore } from '../../store/profileStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: ['design'],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Profile editor', () => {
  beforeEach(() => {
    mockLaunch.mockClear()
    useProfileStore.setState({ profile: { ...sample } })
  })

  it('edits the name inline', () => {
    const { getByDisplayValue } = render(<EditProfile />)
    fireEvent.changeText(getByDisplayValue('Robert Fox'), 'Bob Fox')
    expect(useProfileStore.getState().profile?.name).toBe('Bob Fox')
  })

  it('changes the theme', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Dark'))
    expect(useProfileStore.getState().profile?.theme).toBe('dark')
  })

  it('changes the accent color', () => {
    const { getByTestId } = render(<EditProfile />)
    fireEvent.press(getByTestId('accent-#FF6B6B'))
    expect(useProfileStore.getState().profile?.accentColor).toBe('#FF6B6B')
  })

  it('changes the avatar shape', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Square'))
    expect(useProfileStore.getState().profile?.avatarShape).toBe('square')
  })

  it('changes the status', () => {
    const { getByText } = render(<EditProfile />)
    fireEvent.press(getByText('Freelance'))
    expect(useProfileStore.getState().profile?.status).toBe('freelance')
  })
})
