import React from 'react'
import { render } from '@testing-library/react-native'
import { PlatformIcon } from './PlatformIcon'

describe('PlatformIcon', () => {
  it('renders the platform icon glyph', () => {
    const { getByText } = render(<PlatformIcon platform="instagram" />)
    expect(getByText('📷')).toBeTruthy()
  })
  it('falls back to the custom glyph for unknown platforms', () => {
    const { getByText } = render(<PlatformIcon platform="nope" />)
    expect(getByText('🔗')).toBeTruthy()
  })
})
