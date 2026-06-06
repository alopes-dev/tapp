import { themes, DEFAULT_ACCENT, getTokens } from './tokens'

describe('theme tokens', () => {
  it('exposes all four theme variants', () => {
    expect(Object.keys(themes).sort()).toEqual(['dark', 'glass', 'light', 'minimal'])
  })

  it('light theme matches the locked reference tokens', () => {
    const t = themes.light
    expect(t.background).toBe('#E9E9E9')
    expect(t.surface).toBe('#FFFFFF')
    expect(t.buttonBg).toBe('#1A1A1A')
    expect(t.accent).toBe('#C5F24A')
    expect(t.cardRadius).toBe(22)
  })

  it('default accent is lime', () => {
    expect(DEFAULT_ACCENT).toBe('#C5F24A')
  })

  it('getTokens overrides accent with the profile accent color', () => {
    const t = getTokens('light', '#FF0000')
    expect(t.accent).toBe('#FF0000')
    expect(t.background).toBe('#E9E9E9')
  })

  it('getTokens falls back to light for an unknown theme name', () => {
    // @ts-expect-error testing runtime fallback
    expect(getTokens('nope', undefined).background).toBe('#E9E9E9')
  })
})
