import React from 'react'
import { render, fireEvent } from '../../test/render'
import { WalletCarousel } from './WalletCarousel'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO', avatar: '', connectedCount: 36, directMode: false, activeLinkCount: 5, linkPlatforms: [],
}

describe('WalletCarousel', () => {
  it('renders the wallet card and an Add-wallet card', () => {
    const { getByText } = render(
      <WalletCarousel wallets={[wallet]} onActiveIndexChange={() => {}} onToggleDirect={() => {}} onAddWallet={() => {}} />
    )
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('Add new wallet')).toBeTruthy()
  })

  it('fires onAddWallet when the Add card is pressed', () => {
    const onAdd = jest.fn()
    const { getByText } = render(
      <WalletCarousel wallets={[wallet]} onActiveIndexChange={() => {}} onToggleDirect={() => {}} onAddWallet={onAdd} />
    )
    fireEvent.press(getByText('Add new wallet'))
    expect(onAdd).toHaveBeenCalled()
  })
})
