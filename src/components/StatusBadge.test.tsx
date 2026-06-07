import React from 'react'
import { render } from '../test/render'
import { StatusBadge } from './StatusBadge'

describe('StatusBadge', () => {
  it('maps each status to its label', () => {
    expect(render(<StatusBadge status="open" />).getByText('Open to work')).toBeTruthy()
    expect(render(<StatusBadge status="freelance" />).getByText('Available for freelance')).toBeTruthy()
    expect(render(<StatusBadge status="unavailable" />).getByText('Not available')).toBeTruthy()
  })
})
