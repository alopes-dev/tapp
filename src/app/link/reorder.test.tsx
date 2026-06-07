import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack }) }))

// Mock DraggableFlatList: render items + a button that simulates dragging to a reversed order.
jest.mock('react-native-draggable-flatlist', () => {
  const React = require('react')
  const { View, Text, Pressable } = require('react-native')
  return {
    __esModule: true,
    default: ({ data, renderItem, onDragEnd, keyExtractor }: any) => (
      <View>
        {data.map((item: any, index: number) => (
          <View key={keyExtractor(item, index)}>
            {renderItem({ item, drag: () => {}, isActive: false, getIndex: () => index })}
          </View>
        ))}
        <Pressable testID="simulate-reorder" onPress={() => onDragEnd({ data: [...data].reverse() })}>
          <Text>simulate</Text>
        </Pressable>
      </View>
    ),
  }
})

import Reorder from './reorder'
import { useLinksStore } from '../../store/linksStore'

describe('Reorder links', () => {
  beforeEach(() => {
    mockBack.mockClear()
    useLinksStore.setState({ links: [], sections: [] })
    const add = useLinksStore.getState().addLink
    add({ category: 'social', platform: 'instagram', label: 'A', url: 'https://a.com', icon: 'instagram', section: null })
    add({ category: 'social', platform: 'github', label: 'B', url: 'https://b.com', icon: 'github', section: null })
  })

  it('reorders links when the drag ends', () => {
    const before = useLinksStore.getState().links.map((l) => l.label)
    expect(before).toEqual(['A', 'B'])
    const { getByTestId } = render(<Reorder />)
    fireEvent.press(getByTestId('simulate-reorder'))
    const after = useLinksStore.getState().links.map((l) => l.label)
    expect(after).toEqual(['B', 'A'])
  })
})
