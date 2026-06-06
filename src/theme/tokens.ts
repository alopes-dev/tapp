import { ThemeName } from '../types'

export type ThemeTokens = {
  background: string
  surface: string
  textPrimary: string
  textSecondary: string
  buttonBg: string
  buttonText: string
  accent: string
  border: string
  danger: string
  cardRadius: number
}

export const DEFAULT_ACCENT = '#C5F24A'

export const themes: Record<ThemeName, ThemeTokens> = {
  light: {
    background: '#E9E9E9',
    surface: '#FFFFFF',
    textPrimary: '#1A1A1A',
    textSecondary: '#888888',
    buttonBg: '#1A1A1A',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: '#F0F0F0',
    danger: '#E5484D',
    cardRadius: 22,
  },
  dark: {
    background: '#0C0C12',
    surface: '#16161D',
    textPrimary: '#FFFFFF',
    textSecondary: '#9A9AA8',
    buttonBg: '#FFFFFF',
    buttonText: '#1A1A1A',
    accent: DEFAULT_ACCENT,
    border: 'rgba(255,255,255,0.08)',
    danger: '#FF6166',
    cardRadius: 22,
  },
  glass: {
    background: '#1A1B22',
    surface: 'rgba(255,255,255,0.06)',
    textPrimary: '#FFFFFF',
    textSecondary: '#B8B8C8',
    buttonBg: 'rgba(255,255,255,0.12)',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: 'rgba(255,255,255,0.12)',
    danger: '#FF6166',
    cardRadius: 24,
  },
  minimal: {
    background: '#FFFFFF',
    surface: '#FAFAFA',
    textPrimary: '#111111',
    textSecondary: '#777777',
    buttonBg: '#111111',
    buttonText: '#FFFFFF',
    accent: DEFAULT_ACCENT,
    border: '#EDEDED',
    danger: '#E5484D',
    cardRadius: 16,
  },
}

export function getTokens(theme: ThemeName, accentColor?: string): ThemeTokens {
  const base = themes[theme] ?? themes.light
  return accentColor ? { ...base, accent: accentColor } : { ...base }
}
