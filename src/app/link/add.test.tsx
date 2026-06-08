import React from 'react'
import { render, fireEvent } from '../../test/render'

const mockBack = jest.fn()
let mockParams: { walletId?: string } = {}
jest.mock('expo-router', () => ({
  useRouter: () => ({ back: mockBack, push: jest.fn(), replace: jest.fn() }),
  useLocalSearchParams: () => mockParams,
}))

import AddLink from './add'
import { useLinksStore } from '../../store/linksStore'
import { useWalletsStore } from '../../store/walletsStore'

describe('Add Social Link', () => {
  beforeEach(() => {
    mockBack.mockClear()
    mockParams = {}
    useLinksStore.setState({ links: [], sections: [] })
    useWalletsStore.setState({ wallets: [], activeId: null })
  })

  it('adds a global social link with a built URL and navigates back', () => {
    const { getAllByText, getByPlaceholderText, getByText } = render(<AddLink />)
    fireEvent.press(getAllByText('Instagram')[0])
    fireEvent.changeText(getByPlaceholderText('your handle or URL'), 'robertfox')
    fireEvent.press(getByText('Add link'))

    const links = useLinksStore.getState().links
    expect(links).toHaveLength(1)
    expect(links[0].platform).toBe('instagram')
    expect(links[0].url).toBe('https://instagram.com/robertfox')
    expect(mockBack).toHaveBeenCalled()
  })

  it('adds the link to a specific wallet when walletId is provided', () => {
    useWalletsStore.setState({
      wallets: [
        { id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'R', bio: '', avatar: '', directMode: false, cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF', links: [], connections: [], createdAt: '', updatedAt: '' },
      ],
      activeId: 'w1',
    })
    mockParams = { walletId: 'w1' }
    const { getAllByText, getByPlaceholderText, getByText } = render(<AddLink />)
    fireEvent.press(getAllByText('Instagram')[0])
    fireEvent.changeText(getByPlaceholderText('your handle or URL'), 'robertfox')
    fireEvent.press(getByText('Add link'))

    expect(useLinksStore.getState().links).toHaveLength(0) // not the global store
    expect(useWalletsStore.getState().wallets[0].links).toHaveLength(1)
    expect(useWalletsStore.getState().wallets[0].links[0].url).toBe('https://instagram.com/robertfox')
  })

  it('does not add a link when the value is empty', () => {
    const { getAllByText, getByText } = render(<AddLink />)
    fireEvent.press(getAllByText('Instagram')[0])
    fireEvent.press(getByText('Add link'))
    expect(useLinksStore.getState().links).toHaveLength(0)
  })
})
