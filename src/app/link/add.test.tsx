import React from 'react'
import { render, fireEvent } from '@testing-library/react-native'

const mockBack = jest.fn()
jest.mock('expo-router', () => ({ useRouter: () => ({ back: mockBack, push: jest.fn(), replace: jest.fn() }) }))

import AddLink from './add'
import { useLinksStore } from '../../store/linksStore'

describe('Add Social Link', () => {
  beforeEach(() => {
    mockBack.mockClear()
    useLinksStore.setState({ links: [], sections: [] })
  })

  it('adds a social link with a built URL and navigates back', () => {
    const { getAllByText, getByPlaceholderText, getByText } = render(<AddLink />)
    fireEvent.press(getAllByText('Instagram')[0]) // select platform from Most Popular row
    fireEvent.changeText(getByPlaceholderText('your handle or URL'), 'robertfox')
    fireEvent.press(getByText('Add link'))

    const links = useLinksStore.getState().links
    expect(links).toHaveLength(1)
    expect(links[0].platform).toBe('instagram')
    expect(links[0].url).toBe('https://instagram.com/robertfox')
    expect(mockBack).toHaveBeenCalled()
  })

  it('does not add a link when the value is empty', () => {
    const { getAllByText, getByText } = render(<AddLink />)
    fireEvent.press(getAllByText('Instagram')[0])
    fireEvent.press(getByText('Add link'))
    expect(useLinksStore.getState().links).toHaveLength(0)
  })
})
