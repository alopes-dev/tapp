import React from 'react'
import { render, fireEvent } from '../../test/render'

const mockPush = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ push: mockPush }) }))

import { CustomTabBar } from './CustomTabBar'

function makeProps(activeIndex = 0) {
  const navigate = jest.fn()
  const props: any = {
    state: {
      index: activeIndex,
      routes: [
        { key: 'index', name: 'index' },
        { key: 'discover', name: 'discover' },
        { key: 'analytics', name: 'analytics' },
        { key: 'settings', name: 'settings' },
      ],
    },
    navigation: { navigate },
    descriptors: {},
  }
  return { props, navigate }
}

describe('CustomTabBar', () => {
  beforeEach(() => mockPush.mockClear())

  it('navigates between tabs when a tab is pressed', () => {
    const { props, navigate } = makeProps(0)
    const { getByTestId } = render(<CustomTabBar {...props} />)
    fireEvent.press(getByTestId('tab-settings'))
    expect(navigate).toHaveBeenCalledWith('settings')
  })

  it('routes to add-link when the center FAB is pressed', () => {
    const { props } = makeProps(0)
    const { getByTestId } = render(<CustomTabBar {...props} />)
    fireEvent.press(getByTestId('tab-fab'))
    expect(mockPush).toHaveBeenCalledWith('/link/add')
  })
})
