import { ThemeTokens, getTokens, DEFAULT_ACCENT } from './tokens'
import { ThemeName } from '../types'

// Static design tokens (spacing/radius/typography). Colors are derived
// dynamically from the active profile theme via `buildTheme` so the runtime
// theme picker (light/dark/glass/minimal) + accent override keep working.
export const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32, xxl: 48 } as const
export const radius = { sm: 8, md: 12, lg: 16, xl: 24, full: 9999 } as const
export const typography = {
  h1: { fontSize: 28, fontFamily: 'Poppins_800ExtraBold' },
  h2: { fontSize: 22, fontFamily: 'Poppins_700Bold' },
  h3: { fontSize: 18, fontFamily: 'Poppins_700Bold' },
  body: { fontSize: 15, fontFamily: 'Poppins_400Regular' },
  caption: { fontSize: 13, fontFamily: 'Poppins_400Regular' },
  label: { fontSize: 12, fontFamily: 'Poppins_500Medium' },
} as const

export type AppTheme = {
  colors: {
    background: string
    surface: string
    surfaceElevated: string
    border: string
    text: string
    textSecondary: string
    textMuted: string
    accent: string
    /** dark text used on the lime accent (buttons/chips) */
    onAccent: string
    buttonBg: string
    buttonText: string
    danger: string
    success: string
  }
  spacing: typeof spacing
  radius: typeof radius
  typography: typeof typography
  /** per-theme card radius (22 light/dark, 24 glass, 16 minimal) */
  cardRadius: number
}

/** Map the flat runtime tokens into the styled-components theme shape. */
export function buildTheme(tokens: ThemeTokens): AppTheme {
  return {
    colors: {
      background: tokens.background,
      surface: tokens.surface,
      surfaceElevated: tokens.surface,
      border: tokens.border,
      text: tokens.textPrimary,
      textSecondary: tokens.textSecondary,
      textMuted: tokens.textSecondary,
      accent: tokens.accent,
      onAccent: '#1A1A1A',
      buttonBg: tokens.buttonBg,
      buttonText: tokens.buttonText,
      danger: tokens.danger,
      success: '#3FB950',
    },
    spacing,
    radius,
    typography,
    cardRadius: tokens.cardRadius,
  }
}

/** Convenience used by the test render helper and any static default. */
export function themeFor(name: ThemeName = 'light', accent: string = DEFAULT_ACCENT): AppTheme {
  return buildTheme(getTokens(name, accent))
}
