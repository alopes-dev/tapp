import React from 'react'
import { render, fireEvent } from '../../test/render'
import { ActiveLinksCard } from './ActiveLinksCard'

describe('ActiveLinksCard', () => {
  it('renders the zero-padded count and fires onUpgrade', () => {
    const onUpgrade = jest.fn()
    const { getByText } = render(
      <ActiveLinksCard count={5} platforms={['instagram', 'linkedin']} onUpgrade={onUpgrade} />
    )
    expect(getByText('05')).toBeTruthy()
    expect(getByText('Active social link')).toBeTruthy()
    fireEvent.press(getByText('Upgrade now'))
    expect(onUpgrade).toHaveBeenCalled()
  })

  it('shows a +N overflow badge when there are more than 4 platforms', () => {
    const { getByText } = render(
      <ActiveLinksCard count={6} platforms={['instagram', 'linkedin', 'github', 'twitter', 'tiktok', 'youtube']} onUpgrade={() => {}} />
    )
    expect(getByText('+2')).toBeTruthy()
  })
})
