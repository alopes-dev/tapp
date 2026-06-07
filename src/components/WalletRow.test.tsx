import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { WalletRow } from './WalletRow'
import { Profile } from '../types'

const profile: Profile = {
  id: 's1', name: 'Bessie Cooper', username: 'bessie', bio: 'Designer', avatar: '',
  tags: ['design'], status: 'open', theme: 'light', accentColor: '#C5F24A',
  avatarShape: 'circle', pinnedLinkId: null, createdAt: '2026-01-01T00:00:00.000Z',
}

describe('WalletRow', () => {
  it('renders name and username and fires onPress', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <WalletRow profile={profile} following={false} onPress={onPress} onToggleFollow={() => {}} />
    )
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('@bessie')).toBeTruthy()
    fireEvent.press(getByText('Bessie Cooper'))
    expect(onPress).toHaveBeenCalled()
  })
  it('shows Follow / Following and fires onToggleFollow', () => {
    const onToggleFollow = jest.fn()
    const { getByText, rerender } = render(
      <WalletRow profile={profile} following={false} onPress={() => {}} onToggleFollow={onToggleFollow} />
    )
    fireEvent.press(getByText('Follow'))
    expect(onToggleFollow).toHaveBeenCalled()
    rerender(<WalletRow profile={profile} following={true} onPress={() => {}} onToggleFollow={onToggleFollow} />)
    expect(getByText('Following')).toBeTruthy()
  })
})
