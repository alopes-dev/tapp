import React, { createContext, useContext, useMemo } from 'react'
import { ThemeName } from '../types'
import { getTokens, ThemeTokens, DEFAULT_ACCENT } from './tokens'

const ThemeContext = createContext<ThemeTokens>(getTokens('light', DEFAULT_ACCENT))

export function ThemeProvider({
  theme = 'light',
  accentColor = DEFAULT_ACCENT,
  children,
}: {
  theme?: ThemeName
  accentColor?: string
  children: React.ReactNode
}) {
  // Memoize so the context value keeps a stable identity across renders and
  // only changes when the theme or accent actually changes.
  const tokens = useMemo(() => getTokens(theme, accentColor), [theme, accentColor])
  return <ThemeContext.Provider value={tokens}>{children}</ThemeContext.Provider>
}

export function useTheme(): ThemeTokens {
  return useContext(ThemeContext)
}
