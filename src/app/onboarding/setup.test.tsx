import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockReplace = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ replace: mockReplace, push: jest.fn(), back: jest.fn() }),
}))

import Setup from './setup'
import { useProfileStore } from '../../store/profileStore'

describe('Onboarding setup', () => {
  beforeEach(() => {
    mockReplace.mockClear()
    useProfileStore.setState({ profile: null })
  })

  it('disables Create until name and a valid username are entered', () => {
    const { getByText, getByPlaceholderText } = render(<Setup />)
    const create = getByText('Create my wallet')
    fireEvent.press(create)
    expect(useProfileStore.getState().profile).toBeNull() // nothing happened

    fireEvent.changeText(getByPlaceholderText('Your name'), 'Robert Fox')
    fireEvent.changeText(getByPlaceholderText('username'), 'robertfox')
    fireEvent.press(getByText('Create my wallet'))

    const p = useProfileStore.getState().profile
    expect(p?.name).toBe('Robert Fox')
    expect(p?.username).toBe('robertfox')
    expect(mockReplace).toHaveBeenCalledWith('/(tabs)')
  })

  it('shows an error for a too-short username', () => {
    const { getByText, getByPlaceholderText } = render(<Setup />)
    fireEvent.changeText(getByPlaceholderText('Your name'), 'A')
    fireEvent.changeText(getByPlaceholderText('username'), 'ab')
    fireEvent.press(getByText('Create my wallet'))
    expect(getByText(/at least 3 characters/i)).toBeTruthy()
    expect(useProfileStore.getState().profile).toBeNull()
  })
})
