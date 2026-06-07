import React from 'react'
import { render } from '../test/render'
import { PlatformIcon } from './PlatformIcon'

describe('PlatformIcon', () => {
  it('renders an accessible icon labelled by the platform', () => {
    const { getByLabelText } = render(<PlatformIcon platform="instagram" />)
    expect(getByLabelText('Instagram')).toBeTruthy()
  })
  it('falls back to the custom platform for unknown keys', () => {
    const { getByLabelText } = render(<PlatformIcon platform="nope" />)
    expect(getByLabelText('Custom')).toBeTruthy()
  })
})
