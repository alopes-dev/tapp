import React from 'react'
import { render } from '../../test/render'
import { OnboardingSlide } from './OnboardingSlide'

describe('OnboardingSlide', () => {
  it('renders a full-size image without crashing', () => {
    const r = render(<OnboardingSlide image={{ uri: 'https://example.com/a.jpg' }} width={390} height={844} />)
    expect(r.toJSON()).toBeTruthy()
  })
})
