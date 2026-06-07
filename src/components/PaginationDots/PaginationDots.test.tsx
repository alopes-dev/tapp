import React from 'react'
import { render } from '../../test/render'
import { PaginationDots } from './PaginationDots'

describe('PaginationDots', () => {
  it('renders one dot per slide', () => {
    const { getByTestId, queryByTestId } = render(<PaginationDots count={3} activeIndex={0} />)
    expect(getByTestId('pagination-dot-0')).toBeTruthy()
    expect(getByTestId('pagination-dot-1')).toBeTruthy()
    expect(getByTestId('pagination-dot-2')).toBeTruthy()
    expect(queryByTestId('pagination-dot-3')).toBeNull()
  })
})
