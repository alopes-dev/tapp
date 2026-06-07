import React from 'react'
import { render, fireEvent } from '../../test/render'
import { PlatformItem } from './PlatformItem'

const platform = { id: 'instagram', label: 'Instagram', icon: 'instagram', color: '#E1306C' }

describe('PlatformItem', () => {
  it('renders the label and fires onPress with the id', () => {
    const onPress = jest.fn()
    const { getByText } = render(<PlatformItem platform={platform} onPress={onPress} />)
    expect(getByText('Instagram')).toBeTruthy()
    fireEvent.press(getByText('Instagram'))
    expect(onPress).toHaveBeenCalledWith('instagram')
  })
})
