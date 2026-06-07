import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import Settings from './settings'

describe('Settings', () => {
  beforeEach(() => mockPush.mockClear())
  it('navigates to the profile editor', () => {
    const { getByText } = render(<Settings />)
    fireEvent.press(getByText('Edit profile'))
    expect(mockPush).toHaveBeenCalledWith('/profile/edit')
  })
})
