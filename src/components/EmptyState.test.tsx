// src/components/EmptyState.test.tsx
import React from 'react'
import { render, fireEvent } from '../test/render'
import { EmptyState } from './EmptyState'

describe('EmptyState', () => {
  it('renders icon, title, subtitle', () => {
    const { getByText } = render(<EmptyState icon="link" title="No links yet" subtitle="Add your first" />)
    expect(getByText('No links yet')).toBeTruthy()
    expect(getByText('Add your first')).toBeTruthy()
  })
  it('renders a CTA that fires when present', () => {
    const onPress = jest.fn()
    const { getByText } = render(
      <EmptyState icon="link" title="No links yet" ctaLabel="Add link" onCtaPress={onPress} />
    )
    fireEvent.press(getByText('Add link'))
    expect(onPress).toHaveBeenCalled()
  })
})
