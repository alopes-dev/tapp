import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({
  useRouter: () => ({ push: mockPush, replace: jest.fn(), back: jest.fn() }),
}))

import Welcome from './index'

describe('Onboarding welcome', () => {
  beforeEach(() => mockPush.mockClear())
  it('shows the headline and navigates to setup on Get started', () => {
    const { getByText } = render(<Welcome />)
    expect(getByText(/Digital Business/i)).toBeTruthy()
    fireEvent.press(getByText('Get started'))
    expect(mockPush).toHaveBeenCalledWith('/onboarding/setup')
  })
})
