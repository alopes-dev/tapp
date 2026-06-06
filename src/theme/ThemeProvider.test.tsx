import React from 'react'
import { Text } from 'react-native'
import { render } from '@testing-library/react-native'
import { ThemeProvider, useTheme } from './ThemeProvider'

function Probe() {
  const t = useTheme()
  return <Text>{`${t.background}|${t.accent}`}</Text>
}

describe('ThemeProvider', () => {
  it('provides default light tokens when no props are given', () => {
    const { getByText } = render(<Probe />)
    expect(getByText('#E9E9E9|#C5F24A')).toBeTruthy()
  })

  it('propagates the selected theme and accent override to consumers', () => {
    const { getByText } = render(
      <ThemeProvider theme="dark" accentColor="#FF0000">
        <Probe />
      </ThemeProvider>
    )
    expect(getByText('#0C0C12|#FF0000')).toBeTruthy()
  })
})
