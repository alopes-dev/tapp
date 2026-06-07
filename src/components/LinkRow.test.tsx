import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'
import { LinkRow } from './LinkRow'
import { Link } from '../types'

const link: Link = {
  id: 'l1', category: 'social', platform: 'instagram', label: 'Instagram',
  url: 'https://instagram.com/x', icon: 'instagram', active: true, clicks: 3, order: 0, section: null,
}

describe('LinkRow', () => {
  it('renders label, url and click count', () => {
    const { getByText } = render(<LinkRow link={link} onPress={() => {}} />)
    expect(getByText('Instagram')).toBeTruthy()
    expect(getByText('https://instagram.com/x')).toBeTruthy()
    expect(getByText('3 taps')).toBeTruthy()
  })
  it('fires onPress (body) and onAction (⋮) separately', () => {
    const onPress = jest.fn()
    const onAction = jest.fn()
    const { getByText, getByTestId } = render(
      <LinkRow link={link} onPress={onPress} onAction={onAction} />
    )
    fireEvent.press(getByText('Instagram'))
    expect(onPress).toHaveBeenCalledTimes(1)
    fireEvent.press(getByTestId('link-action-l1'))
    expect(onAction).toHaveBeenCalledTimes(1)
  })
})
