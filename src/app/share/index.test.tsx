import React from 'react'
import { render, fireEvent, waitFor } from '@testing-library/react-native'
import { Share } from 'react-native'

jest.mock('expo-router', () => ({ useRouter: () => ({ back: jest.fn() }) }))
jest.mock('react-native-qrcode-svg', () => {
  const React = require('react')
  const { View } = require('react-native')
  return { __esModule: true, default: () => React.createElement(View, { testID: 'qr-code' }) }
})
const mockSetString = jest.fn((_s: string) => Promise.resolve())
jest.mock('expo-clipboard', () => ({ setStringAsync: (s: string) => mockSetString(s) }))
const mockCapture = jest.fn((..._a: any[]) => Promise.resolve('file://card.png'))
jest.mock('react-native-view-shot', () => ({ captureRef: (...a: any[]) => mockCapture(...(a as [any])) }))
const mockIsAvailable = jest.fn(() => Promise.resolve(true))
const mockShareAsync = jest.fn((..._a: any[]) => Promise.resolve())
jest.mock('expo-sharing', () => ({
  isAvailableAsync: () => mockIsAvailable(),
  shareAsync: (...a: any[]) => mockShareAsync(...(a as [any])),
}))

import ShareScreen from './index'
import { useProfileStore } from '../../store/profileStore'
import { Profile } from '../../types'

const sample: Profile = {
  id: 'p1', name: 'Robert Fox', username: 'robertfox', bio: 'CEO', avatar: '', tags: [],
  status: 'open', theme: 'light', accentColor: '#C5F24A', avatarShape: 'circle', pinnedLinkId: null,
  createdAt: '2026-01-01T00:00:00.000Z',
}

describe('Share screen', () => {
  beforeEach(() => {
    mockSetString.mockClear(); mockCapture.mockClear(); mockShareAsync.mockClear()
    useProfileStore.setState({ profile: { ...sample } })
  })

  it('renders the QR code and the profile link', () => {
    const { getByTestId, getByText } = render(<ShareScreen />)
    expect(getByTestId('qr-code')).toBeTruthy()
    expect(getByText('wallet://u/robertfox')).toBeTruthy()
  })

  it('copies the link to the clipboard', async () => {
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Copy link'))
    await waitFor(() => expect(mockSetString).toHaveBeenCalledWith('wallet://u/robertfox'))
  })

  it('opens the native share sheet with the link', async () => {
    const spy = jest.spyOn(Share, 'share').mockResolvedValue({ action: 'sharedAction' } as any)
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Share link'))
    await waitFor(() => expect(spy).toHaveBeenCalled())
    expect(spy.mock.calls[0][0]).toEqual(expect.objectContaining({ message: expect.stringContaining('wallet://u/robertfox') }))
    spy.mockRestore()
  })

  it('exports the card as an image via view-shot + sharing', async () => {
    const { getByText } = render(<ShareScreen />)
    fireEvent.press(getByText('Save as image'))
    await waitFor(() => expect(mockCapture).toHaveBeenCalled())
    await waitFor(() => expect(mockShareAsync).toHaveBeenCalledWith('file://card.png'))
  })

  it('shows the NFC coming-soon placeholder', () => {
    const { getByText } = render(<ShareScreen />)
    expect(getByText(/NFC/i)).toBeTruthy()
    expect(getByText(/Coming soon/i)).toBeTruthy()
  })
})
