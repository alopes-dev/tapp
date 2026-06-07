import React from 'react'
import { render } from '@testing-library/react-native'
import { StatCard } from './StatCard'

describe('StatCard', () => {
  it('renders a label and value', () => {
    const { getByText } = render(<StatCard label="Profile views" value="42" />)
    expect(getByText('Profile views')).toBeTruthy()
    expect(getByText('42')).toBeTruthy()
  })
})
