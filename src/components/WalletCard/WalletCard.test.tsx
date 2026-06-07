import React from 'react'
import { render, fireEvent } from '../../test/render'
import { WalletCard } from './WalletCard'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO at Orbix', avatar: '', connectedCount: 36, directMode: false, activeLinkCount: 5,
  linkPlatforms: ['instagram'],
}

describe('WalletCard', () => {
  it('renders label, connected count, name and bio', () => {
    const { getByText } = render(<WalletCard wallet={wallet} width={320} onToggleDirect={() => {}} />)
    expect(getByText('Business')).toBeTruthy()
    expect(getByText('36+')).toBeTruthy()
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('CEO at Orbix')).toBeTruthy()
  })

  it('fires onToggleDirect when the switch changes', () => {
    const onToggle = jest.fn()
    const { getByLabelText } = render(<WalletCard wallet={wallet} width={320} onToggleDirect={onToggle} />)
    fireEvent(getByLabelText('Toggle direct mode'), 'valueChange', true)
    expect(onToggle).toHaveBeenCalledWith(true)
  })
})
