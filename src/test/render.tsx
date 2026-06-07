import React from 'react'
import { render as rtlRender, RenderOptions } from '@testing-library/react-native'
import { ThemeProvider } from 'styled-components/native'
import { SafeAreaProvider } from 'react-native-safe-area-context'
import { themeFor } from '../theme'

// styled-components reads its theme from context; without a ThemeProvider the
// `theme` prop is empty and styled templates throw. This wrapper supplies the
// default (light + lime) theme so component tests render exactly as the app does.
// SafeAreaProvider (with static metrics) lets useSafeAreaInsets() resolve in tests.
const theme = themeFor('light')
const metrics = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <SafeAreaProvider initialMetrics={metrics}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </SafeAreaProvider>
  )
}

export function render(ui: React.ReactElement, options?: RenderOptions) {
  return rtlRender(ui, { wrapper: Wrapper, ...options })
}

// Re-export everything else (fireEvent, waitFor, screen, act, ...) unchanged.
// The explicit `render` above shadows RNTL's `render` from this star export.
export * from '@testing-library/react-native'
