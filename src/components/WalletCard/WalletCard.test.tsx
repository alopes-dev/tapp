import React from 'react'
import { render, fireEvent } from '../../test/render'
import { WalletCard } from './WalletCard'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO at Orbix', avatar: '', directMode: false, createdAt: '', updatedAt: '',
  cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF',
  links: [],
  connections: [
    { id: 'c1', walletId: 'w1', name: 'A', avatar: '', location: 'LA', connectedAt: '' },
    { id: 'c2', walletId: 'w1', name: 'B', avatar: '', location: 'LA', connectedAt: '' },
  ],
}

describe('WalletCard', () => {
  it('renders label, connected count (from connections), name and bio', () => {
    const { getByText } = render(<WalletCard wallet={wallet} width={320} onToggleDirect={() => {}} />)
    expect(getByText('Business')).toBeTruthy()
    expect(getByText('2+')).toBeTruthy()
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
