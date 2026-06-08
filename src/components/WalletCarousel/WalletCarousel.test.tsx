import React from 'react'
import { render, fireEvent } from '../../test/render'
import { WalletCarousel } from './WalletCarousel'
import { Wallet } from '../../types'

const wallet: Wallet = {
  id: 'w1', type: 'business', label: 'Business', sublabel: 'profile', name: 'Robert Fox',
  bio: 'CEO', avatar: '', directMode: false, cardTheme: 'minimal', color: '#4ADE80', gradient: null, icon: 'briefcase-outline', iconColor: '#FFFFFF', links: [], connections: [], createdAt: '', updatedAt: '',
}

const noop = () => {}

describe('WalletCarousel', () => {
  it('renders the wallet card and an Add-wallet card', () => {
    const { getByText } = render(
      <WalletCarousel
        wallets={[wallet]}
        activeIndex={0}
        onActiveIndexChange={noop}
        onToggleDirect={noop}
        onAddWallet={noop}
        onCardPress={noop}
      />
    )
    expect(getByText('Robert Fox')).toBeTruthy()
    expect(getByText('Add new wallet')).toBeTruthy()
  })

  it('fires onAddWallet when the Add card is pressed', () => {
    const onAdd = jest.fn()
    const { getByText } = render(
      <WalletCarousel
        wallets={[wallet]}
        activeIndex={0}
        onActiveIndexChange={noop}
        onToggleDirect={noop}
        onAddWallet={onAdd}
        onCardPress={noop}
      />
    )
    fireEvent.press(getByText('Add new wallet'))
    expect(onAdd).toHaveBeenCalled()
  })

  it('fires onCardPress when the wallet card body is pressed', () => {
    const onCardPress = jest.fn()
    const { getByText } = render(
      <WalletCarousel
        wallets={[wallet]}
        activeIndex={0}
        onActiveIndexChange={noop}
        onToggleDirect={noop}
        onAddWallet={noop}
        onCardPress={onCardPress}
      />
    )
    fireEvent.press(getByText('Robert Fox'))
    expect(onCardPress).toHaveBeenCalledWith('w1')
  })
})
