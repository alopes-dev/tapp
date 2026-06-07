import React from 'react'
import { render as rtlRender, RenderOptions } from '@testing-library/react-native'
import { ThemeProvider } from 'styled-components/native'
import { themeFor } from '../theme'

// styled-components reads its theme from context; without a ThemeProvider the
// `theme` prop is empty and styled templates throw. This wrapper supplies the
// default (light + lime) theme so component tests render exactly as the app does.
const theme = themeFor('light')

function Wrapper({ children }: { children: React.ReactNode }) {
  return <ThemeProvider theme={theme}>{children}</ThemeProvider>
}

export function render(ui: React.ReactElement, options?: RenderOptions) {
  return rtlRender(ui, { wrapper: Wrapper, ...options })
}

// Re-export everything else (fireEvent, waitFor, screen, act, ...) unchanged.
// The explicit `render` above shadows RNTL's `render` from this star export.
export * from '@testing-library/react-native'
