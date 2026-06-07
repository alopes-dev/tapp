import React from 'react'
import { render, fireEvent } from '../../test/render'
import { SearchBar } from './SearchBar'

describe('SearchBar', () => {
  it('renders the placeholder and fires onChangeText', () => {
    const onChange = jest.fn()
    const { getByPlaceholderText } = render(<SearchBar value="" onChangeText={onChange} />)
    fireEvent.changeText(getByPlaceholderText('Search links'), 'insta')
    expect(onChange).toHaveBeenCalledWith('insta')
  })
})
