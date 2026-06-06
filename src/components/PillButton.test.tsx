// src/components/PillButton.test.tsx
import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { PillButton } from './PillButton'

describe('PillButton', () => {
  it('renders its label and fires onPress', () => {
    const onPress = jest.fn()
    const { getByText } = render(<PillButton label="Get started" onPress={onPress} />)
    fireEvent.press(getByText('Get started'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })
  it('does not fire onPress when disabled', () => {
    const onPress = jest.fn()
    const { getByText } = render(<PillButton label="Next" onPress={onPress} disabled />)
    fireEvent.press(getByText('Next'))
    expect(onPress).not.toHaveBeenCalled()
  })
})
