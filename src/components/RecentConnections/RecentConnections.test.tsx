import React from 'react'
import { render, fireEvent } from '../../test/render'
import { RecentConnections } from './RecentConnections'

const connections = [
  { username: 'bessie', name: 'Bessie Cooper', location: 'Los Angeles, CA', avatar: '' },
  { username: 'julie', name: 'Julie Marsh', location: 'Los Angeles, CA', avatar: '' },
]

describe('RecentConnections', () => {
  it('lists connections', () => {
    const { getByText } = render(<RecentConnections connections={connections} onPress={() => {}} />)
    expect(getByText('Recent connected')).toBeTruthy()
    expect(getByText('Bessie Cooper')).toBeTruthy()
    expect(getByText('Julie Marsh')).toBeTruthy()
  })

  it('fires onPress with the username when a row is tapped', () => {
    const onPress = jest.fn()
    const { getByText } = render(<RecentConnections connections={connections} onPress={onPress} />)
    fireEvent.press(getByText('Bessie Cooper'))
    expect(onPress).toHaveBeenCalledWith('bessie')
  })
})
