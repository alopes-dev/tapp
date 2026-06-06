import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { TextField } from './TextField'

describe('TextField', () => {
  it('renders label and calls onChangeText', () => {
    const onChangeText = jest.fn()
    const { getByText, getByPlaceholderText } = render(
      <TextField label="Name" placeholder="Your name" value="" onChangeText={onChangeText} />
    )
    expect(getByText('Name')).toBeTruthy()
    fireEvent.changeText(getByPlaceholderText('Your name'), 'Robert')
    expect(onChangeText).toHaveBeenCalledWith('Robert')
  })
  it('shows an error message when provided', () => {
    const { getByText } = render(
      <TextField label="Username" value="ab" onChangeText={() => {}} error="Too short" />
    )
    expect(getByText('Too short')).toBeTruthy()
  })
})
