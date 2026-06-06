import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { TagChip } from './TagChip'

describe('TagChip', () => {
  it('renders the tag text prefixed with #', () => {
    const { getByText } = render(<TagChip label="design" />)
    expect(getByText('#design')).toBeTruthy()
  })
  it('fires onPress with the label when tapped', () => {
    const onPress = jest.fn()
    const { getByText } = render(<TagChip label="dev" onPress={onPress} />)
    fireEvent.press(getByText('#dev'))
    expect(onPress).toHaveBeenCalledWith('dev')
  })
})
