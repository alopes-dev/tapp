import React from 'react'
import { render, fireEvent } from '../../test/render'
import { RecentConnections } from './RecentConnections'

const connections = [
  { id: 'bessie', name: 'Bessie Cooper', location: 'Los Angeles, CA', avatar: '' },
  { id: 'julie', name: 'Julie Marsh', location: 'Los Angeles, CA', avatar: '' },
]

describe('RecentConnections', () => {
  it('lists connections and fires onPress with the id', () => {
    const onPress = jest.fn()
    const { getByText } = render(<RecentConnections connections={connections} onPress={onPress} />)
    expect(getByText('Recent connected')).toBeTruthy()
    expect(getByText('Bessie Cooper')).toBeTruthy()
    fireEvent.press(getByText('Bessie Cooper'))
    expect(onPress).toHaveBeenCalledWith('bessie')
  })

  it('shows an empty state when there are no connections', () => {
    const { getByText } = render(<RecentConnections connections={[]} onPress={() => {}} />)
    expect(getByText('No connections yet')).toBeTruthy()
  })
})
