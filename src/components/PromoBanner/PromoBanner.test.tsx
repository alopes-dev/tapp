import React from 'react'
import { render, fireEvent } from '../../test/render'
import { PromoBanner } from './PromoBanner'

describe('PromoBanner', () => {
  it('renders the headline and fires onPlay', () => {
    const onPlay = jest.fn()
    const { getByText, getByLabelText } = render(
      <PromoBanner headline="All the professional in one place" image={{ uri: 'https://x/y.jpg' }} onPlay={onPlay} />
    )
    expect(getByText('All the professional in one place')).toBeTruthy()
    fireEvent.press(getByLabelText('Play video'))
    expect(onPlay).toHaveBeenCalled()
  })
})
